// lib/firebase.js

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyA07BsoqAtTfiDnc08R4Cpl5rIGJtphwYc",
  authDomain: "skillswap-eb03c.firebaseapp.com",
  projectId: "skillswap-eb03c",
  storageBucket: "skillswap-eb03c.firebasestorage.app",
  messagingSenderId: "954775011859",
  appId: "1:954775011859:web:63a07e450af28a4a0175e6",
  measurementId: "G-CZSBCDJXXZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize services
export const auth = getAuth(app);
export const db = getFirestore(app);
