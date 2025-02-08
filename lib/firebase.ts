import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
    apiKey: "AIzaSyDS7ke5xpeQLFtoHzpP2dTWR4xKhDsuKs4",
    authDomain: "polycruz-6f428.firebaseapp.com",
    projectId: "polycruz-6f428",
    storageBucket: "polycruz-6f428.firebasestorage.app",
    messagingSenderId: "1050848479395",
    appId: "1:1050848479395:web:9aeb9122f6cf1827c25716",
    measurementId: "G-7Q2HLP7LQG"
  };

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);