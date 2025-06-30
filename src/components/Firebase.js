// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCCZxn7DulMO0ovIk5gKjh-PnI_rmpjXTQ",
  authDomain: "smart-car-parking-system-b790f.firebaseapp.com",
  projectId: "smart-car-parking-system-b790f",
  storageBucket: "smart-car-parking-system-b790f.firebasestorage.app",
  messagingSenderId: "97245301689",
  appId: "1:97245301689:web:ed1c5a11c6e854749ac468",
  measurementId: "G-BN2V162J2F"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);