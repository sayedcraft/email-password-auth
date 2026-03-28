// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// Danger...................
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDKxghbSD01aL5Mkkh6kshm3iZaiHCZ5Rs",
  authDomain: "email-password-auth-80389.firebaseapp.com",
  projectId: "email-password-auth-80389",
  storageBucket: "email-password-auth-80389.firebasestorage.app",
  messagingSenderId: "788700822623",
  appId: "1:788700822623:web:72fc11ed5e8d9e9b2f6fea"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);