async function cleanupDeletedUser(auth,db,uid) {
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(uid)) throw Error("Unexpected account identifier");
  try {
    await auth.getUser(uid);
    return; // A delayed event must never clear a recreated account.
  } catch(error) {
    if (error.code!=="auth/user-not-found") throw error;
  }
  // listDocuments also returns missing parent documents with surviving subcollections.
  const refs=await db.collection("links").listDocuments();
  for (const ref of refs) {
    const pair=ref.id.split(".");
    if (pair.length===2 && pair.includes(uid)) await db.recursiveDelete(ref);
  }
  for (const name of ["cards","users","directory","bans"]) await db.recursiveDelete(db.collection(name).doc(uid));
}
module.exports={cleanupDeletedUser};
