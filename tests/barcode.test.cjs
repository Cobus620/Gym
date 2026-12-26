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
