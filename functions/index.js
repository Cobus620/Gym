// Account cleanup remains an Auth-only trigger. Password recovery uses separate v2 functions.
const functions = require("firebase-functions/v1");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore} = require("firebase-admin/firestore");
const {getAuth} = require("firebase-admin/auth");
const {cleanupDeletedUser} = require("./purge");
initializeApp();
exports.cleanupRiseAccount = functions.runWith({timeoutSeconds:540,failurePolicy:true})
  .auth.user().onDelete(user=>cleanupDeletedUser(getAuth(),getFirestore(),user.uid));

const {onRequest}=require("firebase-functions/v2/https");
const {onDocumentCreated}=require("firebase-functions/v2/firestore");
const {defineSecret,defineString}=require("firebase-functions/params");
const {createReset,handleReset,sendEmail}=require("./reset");
const key=defineSecret("ASCND_RESET_SECRET");
const apiKey=defineSecret("ASCND_RESEND_KEY");
const sender=defineString("ASCND_RESET_FROM",{default:""});
const options={region:"us-central1",maxInstances:3,timeoutSeconds:30};

exports.ascndResetCode=onRequest({...options,secrets:[key],cors:["https://cobus620.github.io"]},async(req,res)=>{
  try {
    const service=createReset({db:getFirestore(),secret:key.value()});
    await handleReset(service,req,res);
  } catch { res.status(503).json({unavailable:true}); }
});
exports.ascndResetMail=onDocumentCreated({...options,document:"ascndResetMail/{job}",secrets:[key,apiKey]},async event=>{
  try {
    const service=createReset({db:getFirestore(),auth:getAuth(),secret:key.value(),
      send:(to,code,id)=>sendEmail(apiKey.value(),sender.value(),to,code,id)});
    await service.deliver(event.data.ref);
  } catch {
    // No tokens, addresses or provider payloads in the logs.
    console.error("ASCND reset mail delivery failed. Check mail configuration and service health.");
  }
});

const {sendVerification}=require("./verification");
exports.ascndVerifyEmail=onRequest({...options,secrets:[apiKey],cors:["https://cobus620.github.io"]},async(req,res)=>{
  res.set("Cache-Control","no-store");
  if(req.method!=="POST") return res.sendStatus(405);
  const token=req.get("Authorization")?.match(/^Bearer (\S+)$/)?.[1];
  if(!token) return res.sendStatus(401);
  try {
    const status=await sendVerification({token,ip:req.ip || "unknown",auth:getAuth(),db:getFirestore(),from:sender.value(),key:apiKey.value()});
    return res.sendStatus(status);
  } catch { return res.sendStatus(503); }
});
