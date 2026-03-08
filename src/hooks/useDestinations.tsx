// src/hooks/useDestinations.tsx
// React hook to load destinations from Firestore
// Falls back to local data if Firestore is empty or fails

import { useState, useEffect, useMemo } from "react";
import {
  subscribeToDestinations,
  type Destination,
} from "../lib/firestoreService";

// ── Local fallback data (same as your existing data file) ─────
// This runs if Firestore is empty / not seeded yet
import { destinations as localDestinations } from "../data/destinations";

interface UseDestinationsReturn {
  destinations: Destination[];
  loading: boolean;
  error: string | null;
  source: "firestore" | "local";

  // Filtered helpers
  search: (query: string) => Destination[];
  filterByType: (type: string) => Destination[];
  getBudgetDestinations: () => Destination[];
}

export function useDestinations(): UseDestinationsReturn {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [source, setSource] = useState<"firestore" | "local">("local");

  useEffect(() => {
    // Subscribe to real-time Firestore updates
    const unsubscribe = subscribeToDestinations((firestoreDests) => {
      if (firestoreDests.length > 0) {
        setDestinations(firestoreDests);
        setSource("firestore");
      } else {
        // Fall back to local data
        setDestinations(localDestinations as Destination[]);
        setSource("local");
      }
      setLoading(false);
    });

    // Handle errors by falling back to local data
    const timer = setTimeout(() => {
      if (loading) {
        setDestinations(localDestinations as Destination[]);
        setSource("local");
        setLoading(false);
      }
    }, 5000);

    return () => {
      unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  // ── Helper functions ─────────────────────────────────────────

  function search(queryStr: string): Destination[] {
    const q = queryStr.toLowerCase().trim();
    if (!q) return destinations;
    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.type.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
    );
  }

  function filterByType(type: string): Destination[] {
    if (!type || type === "All") return destinations;
    return destinations.filter(
      (d) => d.type === type || d.category === type
    );
  }

  function getBudgetDestinations(): Destination[] {
    return destinations.filter((d) =>
      d.budgetPlans?.some((p) => p.underBudget)
    );
  }

  return {
    destinations,
    loading,
    error,
    source,
    search,
    filterByType,
    getBudgetDestinations,
  };
}


// ─── Single destination hook ──────────────────────────────────

import { useState as useStateAlias, useEffect as useEffectAlias } from "react";
import { getDestinationById } from "../lib/firestoreService";

export function useDestination(id: string) {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getDestinationById(id)
      .then((d) => {
        setDestination(d);
        setLoading(false);
      })
      .catch(() => {
        // Try local data as fallback
        const local = localDestinations.find((ld) => ld.id === id);
        setDestination((local as Destination) ?? null);
        setLoading(false);
      });
  }, [id]);

  return { destination, loading };
}
