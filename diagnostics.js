// Load before the application so startup failures are visible after a reload.
// Never persist raw exceptions, URLs, stack traces, input values or account IDs.
(() => {
  const storageKey="ascnd.diagnostics.1", release=100;
  const types=["Error","TypeError","ReferenceError","RangeError","SyntaxError","QuotaExceededError","SecurityError","AbortError"];
  const kinds=["runtime","promise","asset","sync","barcode","save"];
  const files=["app.js","nutrition.js","nutrition-model.js","barcode.js","firebase-client.js","friends.js","timer.js","muscles.js","foods.js","progress-card.js","styles.css","finish.css"];
  const safe=n=>Number.isInteger(n) && n>0 && n<=1000000 ? n : 0;
  const clean=r=>({
    release:safe(r.release),kind:kinds.includes(r.kind)?r.kind:"runtime",
    type:types.includes(r.type)?r.type:"Error",file:files.includes(r.file)?r.file:"other",
    line:safe(r.line),column:safe(r.column),count:safe(r.count)||1,
    day:safe(r.day)
  });
  const day=()=>Math.floor(Date.now()/86400000);
  let rows=[];
  try {
    rows=JSON.parse(localStorage.getItem(storageKey)||"[]").slice(-30).map(clean).filter(r=>r.day>day()-14 && r.day<=day());
  } catch {}
  function save(){
    try { localStorage.setItem(storageKey,JSON.stringify(rows)); } catch {}
  }
  function record(kind,error,url="",line,column){
    try {
      const file=String(url).split(/[?#]/)[0].split("/").pop();
      const row=clean({release,kind,type:error?.name,file,line,column,day:day()});
      const old=rows.findIndex(r=>Object.keys(row).every(k=>k==="count" || row[k]===r[k]));
      if(old>=0) row.count=Math.min(1000000,rows.splice(old,1)[0].count+1);
      rows.push(row);
      rows=rows.slice(-30).filter(r=>r.day>day()-14);
      save();
    } catch {}
  }
  window.addEventListener("error",e=>{
    if(e.target===window || e.filename) record("runtime",e.error,e.filename,e.lineno,e.colno);
    else if(["SCRIPT","LINK","IMG"].includes(e.target?.tagName)) record("asset",null,e.target.src||e.target.href);
  },true);
  window.addEventListener("unhandledrejection",e=>record("promise",e.reason));
  window.ascndDiagnostics={
    record,
    report:()=>rows.map(r=>({...r})),
    clear(){ rows=[]; try { localStorage.removeItem(storageKey); } catch {} }
  };
})();
