// Camera frames stay on the device. Lookups request only the printed code.
const RiseBarcode = (() => {
  function normalize(input) {
    const code = String(input).normalize("NFKC").replace(/[\s\u200b-\u200f\u2010-\u2015-]/g,"");
    if (!/^(?:\d{8}|\d{12,14})$/.test(code) || /^0+$/.test(code)) return "";
    let sum = 0;
    for (let i=0;i<code.length;i++) sum += +code[code.length-1-i]*(i%2 ? 3 : 1);
    return sum%10 ? "" : code;
  }
  const key = code => code.padStart(14,"0");
  const number = value => (typeof value==="number" || (typeof value==="string" && value.trim())) &&
    Number.isFinite(+value) && +value>=0 ? +value : null;
  // Rhodes Quality, as packed per 100 g. kJ, protein, glycaemic carbs, fat.
  // Compare https://app.trollie.ai/find/product/{barcode} with
  // https://test.rhodesquality.com/product/{slug}/ before adding a row.
  const labels = new Map([
    ["6005044001482","Mixed Vegetables in Curry Sauce",267,3.9,9,.5,"mixed-vegetables-in-curry-sauce"],
    ["6005044000379","Baked Beans in Tomato Sauce",397,5,14,.7,"baked-beans-in-tomato-sauce"],
    ["6005044004070","Cream Style Sweetcorn",225,1.2,10,.7,"cream-style-sweetcorn"],
    ["6005044005299","Chakalaka Mild & Spicy",228,.4,5,3.6,"chakalaka-mild-spicy"],
    ["6005044000478","Tomato & Onion Mix",99,1.2,3,0,"tomato-onion-mix"],
    ["6005044004087","Whole Kernel Corn in Brine",270,2.9,12,1.6,"whole-kernel-corn-in-brine"],
    ["6005044005633","Chickpeas in Brine",478,4.8,21,2.4,"chicks-peas-in-brine"],
    ["6005044000393","Butter Beans in Brine",210,3.4,9,.2,"butter-beans-in-brine"]
  ].map(([code,...row])=>[key(code),row]));
  // Per 100 g. Open Food Facts, ODbL (identified by GTIN), plus SA label data.
  const packaged=[
    ["6009704170693","Bakers","Tennis biscuits",445,5.8,69,17],
    ["6001056414975","Bakers","Royal Creams biscuits",486,5.8,66,20.7],
    ["6001056413978","Bakers","Boudoir finger biscuits",393,9.1,79,3.5],
    ["6001052001049","Bokomo","Weet-Bix wholegrain wheat biscuits",354,12.5,63,2.8],
    // Original Choc-Kits 200 g. Troli 28069, PriceView classic oat label.
    ["6001056119009","Bakers","Original Choc-Kits biscuits",494.5,6.3,66,23.6,"Bakers · 2069 kJ per 100 g"]
  ];
  function localProduct(code) {
    const snack=packaged.find(row=>key(row[0])===key(code));
    if(snack) {
      const [,brand,name,kcal,protein,carbs,fat,source]=snack;
      return {brand,name,base:[kcal,protein,carbs,fat],unit:"g",serving:100,source:source || "Open Food Facts · ODbL"};
    }
    const row=labels.get(key(code));
    if(!row) return null;
    const [name,kj,protein,carbs,fat]=row;
    return {brand:"Rhodes Quality",name,unit:"g",serving:100,
      base:[Math.round(kj/4.184*100)/100,protein,carbs,fat],
      source:"Rhodes Quality · as packed, per 100 g"};
  }
  function localFoods() {
    return [...packaged.map(row=>row[0]), ...labels.keys()].map(code=>{
      const item=localProduct(code);
      return {...item,id:"label-"+code,name:item.brand+" · "+item.name,
        group:item.brand==="Rhodes Quality"?"Vegetables":item.brand==="Bokomo"?"Breakfast":"Bakery",
        portions:[["100 g",100]]};
    });
  }
  function product(p) {
    const n = p.nutriments || {};
    const basis=String(p.nutrition_data_per || "").toLowerCase().replace(/\s/g,"");
    const serving = String(p.serving_size || "").match(/(\d+(?:[.,]\d+)?)\s*(ml|g)\b/i);
    const unit = String(p.serving_quantity_unit || serving?.[2] || (basis==="100ml" ? "ml" : "")).toLowerCase();
    const size = number(p.serving_quantity) || (serving && +serving[1].replace(",","."));
    function values(suffix) {
      const read=key=>{
        const known=number(n[key+"_"+suffix]);
        if(known!==null) return known;
        if(suffix==="100g" && basis==="100ml" && number(n[key+"_100ml"])!==null) return number(n[key+"_100ml"]);
        if((basis==="100ml" ? "100g" : basis)!==suffix) return null;
        // Raw label entries require an explicit basis and matching units.
        const unit=String(n[key+"_unit"] || "").toLowerCase();
        if(unit!==(key==="energy-kcal" ? "kcal" : key.startsWith("energy") ? "kj" : "g")) return null;
        return number(n[key+"_value"]) ?? number(n[key]);
      };
      const kj=read("energy-kj") ?? read("energy");
      return [read("energy-kcal") ?? (kj===null ? null : kj/4.184),
        read("proteins"),read("carbohydrates"),read("fat")];
    }
    const base=values("100g");
    // Convert serving-only records only when the portion has a known mass or volume.
    // Do not mix per-serving and per-100 records from conflicting labels.
    if(base.includes(null) && size>0 && size<=10000 && ["g","ml"].includes(unit)
        && (number(p.serving_quantity) || (String(p.serving_size).match(/\d+(?:[.,]\d+)?\s*(?:g|ml)\b/gi)||[]).length===1 && !/\d\s*[x×]/i.test(p.serving_size))) {
      const scaled=values("serving").map(v=>v===null ? null : Math.round(v*10000/size)/100);
      const shared=base.map((v,i)=>i).filter(i=>base[i]!==null && scaled[i]!==null);
      if(base.every(v=>v===null) || (shared.length && shared.every(i=>Math.abs(base[i]-scaled[i])<=Math.max(.1,base[i]*.03)))){
        scaled.forEach((v,i)=>{ if(base[i]===null) base[i]=v; });
      }
    }
    if(base[0]!==null) base[0]=Math.round(base[0]*100)/100;
    return {
      name:String(p.product_name_en || p.product_name || p.product_name_af || p.generic_name || "").trim().slice(0,96),
      brand:String(p.brands || "").trim().slice(0,64),
      unit:["g","ml"].includes(unit) ? unit : "",
      serving:size && size<=10000 && ["g","ml"].includes(unit) ? size : 100,
      // Open Food Facts normalises these nutrients to grams per 100 g/ml.
      // Vitamin A may use a different equivalence basis, so leave RAE for label entry.
      extra:["fiber","calcium","iron","magnesium","potassium",null,"vitamin-c","vitamin-d","vitamin-b12"].map((key,i)=>{
        const v=key ? number(n[key+"_100g"]) : null;
        return v===null ? null : Math.round(v*(i===0?1:i>=7?1e6:1e3)*1e5)/1e5;
      }),
      base
    };
  }
  async function lookup(code,signal) {
    const fields="product_name,product_name_en,product_name_af,generic_name,nutrition_data_per,brands,serving_size,serving_quantity,serving_quantity_unit,nutriments";
    const valid=normalize(code);
    if(!valid) throw Error("Invalid barcode");
    const local=localProduct(valid);
    if(local) return local;
    // UPC-A may be indexed with or without the leading EAN zero.
    const candidates=[valid];
    if(valid.length===12) candidates.push("0"+valid);
    if(valid.length===13 && valid.startsWith("0")) candidates.push(valid.slice(1));
    if(valid.length===14 && valid.startsWith("0")) {
      candidates.push(valid.slice(1));
      if(valid.startsWith("00")) candidates.push(valid.slice(2));
    }
    if(valid.length===14 && valid.startsWith("000000")) candidates.push(valid.slice(6));
    let best=null, score=-1, failure;
    for(const value of candidates) {
      try {
      const response=await fetch("https://world.openfoodfacts.org/api/v2/product/"+value+".json?fields="+fields+"&app_name=ASCND",{
        signal, credentials:"omit", referrerPolicy:"no-referrer"
      });
      if(response.status===404) continue;
      if(!response.ok) throw Error("Lookup unavailable");
      const result=await response.json();
      if(result.product) {
        const item=product(result.product);
        const quality=item.base.filter(v=>v!==null).length*2+Number(!!item.name);
        if(quality>score) { best=item; score=quality; }
        if(score===9) break;
      }
      } catch(error) {
        if(signal?.aborted) throw error;
        failure=error;
      }
    }
    if(!best && failure) throw failure;
    return best;
  }

  // Fallback for browsers without BarcodeDetector. A digit consists of four
  // alternating runs spanning seven modules. The left parity encodes digit 1.
  const patterns=["3211","2221","2122","1411","1132","1231","1114","1312","1213","3112"];
  const digits=patterns.concat(patterns.map(s=>[...s].reverse().join("")));
  const parity=["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"];
  function readRuns(runs,start,count) {
    let i=start, value="", modes="";
    const total=count===12 ? 59 : 43;
    if(start+total>runs.length) return "";
    const module=runs.slice(start,start+total).reduce((a,b)=>a+b,0)/(count===12?95:67);
    if(module<1.25 || (runs[start+total]||0)<module*2) return "";
    const guard=n=>{
      for(let j=0;j<n;j++) {
        const ratio=runs[i++]/module;
        if (!(ratio>=.45 && ratio<=1.75)) return false;
      }
      return true;
    };
    if (!guard(3)) return "";
    for(let j=0;j<count;j++) {
      if(j===count/2 && !guard(5)) return "";
      const widths=runs.slice(i,i+4);
      i+=4;
      const width=widths.reduce((a,b)=>a+b,0)/7;
      if(width<module*.6 || width>module*1.6) return "";
      // Fit fractional-width modules instead of rounding each bar separately.
      let d=-1, best=1.15;
      for(let k=0;k<(count===8||j>=6?10:20);k++) {
        let error=0;
        for(let n=0;n<4;n++) error+=(widths[n]/width-Number(digits[k][n]))**2;
        if(error<best) { d=k; best=error; }
      }
      if(d<0 || (d>=10 && (count===8 || j>=6))) return "";
      if(j<6) modes+=d>=10?"G":"L";
      value+=d%10;
    }
    if(!guard(3)) return "";
    if(count===12) {
      const first=parity.indexOf(modes);
      if(first<0) return "";
      value=first+value;
    }
    return normalize(value);
  }
  function decodeRow(row) {
    const low=Math.min(...row), high=Math.max(...row);
    if(high-low<30) return "";
    // Use local brightness on unevenly lit labels after a global attempt.
    const plain=thresholdRow(row,()=> (low+high)/2);
    if (plain) return plain;
    const sums=[0];
    for (const n of row) sums.push(sums.at(-1)+n);
    const radius=Math.max(12,Math.round(row.length/24));
    const local=thresholdRow(row,i=>{
      const a=Math.max(0,i-radius),b=Math.min(row.length,i+radius+1);
      return (sums[b]-sums[a])/(b-a)-3;
    });
    if (local) return local;
    // Estimate local ink and paper levels from short overlapping tiles. A bright
    // window or dark background beside a small label can swamp a global cut.
    const span=24, mid=[];
    for(let x=0;x<row.length;x+=span) {
      let min=255,max=0;
      for(let j=Math.max(0,x-span);j<Math.min(row.length,x+span*2);j++) {
        min=Math.min(min,row[j]);
        max=Math.max(max,row[j]);
      }
      mid.push((min+max)/2);
    }
    const cut=i=>{
      const t=Math.max(0,i/span-.5), k=Math.floor(t);
      return mid[k]+((mid[k+1]??mid[k])-mid[k])*(t-k);
    };
    return thresholdRow(row,cut,true);
  }
  function thresholdRow(row,threshold,interpolate=false) {
    let index=0;
    const runs=[0];
    let dark=false;
    let previous=0;
    for(const intensity of row) {
      const diff=intensity-threshold(index++);
      const black=diff<0;
      if(black!==dark) {
        // The edge of a defocused bar usually falls between two camera pixels.
        const shift=interpolate && index>1 ? previous/(previous-diff)-.5 : 0;
        runs[runs.length-1]+=shift;
        runs.push(-shift);
        dark=black;
      }
      runs[runs.length-1]++;
      previous=diff;
    }
    if(dark) runs.push(0);
    for(const direction of [0,1]) {
      if(direction) runs.reverse();
      for(let i=1;i+43<=runs.length;i+=2) {
        if(runs[i-1]<runs[i]*2) continue;
        const code=(i+59<=runs.length && readRuns(runs,i,12)) || readRuns(runs,i,8);
        if(code) return code;
      }
    }
    return "";
  }
  // Sample along both axes so portrait and landscape packaging work alike.
  // Require a repeat on separate scan lines for the software decoder.
  function readFrame(source,canvas,photo=false,angle=0) {
    const w=source.videoWidth || source.naturalWidth || source.width, h=source.videoHeight || source.naturalHeight || source.height;
    if(!w || !h) return "";
    const ctx=canvas.getContext("2d",{willReadFrequently:true});
    const lines=photo ? 61 : 25;
    for(const sideways of [false,true]) {
      const length=sideways?h:w, breadth=sideways?w:h;
      const width=canvas.width=Math.min(length,photo?3200:1920);
      canvas.height=lines;
      if(sideways) { ctx.translate(width,0); ctx.rotate(Math.PI/2); }
      for(let i=0;i<lines;i++) {
        // Start at the guide and work outwards, with more samples near it.
        const offset=Math.ceil(i/2)/((lines-1)/2);
        const at=Math.floor(breadth*(.5+(i%2?-1:1)*offset*(.16+.29*offset)));
        if(angle) {
          ctx.save();
          ctx.setTransform(1,0,0,1,0,0);
          ctx.beginPath();
          ctx.rect(0,i,width,1);
          ctx.clip();
          ctx.translate(width/2,i+.5);
          ctx.scale(width/length,1);
          ctx.rotate(angle+(sideways ? Math.PI/2 : 0));
          ctx.drawImage(source,sideways ? -at : -w/2,sideways ? -h/2 : -at);
          ctx.restore();
        }
        else if(sideways) ctx.drawImage(source,at,0,1,h,i,0,1,width);
        else ctx.drawImage(source,0,at,w,1,0,i,width,1);
      }
      const pixels=ctx.getImageData(0,0,width,lines).data;
      const seen=new Set();
      for(let y=0;y<lines;y++) {
        const row=new Uint8Array(width);
        for(let x=0;x<width;x++) {
          const p=4*(y*width+x);
          row[x]=(pixels[p]+2*pixels[p+1]+pixels[p+2])>>2;
        }
        let code=decodeRow(row);
        // On dense passes, boost soft transitions between narrow webcam bars.
        // Keep the checksum and two-line agreement for the enhanced image too.
        if(!code && photo && y<25) {
          const sharp=new Uint8ClampedArray(width);
          for(let i=2;i<width-2;i++) sharp[i]=3*row[i]-row[i-2]-row[i+2];
          sharp[0]=row[0]; sharp[1]=row[1];
          sharp[width-2]=row[width-2]; sharp[width-1]=row[width-1];
          code=decodeRow(sharp);
        }
        if(code && seen.has(code)) return code;
        if(code) seen.add(code);
      }
    }
    return "";
  }
  // Freeze a single local frame for the denser photo pass. Drawing a playing
  // video repeatedly can sample different frames on some camera drivers.
  function snapshot(video,canvas) {
    const w=video.videoWidth, h=video.videoHeight;
    if(!w || !h) return null;
    if(canvas.width!==w) canvas.width=w;
    if(canvas.height!==h) canvas.height=h;
    canvas.getContext("2d").drawImage(video,0,0,w,h);
    return canvas;
  }
  function readStill(source) {
    const canvas=document.createElement("canvas");
    for(const angle of [0,.25,-.25,.12,-.12]) {
      const code=readFrame(source,canvas,true,angle);
      if(code) return code;
    }
    return "";
  }
  async function nativeReader() {
    try {
      const supported=await BarcodeDetector.getSupportedFormats();
      const formats=["ean_13","ean_8","upc_a","itf"].filter(f=>supported.includes(f));
      if(formats.length) return new BarcodeDetector({formats});
    } catch { /* Software reader is bundled for offline use. */ }
    return null;
  }
  const readNative=async(detector,source)=>(await detector.detect(source))
    .filter(d=>d.format!=="itf" || d.rawValue.length===14)
    .map(d=>normalize(d.rawValue)).find(Boolean);
  async function photo(file) {
    const url=URL.createObjectURL(file);
    try {
      const image=new Image();
      await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject;image.src=url;});
      const reader=await bounded(nativeReader(),700);
      if(reader) {
        const result=await bounded(readNative(reader,image),1200).catch(()=>"");
        if(result) return result;
      }
      return readStill(image);
    } finally { URL.revokeObjectURL(url); }
  }
  // Some browsers expose the detector but never settle a detection promise.
  // Drop it after one timeout so the bundled reader can keep scanning.
  async function bounded(request,ms) {
    let timer;
    try {
      return await Promise.race([request,new Promise(resolve=>{
        timer=setTimeout(()=>resolve(null),ms);
      })]);
    } finally { clearTimeout(timer); }
  }
  async function capture(video,signal) {
    const track=video.srcObject?.getVideoTracks?.()[0];
    const frozen=snapshot(video,document.createElement("canvas"));
    if(track && typeof ImageCapture!=="undefined") {
      try {
        const blob=await bounded(new ImageCapture(track).takePhoto(),2500);
        if(signal.aborted) return "";
        if(blob) {
          const code=await photo(blob);
          if(code) return code;
        }
      } catch { /* Most webcams only expose the video frame. */ }
    }
    return !signal.aborted && frozen ? readStill(frozen) : "";
  }
  async function camera(video,signal,found,feedback=()=>{},resumePreview) {
    const media=navigator.mediaDevices;
    if (!media?.getUserMedia) throw Error("No camera API");
    let stream;
    try {
      stream=await media.getUserMedia({audio:false,video:{facingMode:{ideal:"environment"}}});
    } catch(error) {
      if (signal.aborted || !["OverconstrainedError","NotFoundError","TypeError","NotReadableError","AbortError","NotSupportedError","ConstraintNotSatisfiedError"].includes(error.name)) throw error;
      stream=await media.getUserMedia({audio:false,video:true});
    }
    let timer;
    function stop() {
      clearTimeout(timer);
      stream.getTracks().forEach(t=>t.stop());
      if(video.srcObject===stream) video.srcObject=null;
    }
    if(signal.aborted) return stop();
    signal.addEventListener("abort",stop,{once:true});
    video.defaultMuted=true;
    video.muted=true;
    video.playsInline=true;
    try {
      video.srcObject=stream;
      try { await video.play(); }
      catch(error){
        // Permission was granted. Some browsers still require a second
        // user gesture to play an inline preview. Retain the original stream.
        if(signal.aborted || error.name!=="NotAllowedError" || !resumePreview) throw error;
        await resumePreview();
      }
      while (!signal.aborted && video.readyState<2) await new Promise(resolve=>setTimeout(resolve,80));
      if (signal.aborted) return;
    }
    catch(error) { stop(); throw error; }
    const track=stream.getVideoTracks?.()[0];
    try {
      if(track?.getCapabilities?.().focusMode?.includes("continuous"))
        track.applyConstraints({advanced:[{focusMode:"continuous"}]}).catch(()=>{});
    } catch { /* Optional autofocus. */ }
    const canvas=document.createElement("canvas");
    const still=document.createElement("canvas");
    let detector=await bounded(nativeReader(),650);
    let frame=0, attempts=0, errors=0;
    async function scan() {
      if(signal.aborted) return;
      let code="";
      if(video.readyState>=2) {
        if(detector) {
          try {
            code=await bounded(readNative(detector,video),450);
            if(code===null) detector=null;
          }
          catch { detector=null; }
        }
        if(!code && !signal.aborted) {
          try {
            // Interleave quick passes with one photo-quality angle at a time.
            const pass=frame++%10;
            const angle=[0,0,.18,.25,0,-.25,-.18,.12,0,-.12][pass];
            const dense=pass%2===1;
            const source=dense ? snapshot(video,still) : video;
            if(source) code=readFrame(source,canvas,dense,angle);
            errors=0;
          } catch { errors++; }
        }
      }
      if(signal.aborted) return;
      if(code) { signal.removeEventListener("abort",stop); stop(); found(code); }
      else {
        attempts++;
        if (errors===3 || (attempts%16===0 && (video.readyState<2 || errors)))
          feedback("Camera frames unavailable. Restart the camera, choose a barcode photo or enter the digits.");
        else if (attempts%16===0)
          feedback("No code yet. Keep both ends visible, avoid glare and move back to focus. Try Read frame for a detailed scan.");
        timer=setTimeout(scan,160);
      }
    }
    await scan();
  }
  async function search(query,signal) {
    const params=new URLSearchParams({q:query,langs:"en",
      fields:"code,product_name,brands",page_size:"24"});
    const response=await fetch("https://search.openfoodfacts.org/search?"+params,{
      signal,credentials:"omit",referrerPolicy:"no-referrer"
    });
    if(!response.ok) throw Error("Search unavailable");
    const {hits:products}=await response.json();
    if(!Array.isArray(products)) throw Error("Unexpected product list");
    const seen=new Set();
    return products.map(p=>({code:normalize(p.code),name:String(p.product_name || "").slice(0,96),
      brand:(Array.isArray(p.brands) ? p.brands.join(", ").replace(/\b[a-z]{2}:/g,"").replaceAll("-"," ") : String(p.brands || "")).slice(0,64)})).filter(item=>{
      if(!item.code || !item.name || seen.has(key(item.code))) return false;
      seen.add(key(item.code));
      return true;
    });
  }
  return {normalize,key,product,localProduct,localFoods,search,lookup,camera,capture,photo,decodeRow,readFrame};
})();
