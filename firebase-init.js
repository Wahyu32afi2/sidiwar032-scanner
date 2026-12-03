
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

// Ganti objek ini dengan konfigurasi Firebase milik SIDIWAR 032
const firebaseConfig = {
  apiKey: "AIzaSyAigImwP97fSPwc796kEXz-RGjjj9L311o",
  authDomain: "sidiwar032.firebaseapp.com",
  projectId: "sidiwar032",
  storageBucket: "sidiwar032.firebasestorage.app",
  messagingSenderId: "120358528332",
  appId: "1:120358528332:web:0fcdae7c8e89679c919be9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);

console.log("FIREBASE SIDIWAR 032 BERHASIL TERHUBUNG");
