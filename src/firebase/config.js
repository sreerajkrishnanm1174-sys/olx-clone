// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAB-2vCEx074ECvlT5XyrnyeG_bb8lBL1Q",
  authDomain: "olx-clone-c5de0.firebaseapp.com",
  projectId: "olx-clone-c5de0",
  storageBucket: "olx-clone-c5de0.firebasestorage.app",
  messagingSenderId: "488572027655",
  appId: "1:488572027655:web:027f2331284dfb2e01bba2",
  measurementId: "G-SHC956JN00"
};

// Initialize Firebase
// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db };
// const analytics = getAnalytics(app);