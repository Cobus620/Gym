"use strict";
const {readFileSync}=require("node:fs");
const {join}=require("node:path");
const {createHash}=require("node:crypto");
const page="https://cobus620.github.io/Gym/verify.html";
const template=readFileSync(join(__dirname,"verification-email.html"),"utf8");

function verificationEmail(firebaseLink){
  const params=new URL(firebaseLink).searchParams;
  const code=params.get("oobCode");
  if(params.get("mode")!=="verifyEmail" || !code || !/^[A-Za-z0-9_-]+$/.test(code)) throw Error("Invalid verification action");
  // The fragment stays out of HTTP requests to the static site.
  const url=page+"#mode=verifyEmail&oobCode="+code;
  const marker='href="'+page+'"';
  if(template.split(marker).length!==2) throw Error("Verification button missing");
  return {
    subject:"Verify your ASCND email address",
    html:template.replace(marker,'href="'+url.replace("&","&amp;")+'"'),
    text:"Welcome to ASCND. Verify your email to finish setting up your account.\n\n"+url+"\n\nNever share this link. If you didn't sign up, ignore this message."
  };
}

async function sendVerification({token,ip,auth,db,from,key,send=fetch}){
  // Accept no caller-supplied recipient, HTML, action URL or redirect.
  if(!token || !from || !key) return 503;
  let claims;
  try {claims=await auth.verifyIdToken(token,true);}
  catch {return 401;}
  const user=await auth.getUser(claims.uid);
  if(user.disabled || !user.email || user.email!==claims.email || user.emailVerified) return 403;
  const collection=db.collection("ascndVerificationLimits");
  const ref=value=>collection.doc(createHash("sha256").update(value).digest("hex"));
  const account=ref("user/"+user.uid),network=ref("ip/"+ip);
  const allowed=await db.runTransaction(async tx=>{
    const now=Date.now();
    const counters=[];
    for(const [entry,max,delay] of [[account,5,60000],[network,30,0]]){
      const old=(await tx.get(entry)).data();
      const row=old && now<old.until ? old : {until:now+3600000,count:0};
      if(now<row.next || row.count>=max) return false;
      counters.push([entry,{until:row.until,count:row.count+1,next:now+delay,expiresAt:new Date(row.until)}]);
    }
    for(const pair of counters) tx.set(...pair);
    return true;
  });
  if(!allowed) return 429;
  const mail=verificationEmail(await auth.generateEmailVerificationLink(user.email));
  const response=await send("https://api.resend.com/emails",{
    method:"POST",redirect:"error",signal:AbortSignal.timeout(10000),
    headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},
    body:JSON.stringify({from,to:[user.email],...mail})
  });
  return response.ok ? 202 : 503;
}
module.exports={sendVerification,verificationEmail};
