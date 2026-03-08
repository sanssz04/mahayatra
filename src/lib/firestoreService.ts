// src/lib/firestoreService.ts
// Drop-in service for all Firestore operations
// Import these functions in your components instead of calling Firestore directly

import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  arrayUnion,
  arrayRemove,
  setDoc,
  serverTimestamp,
  Timestamp,
  type QueryConstraint,
} from "firebase/firestore";
import { db } from "./firebase";

// ─── Types ────────────────────────────────────────────────────

export interface Hotel {
  id: string;
  name: string;
  pricePerNight: number;
  rating: number;
  description: string;
  distanceFromDest: string;
  image: string;
  amenities: string[];
}

export interface DayPlan {
  day: number;
  title: string;
  activities: string[];
  meals: { breakfast?: string; lunch?: string; dinner?: string };
  tips?: string;
}

export interface BudgetPlan {
  days: number;
  transport: number;
  hotel: number;
  food: number;
  entryFees: number;
  misc: number;
  total: number;
  underBudget: boolean;
  budgetNote: string;
  itinerary: DayPlan[];
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  city: string;
  category: string;
  type: string;
  rating: number;
  image: string;
  description: string;
  fullDescription: string;
  bestTimeToVisit: string;
  attractions: string[];
  food: string[];
  travelTips: string[];
  hotels: Hotel[];
  budgetPlans: BudgetPlan[];
  createdAt?: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  savedDestinations: string[];
  createdAt: string;
}

export interface SavedItinerary {
  id?: string;
  destinationId: string;
  destinationName: string;
  days: number;
  budget: number;
  startDate: string;
  endDate: string;
  customPlaces: string[];
  hotelId: string;
  hotelName?: string;
  notes?: string;
  createdAt: string;
}

// ─── Destination Services ────────────────────────────────────

/**
 * Fetch ALL destinations from Firestore
 * Falls back to local data if Firestore fails
 */
export async function getAllDestinations(): Promise<Destination[]> {
  try {
    const snap = await getDocs(
      query(collection(db, "destinations"), orderBy("rating", "desc"))
    );
    if (snap.empty) {
      console.warn("No destinations in Firestore — using local data");
      return [];
    }
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Destination));
  } catch (err) {
    console.error("Firestore getAllDestinations error:", err);
    return [];
  }
}

/**
 * Fetch a single destination by ID
 */
export async function getDestinationById(id: string): Promise<Destination | null> {
  try {
    const snap = await getDoc(doc(db, "destinations", id));
    if (!snap.exists()) return null;
    return { id: snap.id, ...snap.data() } as Destination;
  } catch (err) {
    console.error("Firestore getDestinationById error:", err);
    return null;
  }
}

/**
 * Search destinations by name, city, or type
 * Firestore doesn't support full-text search, so we fetch all and filter client-side.
 * For production, use Algolia or Typesense.
 */
export async function searchDestinations(query: string): Promise<Destination[]> {
  const all = await getAllDestinations();
  const q = query.toLowerCase().trim();
  if (!q) return all;
  return all.filter(
    (d) =>
      d.name.toLowerCase().includes(q) ||
      d.city.toLowerCase().includes(q) ||
      d.location.toLowerCase().includes(q) ||
      d.type.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q)
  );
}

/**
 * Filter destinations by type/category
 */
export async function getDestinationsByType(type: string): Promise<Destination[]> {
  try {
    const q = query(
      collection(db, "destinations"),
      where("type", "==", type),
      orderBy("rating", "desc")
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as Destination));
  } catch (err) {
    console.error("Firestore getDestinationsByType error:", err);
    return [];
  }
}

/**
 * Real-time listener for destinations (use in components with useEffect)
 * Returns unsubscribe function
 */
export function subscribeToDestinations(
  callback: (destinations: Destination[]) => void
): () => void {
  const q = query(
    collection(db, "destinations"),
    orderBy("rating", "desc")
  );
  return onSnapshot(q, (snap) => {
    const dests = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Destination));
    callback(dests);
  });
}

// ─── User Profile Services ───────────────────────────────────

/**
 * Create or update user profile in Firestore
 */
export async function createUserProfile(
  uid: string,
  email: string,
  displayName: string
): Promise<void> {
  await setDoc(
    doc(db, "users", uid),
    {
      uid,
      email,
      displayName,
      savedDestinations: [],
      createdAt: new Date().toISOString(),
    },
    { merge: true }
  );
}

/**
 * Get user profile from Firestore
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  try {
    const snap = await getDoc(doc(db, "users", uid));
    if (!snap.exists()) return null;
    return snap.data() as UserProfile;
  } catch (err) {
    console.error("Firestore getUserProfile error:", err);
    return null;
  }
}

/**
 * Add destination to user's saved list
 */
export async function saveDestinationForUser(
  uid: string,
  destinationId: string
): Promise<void> {
  await updateDoc(doc(db, "users", uid), {
    savedDestinations: arrayUnion(destinationId),
  });
}

/**
 * Remove destination from user's saved list
 */
export async function unsaveDestinationForUser(
  uid: string,
  destinationId: string
): Promise<void> {
  await updateDoc(doc(db, "users", uid), {
    savedDestinations: arrayRemove(destinationId),
  });
}

/**
 * Get all saved destinations for a user (full objects)
 */
export async function getSavedDestinations(uid: string): Promise<Destination[]> {
  const profile = await getUserProfile(uid);
  if (!profile || !profile.savedDestinations?.length) return [];

  const results = await Promise.all(
    profile.savedDestinations.map((id) => getDestinationById(id))
  );
  return results.filter(Boolean) as Destination[];
}

// ─── Itinerary Services ──────────────────────────────────────

/**
 * Save a custom itinerary for a user
 */
export async function saveUserItinerary(
  uid: string,
  itinerary: Omit<SavedItinerary, "id" | "createdAt">
): Promise<string> {
  const ref = await addDoc(collection(db, "users", uid, "itineraries"), {
    ...itinerary,
    createdAt: new Date().toISOString(),
  });
  return ref.id;
}

/**
 * Get all itineraries for a user
 */
export async function getUserItineraries(uid: string): Promise<SavedItinerary[]> {
  try {
    const snap = await getDocs(
      query(
        collection(db, "users", uid, "itineraries"),
        orderBy("createdAt", "desc")
      )
    );
    return snap.docs.map((d) => ({ id: d.id, ...d.data() } as SavedItinerary));
  } catch (err) {
    console.error("Firestore getUserItineraries error:", err);
    return [];
  }
}

/**
 * Delete a user itinerary
 */
export async function deleteUserItinerary(
  uid: string,
  itineraryId: string
): Promise<void> {
  await deleteDoc(doc(db, "users", uid, "itineraries", itineraryId));
}

/**
 * Update a user itinerary
 */
export async function updateUserItinerary(
  uid: string,
  itineraryId: string,
  updates: Partial<SavedItinerary>
): Promise<void> {
  await updateDoc(doc(db, "users", uid, "itineraries", itineraryId), {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

/**
 * Real-time listener for user itineraries
 */
export function subscribeToUserItineraries(
  uid: string,
  callback: (itineraries: SavedItinerary[]) => void
): () => void {
  return onSnapshot(
    query(
      collection(db, "users", uid, "itineraries"),
      orderBy("createdAt", "desc")
    ),
    (snap) => {
      const items = snap.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      })) as SavedItinerary[];
      callback(items);
    }
  );
}
