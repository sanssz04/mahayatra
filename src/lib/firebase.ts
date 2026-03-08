import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Replace with your actual Firebase config from Firebase Console
const firebaseConfig = {
  apiKey: "AIzaSyCskBJx5pI2RgsfdYlPWp9VIkkQqpPcd3Y",
  authDomain: "mahayatra-59d71.firebaseapp.com",
  projectId: "mahayatra-59d71",
  storageBucket: "mahayatra-59d71.firebasestorage.app",
  messagingSenderId: "617506393629",
  appId: "1:617506393629:web:58b3b7a92a52cd113f00f4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
