import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDsxXPywpLkm3kcnokWTvY4W244pYYFgCI",
  authDomain: "hoop-charlotte.firebaseapp.com",
  projectId: "hoop-charlotte",
  storageBucket: "hoop-charlotte.firebasestorage.app",
  messagingSenderId: "352903504409",
  appId: "1:352903504409:web:7c2579a2dd1e4f05f14088"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);