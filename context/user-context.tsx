"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth"
import { auth, db } from "@/lib/firebase"
import { doc, getDoc, setDoc, updateDoc, Timestamp } from "firebase/firestore"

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

  const signUpWithGoogle = async () => {
    try {
      const { GoogleAuthProvider, signInWithPopup } = await import("firebase/auth")
      const provider = new GoogleAuthProvider()
      await signInWithPopup(auth, provider)
    } catch (error) {
      console.error("Google Sign-In Error:", error)
      throw error
    }
  }

  const logout = async () => {
    await auth.signOut()
    setUser(null)
    setProfile(null)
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
