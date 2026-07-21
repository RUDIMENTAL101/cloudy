import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyACoHDJuntlnn-UBk--LWRylVPUTv4B3Xw",
  authDomain: "cloudy-9-9a0fe.firebaseapp.com",
  projectId: "cloudy-9-9a0fe",
  storageBucket: "cloudy-9-9a0fe.firebasestorage.app",
  messagingSenderId: "438833647528",
  appId: "1:438833647528:web:52fc32b2cfddb7c1dd979d",
  measurementId: "G-V3ZLRHFCYR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;