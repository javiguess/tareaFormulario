import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// 1. Tu configuración de Firebase
  const firebaseConfig = {
    apiKey: "AIzaSyAmAWjjF2xLYonf1NaE1maYVFY9VvfhDQs",
    authDomain: "tarea-login-e822d.firebaseapp.com",
    projectId: "tarea-login-e822d",
    storageBucket: "tarea-login-e822d.firebasestorage.app",
    messagingSenderId: "595445065105",
    appId: "1:595445065105:web:12d21eacee296827a06630"
  };

// 2. Inicializa la aplicación de Firebase
const app = initializeApp(firebaseConfig);

// 3. Inicializa los servicios que vas a usar
export const auth = getAuth(app);
export const db = getFirestore(app);