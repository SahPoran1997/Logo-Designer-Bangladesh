// ----------------------------------------------------------------
// FIREBASE CONFIG
// Replace the placeholder values below with the config object
// Firebase gave you when you registered your web app.
//
// Firebase console → Project settings → General → "Your apps" →
// the </> (web) icon → copy the firebaseConfig object shown there.
// ----------------------------------------------------------------
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDz-HEYiY_dB0DWqOsmWO6Z_b9c2pBxsqc",
  authDomain: "logo-designer-bangladesh.firebaseapp.com",
  projectId: "logo-designer-bangladesh",
  storageBucket: "logo-designer-bangladesh.firebasestorage.app",
  messagingSenderId: "388274563252",
  appId: "1:388274563252:web:315c40564fbf6eb4ff8fe1",
  measurementId: "G-EVEHG01ZNN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);