import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  projectId: "pawsitive-sanctuary-kff23",
  appId: "1:1004401557141:web:d7c21cdb20864f5634e59c",
  storageBucket: "pawsitive-sanctuary-kff23.firebasestorage.app",
  apiKey: "AIzaSyCP2uduTSt0qzc9tobWyu8rOu6dPwl6JSs",
  authDomain: "pawsitive-sanctuary-kff23.firebaseapp.com",
  messagingSenderId: "1004401557141",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

export { app, auth, db, storage };
