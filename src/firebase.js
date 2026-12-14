// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAW5nFrWz_rF0mfoonQw9kAXLOhLXTkiGg",
  authDomain: "technest-ceedd.firebaseapp.com",
  projectId: "technest-ceedd",
  storageBucket: "technest-ceedd.firebasestorage.app",
  messagingSenderId: "505624282292",
  appId: "1:505624282292:web:2e4a1cc2cee72b02a603e1",
  measurementId: "G-93QDNKFCQM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);