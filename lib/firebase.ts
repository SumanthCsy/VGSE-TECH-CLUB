// Import the functions you need from the SDKs you need
import { initializeApp } from "@firebase/app";
import { getFirestore } from "@firebase/firestore";
import { getStorage } from "@firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCjN3qcWaf1wuM4L2VLF63CZWDkPUja4lU",
  authDomain: "vgse-techclub.firebaseapp.com",
  projectId: "vgse-techclub",
  storageBucket: "vgse-techclub.firebasestorage.app",
  messagingSenderId: "196887407770",
  appId: "1:196887407770:web:81b0ae67c7421d97bc4323",
  measurementId: "G-YWHKNK140W"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore and Storage
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;