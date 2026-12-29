"use strict";
// Keep action codes out of history, referrers, analytics and persistent storage.
function emailAction(url){
  const params=url.searchParams.has("mode") ? url.searchParams : new URLSearchParams(url.hash.slice(1));
  const code=params.get("oobCode"), mode=params.get("mode");
  if(!mode && !code) return url.searchParams.get("return")==="1" ? {returning:true} : {preview:true};
  if(!code || !/^[a-zA-Z0-9_-]{1,4096}$/.test(code)) return {};
  if(mode==="verifyEmail" || mode==="verifyAndChangeEmail") return {mode,code};
  if(!["resetPassword","recoverEmail","revertSecondFactorAddition","signIn"].includes(mode)) return {};
  // Firebase shares the handler setting. Keep other operations on its own domain.
  const target=new URL("https://rise-gym-tracker.firebaseapp.com/__/auth/action");
  target.searchParams.set("mode",mode);
  target.searchParams.set("oobCode",code);
  return {target};
}

async function showVerification(action,loadClient){
  const el=id=>document.getElementById(id);
  const confirm=el("confirm"),home=el("home");
  function show(title,message,label,handler){
    el("heading").textContent=title;
    el("message").textContent=message;
    home.hidden=!!handler;
    confirm.hidden=!handler;
    confirm.disabled=false;
    confirm.textContent=label || "";
    confirm.onclick=handler || null;
  }
  function failed(error){
    if(["auth/expired-action-code","auth/invalid-action-code","auth/user-disabled","auth/user-not-found","auth/email-already-in-use"].includes(error?.code)){
      show("Link unavailable","This link has expired, was used or is invalid. Return to ASCND and tap I’ve verified. If needed, request a fresh email.");
    } else {
      show("Couldn’t connect","Check your connection and try again. You can also reopen the link from your email.","Try again",start);
    }
  }
  async function start(){
    confirm.disabled=true;
    home.hidden=true;
    try{
      const client=await loadClient();
      if(action.target){
        action.target.searchParams.set("apiKey",client.auth.app.options.apiKey);
        location.replace(action.target.href);
        return;
      }
      const info=await client.checkActionCode(client.auth,action.code);
      const change=action.mode==="verifyAndChangeEmail";
      if(info.operation!==(change?"VERIFY_AND_CHANGE_EMAIL":"VERIFY_EMAIL")) throw {code:"auth/invalid-action-code"};
      // A mail scanner visiting the URL must never spend a one-time action.
      show(change?"Confirm your new email":"Verify your email",
        change?"Confirm this address as your new ASCND login. Your password stays the same.":"One last step. Confirm this address to finish setting up ASCND.",
        change?"Confirm new email":"Verify email",async()=>{
          if(confirm.disabled) return;
          confirm.disabled=true;
          confirm.textContent="Verifying…";
          try{
            await client.applyActionCode(client.auth,action.code);
            el("mail").setAttribute("hidden","");
            el("done").removeAttribute("hidden");
            show("Email verified",change?"Sign in to ASCND with your new email and existing password.":"Return to the ASCND window where you signed up and tap I’ve verified. If you closed it, open ASCND and sign in.");
          }catch(error){failed(error);}
        });
    }catch(error){failed(error);}
  }
  if(action.returning){
    // A continue URL alone is not proof of verification. Sign-up reloads
    // the authenticated Firebase user before it can unlock the account.
    show("Back to ASCND","Return to the app where you signed up and tap I’ve verified. If you closed it, sign in with your email and password.");
  }else if(action.preview){
    show("Verify your email","Open the link in your ASCND email to confirm your address. If you need a new link, sign in and tap Resend email.");
  }else if(action.code || action.target){
    show("Checking your link…","This usually takes a moment.");
    await start();
  }else failed({code:"auth/invalid-action-code"});
}
if(typeof window!=="undefined"){
  const action=emailAction(new URL(location.href));
  history.replaceState(null,"",location.pathname);
  showVerification(action,()=>import("./firebase-client.js?v=8"));
}
