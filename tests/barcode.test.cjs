const test=require("node:test");
const assert=require("node:assert/strict");
const source=require("node:fs").readFileSync(require.resolve("../barcode.js"),"utf8");
const B=Function(source+";return RiseBarcode")();

test("validates GTIN digits and matches UPC with its EAN representation",()=>{
  assert.equal(B.normalize("4006 3813 33931"),"4006381333931");
  assert.equal(B.normalize("96385074"),"96385074");
  assert.equal(B.normalize("036000291452"),"036000291452");
  assert.equal(B.key("036000291452"),B.key("0036000291452"));
  for(const code of ["4006381333932","00000000","bad","123456"]) assert.equal(B.normalize(code),"");
});
test("Open Food Facts uses per-100 values and preserves missing fields and zero",()=>{
  const item=B.product({product_name:"Test",brands:"Example",serving_size:"1 glass (250 ml)",
    nutriments:{"energy-kj_100g":418.4,proteins_100g:0,fat_100g:2,carbohydrates_serving:20}});
  assert.deepEqual(item.base,[100,0,null,2]);
  assert.equal(item.unit,"ml");
  assert.equal(item.serving,250);
  assert.deepEqual(B.product({}).base,[null,null,null,null]);
  assert.equal(B.product({nutriments:{"energy-kcal_100g":45,energy_100g:100}}).base[0],45);
});
test("decodes EAN-13 and EAN-8 scanlines in both directions",()=>{
  const L=["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"];
  const invert=s=>s.replace(/[01]/g,d=>d==="1"?"0":"1");
  for(const [code,modes] of [["4006381333931","LGLLGG"],["96385074","LLLL"]]) {
    const left=code.slice(-modes.length*2,-modes.length);
    const right=code.slice(-modes.length);
    const bits="0000000000101"+[...left].map((d,i)=>modes[i]==="L"?L[d]:invert([...L[d]].reverse().join(""))).join("")+
      "01010"+[...right].map(d=>invert(L[d])).join("")+"1010000000000";
    const row=[...bits].flatMap(bit=>Array(3).fill(bit==="1"?20:215));
    assert.equal(B.decodeRow(row),code);
    assert.equal(B.decodeRow(row.reverse()),code);
  }
  assert.equal(B.decodeRow(Array(500).fill(100)),"");
});
test("camera stops when cancelled during a permission prompt",async()=>{
  let stopped=false;
  const nav={mediaDevices:{getUserMedia:async()=>({getTracks:()=>[{stop(){stopped=true;}}]})}};
  const camera=Function("navigator",source+";return RiseBarcode.camera")(nav);
  const controller=new AbortController();
  const pending=camera({},controller.signal,()=>assert.fail());
  controller.abort();
  await pending;
  assert.ok(stopped);
});
test("a detected product stops the stream and only the code reaches lookup",async()=>{
  let stopped=false, url, found;
  const nav={mediaDevices:{getUserMedia:async()=>({getTracks:()=>[{stop(){stopped=true;}}]})}};
  class Detector {
    static async getSupportedFormats(){return ["ean_13"];}
    async detect(){return [{rawValue:"4006381333931"}];}
  }
  const fakeFetch=async link=>{url=link;return {status:404};};
  const scanner=Function("navigator","document","BarcodeDetector","fetch",source+";return RiseBarcode")(
    nav,{createElement:()=>({})},Detector,fakeFetch);
  const controller=new AbortController();
  const video={readyState:2,play:async()=>{}};
  await scanner.camera(video,controller.signal,code=>{found=code;controller.abort();});
  assert.equal(found,"4006381333931");
  assert.ok(stopped);
  assert.equal(video.srcObject,null);
  assert.equal(await scanner.lookup(found),null);
  assert.match(url,/^https:\/\/world\.openfoodfacts\.org\/api\/v2\/product\/4006381333931\.json\?/);
});

function labelRow(scale,shade=0) {
  // EAN-13 4006381333931
  const bits="0000000000101"+"0001101"+"0100111"+"0101111"+"0111101"+"0001001"+"0110011"+"01010"+
    "1000010"+"1000010"+"1000010"+"1110100"+"1000010"+"1100110"+"1010000000000";
  return Array.from({length:Math.floor(bits.length*scale)},(_,i)=>
    (bits[Math.floor(i/scale)]==="1"?22:122)+Math.round(i/(bits.length*scale)*shade));
}
test("fractional pixel camera bars with a brightness gradient",()=>{
  for (const scale of [2.5,3,3.25,4.8,6]) {
    const row=labelRow(scale,120);
    assert.equal(B.decodeRow(row),"4006381333931","width "+scale);
  }
});
test("software fallback scans sideways labels and requires two matching rows",()=>{
  const row=labelRow(3);
  let sideways=false, copies=2;
  const ctx={translate(){},rotate(){sideways=true},drawImage(){},
    getImageData(x,y,w,h){
      const data=new Uint8Array(w*h*4);
      if(sideways) for(let i=0;i<w*copies;i++)data.fill(row[i%w],i*4,i*4+3);
      return {data};
    }};
  const canvas={getContext:()=>ctx};
  const video={videoWidth:200,videoHeight:row.length};
  assert.equal(B.readFrame(video,canvas),"4006381333931");
  sideways=false; copies=1;
  assert.equal(B.readFrame(video,canvas),"");
});

test("soft edges under uneven light still decode across fractional camera pixels",()=>{
  for (const scale of [1.6,1.9,2.1,2.4,2.7,3.1,3.4,4.1]) {
    const raw=labelRow(scale*20,100);
    for (const blur of [5,10,15,20,25,30]) for(let offset=0;offset<20;offset+=2) {
      const row=[];
      for(let i=offset+blur;i<raw.length-blur;i+=20) {
        let v=0;
        for(let j=-blur;j<=blur;j++) v+=raw[i+j]*(blur+1-Math.abs(j));
        row.push(Math.round(v/(blur+1)**2));
      }
      assert.equal(B.decodeRow(row),"4006381333931",JSON.stringify({scale,blur,offset}));
    }
  }
});

test("a stalled native reader falls back to actual frame pixels and releases the camera",async()=>{
  const row=labelRow(3);
  let stopped=false,found;
  const nav={mediaDevices:{getUserMedia:async()=>({getTracks:()=>[{stop(){stopped=true;}}]})}};
  class Detector {
    static async getSupportedFormats(){return ["ean_13"];}
    detect(){return new Promise(()=>{});}
  }
  const ctx={drawImage(){},getImageData(x,y,w,h){
    const data=new Uint8Array(w*h*4);
    for(let i=0;i<w*2;i++) data.fill(row[i%w],i*4,i*4+3);
    return {data};
  }};
  const scanner=Function("navigator","document","BarcodeDetector",source+";return RiseBarcode")(
    nav,{createElement:()=>({getContext:()=>ctx})},Detector);
  const video={readyState:2,videoWidth:row.length,videoHeight:480,play:async()=>{}};
  const controller=new AbortController();
  try {
    await scanner.camera(video,controller.signal,code=>{found=code;});
    assert.equal(found,"4006381333931");
    assert.equal(video.srcObject,null);
    assert.ok(stopped);
  } finally {controller.abort();}
});

test("typed codes accept copied separators and retry equivalent UPC and EAN forms only",async()=>{
  const urls=[];
  const lookup=Function("fetch",source+";return RiseBarcode.lookup")(async url=>{
    urls.push(url);
    return urls.length===1 ? {status:404} : {ok:true,json:async()=>({product:{product_name:"Example"}})};
  });
  assert.equal((await lookup("0\u200b36000–29145 2")).name,"Example");
  assert.match(urls[0],/\/036000291452\.json/);
  assert.match(urls[1],/\/0036000291452\.json/);
  await assert.rejects(lookup("4006381333932"),/Invalid/);
  assert.equal(urls.length,2);
});

test("live camera reads soft bars on the detailed pass without a native detector",async()=>{
  let row=labelRow(2.5,70);
  for(let n=0;n<5;n++) row=row.map((x,i)=>Math.round(((row[i-1]??x)+2*x+(row[i+1]??x))/4));
  assert.equal(B.decodeRow(row),"");
  let stopped=false;
  const nav={mediaDevices:{getUserMedia:async()=>({getTracks:()=>[{stop(){stopped=true}}]})}};
  const ctx={drawImage(){},translate(){},rotate(){},getImageData(x,y,w,h){
    const data=new Uint8ClampedArray(w*h*4);
    if(w===row.length) for(let i=0;i<2*w;i++) data.fill(row[i%w],4*i,4*i+3);
    return {data};
  }};
  const doc={createElement:()=>({getContext:()=>ctx})};
  const scanner=Function("navigator","document","BarcodeDetector",source+";return RiseBarcode")(nav,doc,undefined);
  const video={videoWidth:row.length,videoHeight:480,readyState:2,play:async()=>{}};
  const control=new AbortController();
  let timer;
  try {
    const found=await new Promise((resolve,reject)=>{
      timer=setTimeout(()=>reject(Error("No live read")),2000);
      scanner.camera(video,control.signal,resolve).catch(reject);
    });
    assert.equal(found,"4006381333931");
    assert.equal(stopped,true);
    assert.equal(await scanner.capture(video,control.signal),found);
  } finally {clearTimeout(timer);control.abort();}
});

test("mobile startup retries a rejected facing preference and releases a failed preview",async()=>{
  const calls=[];
  let stopped=false;
  const mediaDevices={async getUserMedia(opts){
    calls.push(opts);
    if (calls.length===1) throw Object.assign(Error(),{name:"NotFoundError"});
    return {getTracks:()=>[{stop(){stopped=true;}}]};
  }};
  const camera=Function("navigator",source+";return RiseBarcode.camera")({mediaDevices});
  const video={play(){assert.ok(this.muted && this.playsInline);throw Error("preview failed");}};
  await assert.rejects(camera(video,new AbortController().signal,()=>{}),/preview failed/);
  assert.equal(calls[0].video.facingMode.ideal,"environment");
  assert.equal(calls[1].video,true);
  assert.ok(stopped);
  assert.equal(video.srcObject,null);
});

test("denied camera permission does not cause a second prompt",async()=>{
  let calls=0;
  const mediaDevices={async getUserMedia(){calls++;throw Object.assign(Error(),{name:"NotAllowedError"});}};
  const camera=Function("navigator",source+";return RiseBarcode.camera")({mediaDevices});
  await assert.rejects(camera({},new AbortController().signal,()=>{}),{name:"NotAllowedError"});
  assert.equal(calls,1);
});

test("Rhodes mixed vegetables in curry sauce fills all four fields offline",async()=>{
  const api=Function("fetch",source+";return RiseBarcode")(()=>{throw Error("Unexpected network request")});
  for(const code of ["6005044001482","06005044001482"]){
    const info=await api.lookup(code);
    assert.equal(info.unit,"g");
    assert.deepEqual(info.base,[63.81,3.9,9,.5]);
    assert.equal(info.serving,100);
    assert.match(info.name,/Mixed Vegetables in Curry Sauce/);
  }
  assert.equal(api.localProduct("4006381333931"),null);
});
test("serving-only labels require a known portion, preserve zeros and leave gaps blank",()=>{
  const nutriments={"energy-kj_serving":104.6,proteins_serving:2,fat_serving:0};
  assert.deepEqual(B.product({serving_size:"25 g",nutriments}).base,[100,8,null,0]);
  assert.deepEqual(B.product({serving_quantity:250,serving_quantity_unit:"ml",nutriments}).base,[10,.8,null,0]);
  assert.deepEqual(B.product({serving_size:"1 bowl",nutriments}).base,[null,null,null,null]);
});

test("unsupported rear-camera preference retries default video without audio",async()=>{
  let calls=0,stopped=false;
  const controller=new AbortController();
  const camera=Function("navigator",source+";return RiseBarcode.camera")({mediaDevices:{
    async getUserMedia(options){
      if(++calls===1) throw Object.assign(Error(),{name:"NotSupportedError"});
      assert.deepEqual(options,{audio:false,video:true});
      controller.abort();
      return {getTracks:()=>[{stop(){stopped=true;}}]};
    }
  }});
  await camera({},controller.signal,()=>{});
  assert.equal(calls,2);
  assert.ok(stopped);
});

test("playback permission retries the granted stream without asking for the camera twice",async()=>{
  let requests=0,stops=0,gestures=0;
  const controller=new AbortController();
  const stream={getTracks:()=>[{stop(){stops++;}}]};
  const camera=Function("navigator",source+";return RiseBarcode.camera")({mediaDevices:{
    async getUserMedia(){requests++;return stream;}
  }});
  const video={play(){throw Object.assign(Error(),{name:"NotAllowedError"});}};
  await camera(video,controller.signal,()=>{},()=>{},async()=>{
    gestures++;
    assert.equal(video.srcObject,stream);
    controller.abort();
  });
  assert.deepEqual([requests,gestures,stops],[1,1,1]);
  assert.equal(video.srcObject,null);
});
