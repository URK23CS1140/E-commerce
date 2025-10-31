import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getFirestore } from '@firebase/firestore';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's object contain Firebase configuration
// placeholder values (your-api-key, etc.) replaced with the actual values from my Firebase project.
const firebaseConfig = {
  apiKey: "AIzaSyBXHpnvfuIGqiPOQTBKvuki8DUDjM0irVg",
  authDomain: "webtech-2fec0.firebaseapp.com",
  databaseURL: "https://fir-final-project-9a40c-default-rtdb.firebaseio.com",
  projectId: "webtech-2fec0",
  storageBucket: "webtech-2fec0.firebasestorage.app",
  messagingSenderId: "430397830837",
  appId: "1:430397830837:web:3cff2e21894c652489b0fc"
};

// The initialized app is exported for use in other parts of your application.
export const app = initializeApp(firebaseConfig);
console.log("🔥 Firebase App Initialized Successfully!");
// The initialized authentication service (auth) is exported for use in authentication-related operations.
export const auth = getAuth(app);


// The initialized Firestore service (db) is exported for use in database-related operations.
export const db = getFirestore(app);