// Firebase SDK
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

// Firebase Ayarları
const firebaseConfig = {
  apiKey: "AIzaSyDtH2uyFtAdo4PkmP2WULy4NPae089r7m8",
  authDomain: "baba-tantuni-qr-menu-56561.firebaseapp.com",
  projectId: "baba-tantuni-qr-menu-56561",
  storageBucket: "baba-tantuni-qr-menu-56561.firebasestorage.app",
  messagingSenderId: "251937341343",
  appId: "1:251937341343:web:4d0d1d7751d1f7aa7247aa"
};

// Firebase'i Başlat
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };