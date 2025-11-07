"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { createUserWithEmailAndPassword, signOut, onAuthStateChanged, type User as FirebaseUser } from "firebase/auth"
import { doc, getDoc, setDoc, updateDoc, Timestamp } from "firebase/firestore"
import { auth, db } from "@/lib/firebase"
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth"

export interface UserProfile {
  uid: string
  email: string
  displayName: string
  photoURL?: string
  phone?: string
  isPremium: boolean
  scansThisMonth: number
  lastScanReset: Timestamp
  createdAt: Timestamp
  totalScans: number
}

interface UserContextType {
  user: FirebaseUser | null
  profile: UserProfile | null
  loading: boolean
  scansRemaining: number
  signUpWithEmail: (email: string, password: string, displayName: string) => Promise<void>
  signUpWithGoogle: () => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: Partial<UserProfile>) => Promise<void>
  incrementScanCount: () => Promise<void>
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<FirebaseUser | null>(null)
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser)
        // Fetch or create user profile
        const profileRef = doc(db, "users", firebaseUser.uid)
        const profileSnap = await getDoc(profileRef)

        if (profileSnap.exists()) {
          const existingProfile = profileSnap.data() as UserProfile
          // Check if monthly reset is needed
          const lastReset = existingProfile.lastScanReset.toDate()
          const now = new Date()
          if (lastReset.getMonth() !== now.getMonth() || lastReset.getFullYear() !== now.getFullYear()) {
            // Reset scan count for new month
            await updateDoc(profileRef, {
              scansThisMonth: 0,
              lastScanReset: Timestamp.now(),
            })
            setProfile({
              ...existingProfile,
              scansThisMonth: 0,
              lastScanReset: Timestamp.now(),
            })
          } else {
            setProfile(existingProfile)
          }
        } else {
          // Create new user profile
          const newProfile: UserProfile = {
            uid: firebaseUser.uid,
            email: firebaseUser.email || "",
            displayName: firebaseUser.displayName || "User",
            photoURL: firebaseUser.photoURL || undefined,
            isPremium: false,
            scansThisMonth: 0,
            lastScanReset: Timestamp.now(),
            createdAt: Timestamp.now(),
            totalScans: 0,
          }
          await setDoc(profileRef, newProfile)
          setProfile(newProfile)
        }
      } else {
        setUser(null)
        setProfile(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const signUpWithEmail = async (email: string, password: string, displayName: string) => {
    try {
      if (!auth) {
        throw new Error(
          "Firebase is not configured. Please add NEXT_PUBLIC_FIREBASE_* environment variables to Vercel.",
        )
      }

      console.log("[v0] Attempting Email Sign-Up...")
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      console.log("[v0] Email Sign-Up successful")
      const newUserProfile: UserProfile = {
        uid: userCredential.user.uid,
        email: email,
        displayName: displayName,
        photoURL: undefined,
        isPremium: false,
        scansThisMonth: 0,
        lastScanReset: Timestamp.now(),
        createdAt: Timestamp.now(),
        totalScans: 0,
      }
      await setDoc(doc(db, "users", userCredential.user.uid), newUserProfile)
      setProfile(newUserProfile)
    } catch (error: any) {
      console.error("[v0] Email Sign-Up Error:", error?.code, error?.message)
      if (error?.code === "auth/email-already-in-use") {
        throw new Error("Email already registered. Please log in instead.")
      } else if (error?.code === "auth/weak-password") {
        throw new Error("Password is too weak. Use at least 6 characters.")
      } else if (error?.code === "auth/invalid-email") {
        throw new Error("Invalid email address.")
      }
      throw new Error(error?.message || "Sign-up failed. Please try again.")
    }
  }

  const signUpWithGoogle = async () => {
    try {
      if (!auth) {
        throw new Error(
          "Firebase is not configured. Please add NEXT_PUBLIC_FIREBASE_* environment variables to Vercel.",
        )
      }

      console.log("[v0] Attempting Google Sign-In...")
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
      console.log("[v0] Google Sign-In successful")
    } catch (error: any) {
      console.error("[v0] Google Sign-In Error:", error?.code, error?.message)

      if (error?.code === "auth/configuration-not-found") {
        throw new Error(
          "Google Sign-In is not enabled in Firebase Console. Setup Instructions:\n\n" +
            "1. Go to https://console.firebase.google.com/\n" +
            "2. Select your project\n" +
            "3. Click 'Authentication' in the left menu\n" +
            "4. Go to 'Sign-in method' tab\n" +
            "5. Click 'Google' and enable it\n" +
            "6. Add your Support Email and select a Project Support Email\n" +
            "7. Click 'Save'\n" +
            "8. Return here and try again",
        )
      } else if (error?.code === "auth/invalid-api-key") {
        throw new Error("Firebase API key is invalid. Please check your environment variables in Vercel.")
      } else if (error?.code === "auth/popup-blocked") {
        throw new Error("Pop-up was blocked. Please allow pop-ups and try again.")
      } else if (error?.code === "auth/popup-closed-by-user") {
        throw new Error("Sign-in was cancelled.")
      }

      throw new Error(error?.message || "Sign-in failed. Please try again.")
    }
  }

  const logout = async () => {
    try {
      await signOut(auth)
      setUser(null)
      setProfile(null)
    } catch (error) {
      console.error("[v0] Logout error:", error)
    }
  }

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (!user) throw new Error("No user logged in")
    const profileRef = doc(db, "users", user.uid)
    await updateDoc(profileRef, data)
    setProfile((prev) => (prev ? { ...prev, ...data } : null))
  }

  const incrementScanCount = async () => {
    if (!profile) return
    const newCount = profile.scansThisMonth + 1
    await updateProfile({
      scansThisMonth: newCount,
      totalScans: profile.totalScans + 1,
    })
  }

  const scansRemaining = profile
    ? profile.isPremium
      ? Number.POSITIVE_INFINITY
      : Math.max(0, 20 - profile.scansThisMonth)
    : 20

  return (
    <UserContext.Provider
      value={{
        user,
        profile,
        loading,
        scansRemaining,
        signUpWithEmail,
        signUpWithGoogle,
        logout,
        updateProfile,
        incrementScanCount,
      }}
    >
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("useUser must be used within UserProvider")
  }
  return context
}
