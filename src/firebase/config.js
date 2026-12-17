// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBmnrovRIjSqimUaH99pK20Nn-JCLc8Pw0",
  authDomain: "e-commerce-app-1db68.firebaseapp.com",
  projectId: "e-commerce-app-1db68",
  storageBucket: "e-commerce-app-1db68.firebasestorage.app",
  messagingSenderId: "873691654231",
  appId: "1:873691654231:web:86750103aa0abc45e5db12",
  measurementId: "G-DEK1WX7K70"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);


export {auth};