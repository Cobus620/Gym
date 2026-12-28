const test=require("node:test");
const assert=require("node:assert/strict");
const read=file=>require("node:fs").readFileSync(require.resolve("../"+file),"utf8");
test("terms, registration and offline cache use the same release",()=>{
  const terms=read("terms.html"),html=read("index.html"),app=read("app.js"),sw=read("service-worker.js");
  const version=app.match(/termsVersion:"([^"]+)"/)[1];
  assert.ok(terms.includes("Version "+version));
  for(const [,id] of terms.matchAll(/href="#([^"]+)"/g)) assert.ok(terms.includes('id="'+id+'"'));
  for(const id of ["accept-risks","accept-policies"]){
    const input=html.match(new RegExp('<input[^>]*id="'+id+'"[^>]*>'))[0];
    assert.match(input,/required/);
    assert.doesNotMatch(input,/checked/);
  }
  assert.ok(sw.includes('"./terms.html"'));
  assert.ok(sw.includes(html.match(/src="(\.\/app\.js\?v=\d+)"/)[1]));
});
