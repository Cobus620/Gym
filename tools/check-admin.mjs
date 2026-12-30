// Run under firebase emulators:exec --only firestore with firebase and @firebase/rules-unit-testing.
import {initializeTestEnvironment,assertFails,assertSucceeds} from '@firebase/rules-unit-testing';
import {doc,setDoc,getDoc,collection,getDocs,serverTimestamp,deleteDoc,writeBatch} from 'firebase/firestore';
import {readFileSync} from 'node:fs';
if(!process.env.FIRESTORE_EMULATOR_HOST) throw Error('Emulator required');
const env=await initializeTestEnvironment({projectId:'demo-ascnd',firestore:{rules:readFileSync('firestore.rules','utf8')}});
try {
  const account=(id,provider='google.com',verified=true)=>env.authenticatedContext(id,{
    email:id+'@example.org',email_verified:verified,firebase:{sign_in_provider:provider}
  }).firestore();
  const owner=account('owner'), user=account('member','password'), other=account('other');
  const ref=(db,name)=>doc(db,name,'member');
  const ban={reason:'Reported spam',by:'owner',at:serverTimestamp()};
  await env.withSecurityRulesDisabled(async c=>setDoc(doc(c.firestore(),'config/admin'),{email:'owner@example.org'}));
  await assertFails(setDoc(doc(user,'config/admin'),{email:'member@example.org'}));
  await assertSucceeds(setDoc(ref(user,'users'),{revision:1}));
  const entry={email:'member@example.org',verified:true,seen:serverTimestamp()};
  await assertFails(setDoc(ref(user,'directory'),{...entry,email:'other@example.org'}));
  await assertSucceeds(setDoc(ref(user,'directory'),entry));
  for(const db of [user,other,account('owner','password'),account('owner','google.com',false),env.unauthenticatedContext().firestore()]){
    await assertFails(getDocs(collection(db,'directory')));
    await assertFails(setDoc(ref(db,'bans'),ban));
  }
  await assertSucceeds(getDocs(collection(owner,'directory')));
  await assertFails(getDoc(ref(owner,'users')));
  await assertFails(setDoc(ref(owner,'bans'),{...ban,reason:'  '}));
  await assertSucceeds(setDoc(ref(owner,'bans'),ban));
  await assertSucceeds(getDoc(ref(user,'bans')));
  await assertFails(getDoc(ref(other,'bans')));
  await assertFails(deleteDoc(ref(user,'bans')));
  await assertFails(getDoc(ref(user,'users')));
  await assertFails(getDoc(ref(user,'cards')));
  await assertFails(setDoc(ref(user,'directory'),entry));
  await assertSucceeds(deleteDoc(ref(owner,'bans')));
  await assertSucceeds(getDoc(ref(user,'users')));
  const batch=writeBatch(user);
  batch.delete(ref(user,'directory'));batch.delete(ref(user,'users'));
  await assertSucceeds(batch.commit());
  console.log('ASCND RULES PASS');
} finally {await env.cleanup();}
