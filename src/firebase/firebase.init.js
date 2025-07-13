// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDRBca3GGImbjSagkRppjj8LLbwrpy7Lhs",
  authDomain: "newspaper-app-a3142.firebaseapp.com",
  projectId: "newspaper-app-a3142",
  storageBucket: "newspaper-app-a3142.firebasestorage.app",
  messagingSenderId: "483834490722",
  appId: "1:483834490722:web:03c21b2389c0b25328063b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);