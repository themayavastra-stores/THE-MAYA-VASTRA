// This is a placeholder for your Firebase configuration.
// For the app to work, you need to set up a Firebase project and fill in your credentials.
// 1. Go to the Firebase console (https://console.firebase.google.com/).
// 2. Create a new project.
// 3. Go to Project Settings > General and find your project's web app config.
// 4. Create a .env.local file in the root of your project.
// 5. Add your Firebase config to .env.local as shown in .env.local.example.
// 6. Uncomment the code below.

// import { initializeApp, getApps } from "firebase/app";
// import { getAuth, GoogleAuthProvider } from "firebase/auth";
// import { getFirestore } from "firebase/firestore";
// import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// let app;
// if (!getApps().length) {
//   app = initializeApp(firebaseConfig);
// }

// export const auth = app ? getAuth(app) : {};
// export const db = app ? getFirestore(app) : {};
// export const storage = app ? getStorage(app) : {};
// export const googleProvider = app ? new GoogleAuthProvider() : {};

// Mock setup until firebase is configured
export const auth = {};
export const db = {};
export const storage = {};
export const googleProvider = {};
