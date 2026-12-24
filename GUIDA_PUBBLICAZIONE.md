# Guida alla Pubblicazione — Hospital Vital Core

Questa cartella contiene il sito completo **Hospital Vital Core** (Hub Principale + 9 Reparti indipendenti + Dashboard Staff + supporto Firebase Firestore).

## 1. Cosa trovi nel pacchetto
- `src/App.jsx` — Tutto il sito e le dashboard dei 9 reparti.
- `src/firebase.js` — Collegamento al database online **Firebase Firestore**.
- `package.json`, `vite.config.js`, `tailwind.config.js`, `index.html` — File pronti per il deploy.

## 2. Collegare il database online (opzionale ma consigliato)
Senza configurare Firebase il sito funziona già subito in modalità locale (`localStorage`).
Per avere la sincronizzazione online su tutti i dispositivi (senza dover ripubblicare il sito quando crei/modifichi account):
1. Vai su **Firebase Console** (https://console.firebase.google.com) e crea un progetto gratuito.
2. Attiva **Firestore Database** in modalità di test (o con regole sicure).
3. Nelle Impostazioni del progetto aggiungi un'app Web (`</>`) e copia le chiavi.
4. Apri `src/firebase.js` e sostituisci i valori `INSERISCI_...` con le tue chiavi reali.

## 3. Pubblicare online gratis (Vercel o Netlify)
1. Crea un account gratuito su **GitHub** (con l'aiuto di un genitore/adulto se necessario).
2. Crea un nuovo repository e carica tutti i file estratti da questo ZIP.
3. Vai su **Vercel** (https://vercel.com) o **Netlify** (https://www.netlify.com), accedi con GitHub e importa il repository.
4. Clicca **Deploy**: in circa 30 secondi otterrai il link pubblico gratuito da condividere su Discord, TikTok e Roblox!
