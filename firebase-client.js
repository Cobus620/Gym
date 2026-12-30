import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword, deleteUser, EmailAuthProvider, reauthenticateWithCredential,
  getAuth,
  inMemoryPersistence,
  onAuthStateChanged,
  setPersistence,
  sendEmailVerification, verifyBeforeUpdateEmail, reload, checkActionCode, applyActionCode,
  sendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset,
  GoogleAuthProvider, signInWithPopup, linkWithCredential,
  signInWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";
import {
  doc,
  getDoc,
  collection, getDocsFromServer, query, orderBy, limit, where, getDocs, getDocFromServer, setDoc, updateDoc, deleteDoc, addDoc, onSnapshot,
  getFirestore,
  runTransaction,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

export const firebaseConfig = {
  apiKey: "AIzaSyDL5PVesAdpDJ0ZHGbEcaEzZwWOOvXHE8s",
  authDomain: "rise-gym-tracker.firebaseapp.com",
  projectId: "rise-gym-tracker",
  storageBucket: "rise-gym-tracker.firebasestorage.app",
  messagingSenderId: "122864391432",
  appId: "1:122864391432:web:689bd135f5d1bbd24508bd"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export {
  browserLocalPersistence,
  createUserWithEmailAndPassword, deleteUser, EmailAuthProvider, reauthenticateWithCredential,
  doc,
  getDoc,
  collection, getDocsFromServer, query, orderBy, limit, where, getDocs, getDocFromServer, setDoc, updateDoc, deleteDoc, addDoc, onSnapshot,
  inMemoryPersistence,
  onAuthStateChanged,
  runTransaction,
  serverTimestamp,
  setPersistence,
  sendEmailVerification, verifyBeforeUpdateEmail, reload, checkActionCode, applyActionCode,
  sendPasswordResetEmail,
  verifyPasswordResetCode,
  confirmPasswordReset,
  GoogleAuthProvider, signInWithPopup, linkWithCredential,
  signInWithEmailAndPassword,
  signOut
};
