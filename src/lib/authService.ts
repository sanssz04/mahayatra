// src/lib/authService.ts
// All Firebase Authentication operations

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  updateProfile,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { auth } from "./firebase";
import { createUserProfile } from "./firestoreService";

// ─── Auth Operations ─────────────────────────────────────────

/**
 * Register a new user with email, password, and display name.
 * Also creates their Firestore profile document.
 */
export async function registerUser(
  email: string,
  password: string,
  displayName: string
): Promise<User> {
  const { user } = await createUserWithEmailAndPassword(auth, email, password);

  // Set display name on Firebase Auth
  await updateProfile(user, { displayName });

  // Create Firestore profile
  await createUserProfile(user.uid, email, displayName);

  return user;
}

/**
 * Sign in existing user
 */
export async function loginUser(email: string, password: string): Promise<User> {
  const { user } = await signInWithEmailAndPassword(auth, email, password);
  return user;
}

/**
 * Sign out current user
 */
export async function logoutUser(): Promise<void> {
  await signOut(auth);
}

/**
 * Send password reset email
 */
export async function resetUserPassword(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email);
}

/**
 * Get currently signed-in user (synchronous)
 */
export function getCurrentUser(): User | null {
  return auth.currentUser;
}

/**
 * Listen to auth state changes
 * Returns unsubscribe function
 */
export function onAuthChange(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

// ─── Error Message Mapper ─────────────────────────────────────

/**
 * Convert Firebase auth error codes to user-friendly messages
 */
export function getAuthErrorMessage(code: string): string {
  const errorMessages: Record<string, string> = {
    "auth/user-not-found": "No account found with this email. Please sign up.",
    "auth/wrong-password": "Incorrect password. Please try again.",
    "auth/invalid-credential": "Invalid email or password. Please check and try again.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/email-already-in-use": "An account with this email already exists. Please sign in.",
    "auth/weak-password": "Password must be at least 6 characters long.",
    "auth/network-request-failed": "Network error. Please check your internet connection.",
    "auth/too-many-requests": "Too many failed attempts. Please wait a few minutes.",
    "auth/user-disabled": "This account has been disabled. Contact support.",
    "auth/popup-closed-by-user": "Sign-in cancelled. Please try again.",
    "auth/requires-recent-login": "Please sign in again to continue.",
  };
  return errorMessages[code] || "An unexpected error occurred. Please try again.";
}
