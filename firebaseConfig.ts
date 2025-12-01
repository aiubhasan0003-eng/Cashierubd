import { initializeApp } from 'firebase/app';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getAuth, Auth } from 'firebase/auth';

// Configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID
};

let app;
let db: Firestore | null = null;
let auth: Auth | null = null;

try {
  // Validate configuration presence
  const missingKeys = [];
  if (!firebaseConfig.apiKey) missingKeys.push('FIREBASE_API_KEY');
  if (!firebaseConfig.projectId) missingKeys.push('FIREBASE_PROJECT_ID');

  if (missingKeys.length === 0) {
    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    console.log("Firebase initialized successfully.");
  } else {
    console.warn(`Firebase configuration incomplete. Missing: ${missingKeys.join(', ')}. App will run in Offline/Guest mode.`);
  }
} catch (error) {
  console.error("Failed to initialize Firebase:", error);
}

export { app, db, auth };