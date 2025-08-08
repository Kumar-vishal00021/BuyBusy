// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAj7Y-Sv18rZBjamEFDDT0KqQBVYUe-fQU",
  authDomain: "buybusy-vky.firebaseapp.com",
  projectId: "buybusy-vky",
  storageBucket: "buybusy-vky.firebasestorage.app",
  messagingSenderId: "124847737110",
  appId: "1:124847737110:web:81cf2f90e7df5d8d5b6837",
  measurementId: "G-Y864PSX7R5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
export const auth = getAuth(app);