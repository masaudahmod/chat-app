// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// import {
//   API_KEY,
//   APP_ID,
//   AUTH_DOMAIN,
//   MEASUREMENT_ID,
//   MESSAGING_SENDER_ID,
//   PROJECT_ID,
//   STORAGE_BUCKET,
// } from "./services/constant";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional

const firebaseConfig = {
  apiKey: "AIzaSyCI6W8L-NaaVlP4G93f5JWYclMB6I5bppM",
  authDomain: "chat-app-f37a7.firebaseapp.com",
  projectId: "chat-app-f37a7",
  storageBucket: "chat-app-f37a7.firebasestorage.app",
  messagingSenderId: "974710248540",
  appId: "1:974710248540:web:6f4b53bc31081c1df38299",
  measurementId: "G-F51JSVPHD6",
};
// const firebaseConfig = {
//   apiKey: API_KEY,
//   authDomain: AUTH_DOMAIN,
//   projectId: PROJECT_ID,
//   storageBucket: STORAGE_BUCKET,
//   messagingSenderId: MESSAGING_SENDER_ID,
//   appId: APP_ID,
//   measurementId: MEASUREMENT_ID,
// };

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
