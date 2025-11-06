import { initializeApp } from "firebase/app"
import { getAuth } from "firebase/auth"
import { getStorage } from "firebase/storage"
import { getFirestore } from "firebase/firestore"

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

if (typeof window !== "undefined") {
  const missingKeys = Object.entries(firebaseConfig)
    .filter(([, value]) => !value)
    .map(([key]) => key)

  if (missingKeys.length > 0) {
    console.warn("[v0] Firebase configuration incomplete. Missing environment variables:", missingKeys.join(", "))
    console.warn(
      "[v0] Setup Instructions:\n" +
        "1. Go to https://console.firebase.google.com/\n" +
        "2. Select your project (or create one)\n" +
        "3. Go to Project Settings (gear icon)\n" +
        "4. Copy all values from the Web SDK config\n" +
        "5. Add these to Vercel: Settings → Environment Variables\n" +
        "6. Prefix each with NEXT_PUBLIC_FIREBASE_\n" +
        "7. Redeploy your project",
    )
  }
}

let app: any
let auth: any
let storage: any
let db: any

try {
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)
  storage = getStorage(app)
  db = getFirestore(app)
} catch (error) {
  console.error("[v0] Firebase initialization failed:", error)
}

export { app, auth, storage, db }
