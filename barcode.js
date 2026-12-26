// Camera frames stay on the device. Lookups request only the printed code.
const RiseBarcode = (() => {
  function normalize(input) {
    const code = String(input).replace(/[\s-]/g,"");
    if (!/^(?:\d{8}|\d{12,14})$/.test(code) || /^0+$/.test(code)) return "";
    let sum = 0;
    for (let i=0;i<code.length;i++) sum += +code[code.length-1-i]*(i%2 ? 3 : 1);
    return sum%10 ? "" : code;
  }
  const key = code => code.padStart(14,"0");
  const number = value => (typeof value==="number" || (typeof value==="string" && value.trim())) &&
    Number.isFinite(+value) && +value>=0 ? +value : null;
  function product(p) {
    const n = p.nutriments || {};
    const kj = number(n["energy-kj_100g"]) ?? number(n.energy_100g);
    const kcal = number(n["energy-kcal_100g"]) ?? (kj===null ? null : Math.round(kj/4.184*100)/100);
    const serving = String(p.serving_size || "").match(/(\d+(?:[.,]\d+)?)\s*(ml|g)\b/i);
    const unit = (p.serving_quantity_unit || serving?.[2] || "").toLowerCase();
    const size = number(p.serving_quantity) || (serving && +serving[1].replace(",","."));
    return {
      name:String(p.product_name_en || p.product_name || "").trim().slice(0,96),
      brand:String(p.brands || "").trim().slice(0,64),
      unit:["g","ml"].includes(unit) ? unit : "",
      serving:size && size<=10000 && ["g","ml"].includes(unit) ? size : 100,
      base:[kcal,number(n.proteins_100g),number(n.carbohydrates_100g),number(n.fat_100g)]
    };
  }
  async function lookup(code,signal) {
    const fields="product_name,product_name_en,brands,serving_size,serving_quantity,serving_quantity_unit,nutriments";
    const response=await fetch("https://world.openfoodfacts.org/api/v2/product/"+code+".json?fields="+fields+"&app_name=RISE",{
      signal, credentials:"omit", referrerPolicy:"no-referrer"
    });
    if (response.status===404) return null;
    if (!response.ok) throw Error("Lookup unavailable");
    const result=await response.json();
    return result.product ? product(result.product) : null;
  }

  // Fallback for browsers without BarcodeDetector. A digit consists of four
  // alternating runs spanning seven modules. The left parity encodes digit 1.
  const patterns=["3211","2221","2122","1411","1132","1231","1114","1312","1213","3112"];
  const digits=patterns.concat(patterns.map(s=>[...s].reverse().join("")));
  const parity=["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"];
  function readRuns(runs,start,count) {
    let i=start, value="", modes="";
    const module=(runs[i]+runs[i+1]+runs[i+2])/3;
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
      const d=digits.indexOf(widths.map(x=>Math.round(x/width)).join(""));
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
    if(high-low<45) return "";
    const runs=[0];
    let dark=false;
    for(const intensity of row) {
      const black=intensity<(low+high)/2;
      if(black!==dark) { runs.push(0); dark=black; }
      runs[runs.length-1]++;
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
  function readFrame(video,canvas) {
    const width=canvas.width=Math.min(video.videoWidth,1600);
    canvas.height=7;
    const ctx=canvas.getContext("2d",{willReadFrequently:true});
    for(let i=0;i<7;i++) ctx.drawImage(video,0,video.videoHeight*(.41+i*.03),video.videoWidth,1,0,i,width,1);
    const pixels=ctx.getImageData(0,0,width,7).data;
    const seen=new Set();
    for(let y=0;y<7;y++) {
      const row=Array.from({length:width},(_,x)=>pixels[4*(y*width+x)+1]);
      const code=decodeRow(row);
      if(code && seen.has(code)) return code;
      if(code) seen.add(code);
    }
    return "";
  }
  async function camera(video,signal,found) {
    const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:"environment"},width:{ideal:1600}}});
    let timer;
    function stop() {
      clearTimeout(timer);
      stream.getTracks().forEach(t=>t.stop());
      if(video.srcObject===stream) video.srcObject=null;
    }
    if(signal.aborted) return stop();
    signal.addEventListener("abort",stop,{once:true});
    video.srcObject=stream;
    await video.play();
    const canvas=document.createElement("canvas");
    let detector;
    try {
      const supported=await BarcodeDetector.getSupportedFormats();
      const formats=["ean_13","ean_8","upc_a"].filter(f=>supported.includes(f));
      if(formats.length) detector=new BarcodeDetector({formats});
    } catch { /* Use scan lines below. */ }
    async function scan() {
      if(signal.aborted) return;
      let code="";
      if(video.readyState>=2) {
        try {
          if(detector) code=(await detector.detect(video)).map(d=>normalize(d.rawValue)).find(Boolean);
          if(!code && !signal.aborted) code=readFrame(video,canvas);
        } catch { detector=null; }
      }
      if(signal.aborted) return;
      if(code) found(code);
      else timer=setTimeout(scan,180);
    }
    scan();
  }
  return {normalize,key,product,lookup,camera,decodeRow};
})();
