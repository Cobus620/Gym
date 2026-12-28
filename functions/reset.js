"use strict";
const {randomInt,randomBytes,createHmac,timingSafeEqual,createCipheriv,createDecipheriv}=require("node:crypto");

const minute=60000, lifetime=10*minute;
const validCode=value=>typeof value==="string" && /^[0-9]{6}$/.test(value);

// These collections are server-only. TTL handles storage cleanup, never authorisation.
function createReset({db,auth,secret,send,now=Date.now}){
  if(!secret || Buffer.byteLength(secret)<32) throw Error("Missing reset secret");
  const mac=(...parts)=>createHmac("sha256",secret).update(JSON.stringify(parts)).digest();
  const boxKey=mac("reset-envelope-v1");
  function seal(value,context){
    const iv=randomBytes(12);
    const cipher=createCipheriv("aes-256-gcm",boxKey,iv);
    cipher.setAAD(Buffer.from(context));
    const body=Buffer.concat([cipher.update(value,"utf8"),cipher.final()]);
    return Buffer.concat([iv,cipher.getAuthTag(),body]).toString("base64");
  }
  function open(value,context){
    const bytes=Buffer.from(value,"base64");
    const decipher=createDecipheriv("aes-256-gcm",boxKey,bytes.subarray(0,12));
    decipher.setAAD(Buffer.from(context));
    decipher.setAuthTag(bytes.subarray(12,28));
    return Buffer.concat([decipher.update(bytes.subarray(28)),decipher.final()]).toString();
  }
  const challenge=id=>db.collection("ascndReset").doc(id);
  const budget=(scope,value)=>db.collection("ascndResetLimits").doc(mac(scope,value).toString("hex"));
  function limit(previous,time,max,cooldown=0){
    const data=previous && time<previous.until ? previous : {until:time+60*minute,count:0};
    if(data.count>=max || time<data.next) return null;
    return {count:data.count+1,until:data.until,next:time+cooldown,expiresAt:new Date(data.until+minute)};
  }
  async function request(email,ip){
    const id=mac("email",email).toString("hex");
    const job=db.collection("ascndResetMail").doc();
    const network=budget("send",ip), account=budget("mail",email);
    // Queue before looking up a user so response timing and body do not reveal membership.
    await db.runTransaction(async tx=>{
      const time=now();
      const a=limit((await tx.get(network)).data(),time,30);
      if(!a) return;
      const b=limit((await tx.get(account)).data(),time,5,minute);
      tx.set(network,a);
      if(!b) return;
      tx.set(account,b);
      const expiresAt=new Date(time+lifetime);
      tx.set(challenge(id),{job:job.id,until:time+lifetime,expiresAt});
      tx.set(job,{id,address:seal(email,"mail/"+job.id),expiresAt});
    });
  }
  async function deliver(job){
    // Atomically claim the job even if the event is delivered more than once.
    const work=await db.runTransaction(async tx=>{
      const data=(await tx.get(job)).data();
      if(!data) return;
      const current=(await tx.get(challenge(data.id))).data();
      tx.delete(job);
      if(current?.job===job.id && current.until>now()) return data;
    });
    if(!work) return;
    const email=open(work.address,"mail/"+job.id);
    let user;
    try { user=await auth.getUserByEmail(email); }
    catch(error){ if(error.code==="auth/user-not-found") return; throw error; }
    if(user.disabled || user.email?.toLowerCase()!==email) return;
    const url=new URL(await auth.generatePasswordResetLink(user.email));
    const token=url.searchParams.get("oobCode");
    if(!token || url.searchParams.get("mode")!=="resetPassword") throw Error("Invalid reset action");
    const code=String(randomInt(1000000)).padStart(6,"0");
    const ref=challenge(work.id);
    const ready=await db.runTransaction(async tx=>{
      const data=(await tx.get(ref)).data();
      if(data?.job!==job.id || data.until<=now()) return false;
      const until=now()+lifetime;
      tx.set(ref,{job:job.id,until,expiresAt:new Date(until),remaining:5,
        digest:mac("pin",work.id,job.id,code).toString("hex"),
        token:seal(token,"token/"+work.id+"/"+job.id)});
      return true;
    });
    if(ready) await send(user.email,code,job.id);
  }
  async function verify(email,code,ip){
    if(!validCode(code)) return null;
    const id=mac("email",email).toString("hex"), ref=challenge(id), network=budget("check",ip);
    // Consume the PIN inside the same transaction that checks it. Only the
    // original Firebase action can change a password, even after a correct PIN.
    const match=await db.runTransaction(async tx=>{
      const time=now();
      const quota=limit((await tx.get(network)).data(),time,60);
      if(!quota) return null;
      const data=(await tx.get(ref)).data();
      tx.set(network,quota);
      if(!data?.digest || data.until<=time || data.remaining<1) return null;
      if(!timingSafeEqual(mac("pin",id,data.job,code),Buffer.from(data.digest,"hex"))){
        if(data.remaining===1) tx.delete(ref);
        else tx.set(ref,{...data,remaining:data.remaining-1});
        return null;
      }
      tx.delete(ref);
      return data;
    });
    return match ? open(match.token,"token/"+id+"/"+match.job) : null;
  }
  return {request,deliver,verify};
}

async function handleReset(service,req,res){
  res.set("Cache-Control","no-store");
  if(req.method!=="POST" || !req.is("application/json")) return res.sendStatus(400);
  const {action,email,code}=req.body || {};
  if(typeof email!=="string" || email.length>254 || !/^[^\s@]+@[^\s@]+$/.test(email)) return res.sendStatus(400);
  const address=email.toLowerCase();
  const ip=req.ip || "unknown";
  if(action==="request"){
    await service.request(address,ip);
    return res.json({accepted:true});
  }
  if(action==="verify" && validCode(code)){
    const token=await service.verify(address,code,ip);
    return res.json({token});
  }
  return res.sendStatus(400);
}

async function sendEmail(apiKey,from,to,code,id){
  const result=await fetch("https://api.resend.com/emails",{
    method:"POST",redirect:"error",signal:AbortSignal.timeout(10000),
    headers:{Authorization:"Bearer "+apiKey,"Content-Type":"application/json","Idempotency-Key":"reset-"+id},
    body:JSON.stringify({from,to:[to],subject:"Your ASCND password reset code",
      text:"Enter this code in ASCND to reset your password.\n\n"+code+"\n\nIt expires in 10 minutes. Only the latest code works. Never share it. If you didn’t ask for this, ignore this email."})
  });
  if(!result.ok) throw Error("Reset delivery unavailable");
}
module.exports={createReset,handleReset,sendEmail};
