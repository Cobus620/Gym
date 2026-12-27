// Server only. No public endpoint. Only Firebase Auth deletion events trigger cleanup.
const functions = require("firebase-functions/v1");
const {initializeApp} = require("firebase-admin/app");
const {getFirestore} = require("firebase-admin/firestore");
const {getAuth} = require("firebase-admin/auth");
const {cleanupDeletedUser} = require("./purge");
initializeApp();
exports.cleanupRiseAccount = functions.runWith({timeoutSeconds:540,failurePolicy:true})
  .auth.user().onDelete(user=>cleanupDeletedUser(getAuth(),getFirestore(),user.uid));
