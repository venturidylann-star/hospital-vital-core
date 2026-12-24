import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Inserisci qui le chiavi del tuo progetto Firebase Console
// (Impostazioni progetto -> Le tue app -> Web App)
export const firebaseConfig = {
  apiKey: "INSERISCI_LA_TUA_API_KEY",
  authDomain: "INSERISCI_IL_TUO_AUTH_DOMAIN",
  projectId: "INSERISCI_IL_TUO_PROJECT_ID",
  storageBucket: "INSERISCI_IL_TUO_STORAGE_BUCKET",
  messagingSenderId: "INSERISCI_IL_TUO_MESSAGING_SENDER_ID",
  appId: "INSERISCI_IL_TUO_APP_ID"
};

export const isFirebaseConfigured =
  firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("INSERISCI_");

let db = null;
if (isFirebaseConfigured) {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
}

export { db };
