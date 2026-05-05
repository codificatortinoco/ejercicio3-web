// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAiWI0NdMxRWmk0KJVPEeKbv6HhF6LKt50",
  authDomain: "lab-7-a8973.firebaseapp.com",
  projectId: "lab-7-a8973",
  storageBucket: "lab-7-a8973.firebasestorage.app",
  messagingSenderId: "145809902605",
  appId: "1:145809902605:web:835f386525163cddc09944",
  measurementId: "G-D2D3PEG3XV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const authService = getAuth(app);
