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
  accommodation?: string;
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
  underBudget?: boolean;
  budgetNote?: string;
  itinerary: DayPlan[];
}

export interface Destination {
  id: string;
  name: string;
  location: string;
  city: string;
  category: string;
  type: 'Hill Station' | 'Heritage' | 'Beach' | 'Spiritual' | 'Wildlife' | 'Iconic' | 'Waterfall' | 'Fort';
  rating: number;
  image: string;
  description: string;
  fullDescription: string;
  bestTimeToVisit: string;
  attractions: string[];
  localFood: string[];
  travelTips: string[];
  hotels: Hotel[];
  budgetPlans: BudgetPlan[];
  coordinates?: { lat: number; lng: number };
}

export interface User {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  savedDestinations?: string[];
  savedItineraries?: SavedItinerary[];
}

export interface SavedItinerary {
  id: string;
  destinationId: string;
  destinationName: string;
  days: number;
  budget: number;
  startDate: string;
  endDate: string;
  customPlaces?: string[];
  hotelId?: string;
  createdAt: string;
}
