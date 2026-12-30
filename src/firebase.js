import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDmMaFJmJZh1hDgRtQ97klFp3-NMytVsiI",
  authDomain: "hospital-vital-core.firebaseapp.com",
  projectId: "hospital-vital-core",
  storageBucket: "hospital-vital-core.firebasestorage.app",
  messagingSenderId: "329425287343",
  appId: "1:329425287343:web:5ec280c7c4074cc83dbc5a"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey &&
  firebaseConfig.projectId &&
  firebaseConfig.appId
);
