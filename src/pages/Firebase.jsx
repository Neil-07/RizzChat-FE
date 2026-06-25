// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC7WYe5xsOa5GOVcL2A5p1fWxJbo7qFumw",
  authDomain: "auth-786-d7962.firebaseapp.com",
  projectId: "auth-786-d7962",
  storageBucket: "auth-786-d7962.firebasestorage.app",
  messagingSenderId: "996647910271",
  appId: "1:996647910271:web:0cd26dc167c3262a65784a",
  measurementId: "G-GL00V7RQSW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;