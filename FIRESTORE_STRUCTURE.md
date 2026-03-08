# MahaYatra - Firestore Database Structure

## Collections

### `users/{userId}`
```json
{
  "email": "user@example.com",
  "displayName": "John Doe",
  "savedDestinations": ["ajanta-caves", "lonavala-khandala"],
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### `users/{userId}/itineraries/{itineraryId}`
```json
{
  "destinationId": "lonavala-khandala",
  "destinationName": "Lonavala & Khandala",
  "days": 3,
  "budget": 4500,
  "startDate": "2024-03-15",
  "endDate": "2024-03-17",
  "customPlaces": ["Bhushi Dam", "Tiger's Leap", "Karla Caves"],
  "hotelId": "h8",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

### `destinations/{destinationId}` (optional - data is in local file)
```json
{
  "name": "Ajanta Caves",
  "location": "Aurangabad District",
  "city": "Aurangabad",
  "category": "Heritage",
  "type": "Heritage",
  "rating": 4.9,
  "image": "https://...",
  "description": "...",
  "fullDescription": "...",
  "bestTimeToVisit": "October to March",
  "attractions": ["..."],
  "localFood": ["..."],
  "travelTips": ["..."],
  "hotels": [...],
  "budgetPlans": [...]
}
```

## Authentication

Firebase Authentication is used with:
- Email/Password provider enabled
- Email verification (optional, can be added)
- Password reset emails

## Storage

Firebase Storage is configured for:
- Destination images: `/destinations/{destinationId}/main.jpg`
- Hotel images: `/hotels/{hotelId}/main.jpg`
- User profile pictures: `/users/{userId}/profile.jpg`

## Setup Steps

1. Create Firebase project at https://console.firebase.google.com
2. Enable Authentication > Sign-in method > Email/Password
3. Create Firestore Database in production mode
4. Apply the firestore.rules file
5. Enable Firebase Storage
6. Update firebaseConfig in src/lib/firebase.ts

## Firestore Indexes Required

None needed for basic queries. If adding complex filtering later:
- destinations: category ASC, rating DESC
- users/{uid}/itineraries: createdAt DESC
