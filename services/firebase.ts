// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyD6V9gjWgg6xfrQIMsjuhRV8D1oSbTOwiw",
  authDomain: "autenticatorapp-fe0a1.firebaseapp.com",
  projectId: "autenticatorapp-fe0a1",
  storageBucket: "autenticatorapp-fe0a1.firebasestorage.app",
  messagingSenderId: "49352669063",
  appId: "1:49352669063:web:0d9f4810b1dbdf55a18522"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Exporta a instância de autenticação
export const auth = getAuth(app);