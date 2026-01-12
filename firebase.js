import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyBGZPZSNJ8fUhYObTxVF7mD4i_AelKO_bw",
  authDomain: "hrms-1812a.firebaseapp.com",
  projectId: "hrms-1812a",
  storageBucket: "hrms-1812a.firebasestorage.app",
  messagingSenderId: "374322456988",
  appId: "1:374322456988:web:93a9917939a5069d3c4059",
  measurementId: "G-B6PZ9NCQW2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services for use in your components
export const auth = getAuth(app);
export const db = getFirestore(app);
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;