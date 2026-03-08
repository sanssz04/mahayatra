# MahaYatra - Maharashtra Tourism Web App

A modern travel web application for discovering and planning trips to Maharashtra, India.

## Tech Stack

- **Frontend**: React + TypeScript + Tailwind CSS + Vite
- **Backend**: Firebase (Auth + Firestore + Storage)
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Fonts**: Playfair Display + DM Sans

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Firebase Setup

Your Firebase config is already set in `src/lib/firebase.ts`. Make sure:

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select your project: `mahayatra-59d71`
3. Enable **Authentication** → Sign-in method → **Email/Password** ✅
4. Create **Firestore Database** (start in test mode)
5. Enable **Firebase Storage**

### 3. Fix Auth Error

The `auth/invalid-credential` error means either:
- Email/Password sign-in is not enabled (enable it in Firebase Console)
- The user account doesn't exist (sign up first)
- Wrong email/password

### 4. Run Development Server

```bash
npm run dev
```

App runs at: http://localhost:8080

## Features

- 🔍 **Destination Search**: Filter by name, city, type
- 📍 **8+ Destinations**: Ajanta, Mumbai, Lonavala, Mahabaleshwar, Shirdi, Kolhapur, Alibaug, Nashik
- 📅 **Day-wise Itineraries**: 1, 2, 3-day plans for every destination
- 💰 **Budget Plans**: Transparent cost breakdowns; 3-day trips under ₹4500
- 🏨 **Hotel Suggestions**: With prices, ratings, amenities
- ✏️ **Custom Itinerary Builder**: Create and save your own plans
- 🔐 **Firebase Auth**: Sign up, sign in, forgot password
- ❤️ **Save Favorites**: Save destinations to your account
- 📱 **Responsive**: Works on mobile, tablet, desktop

## Pages

- `/` - Home page with hero, search, featured destinations
- `/destinations` - Full destination listing with search/filter
- `/plan-trip` - Ready itineraries + Custom itinerary builder
- `/about` - About MahaYatra
- `/auth` - Login / Sign up / Forgot password

## Build for Production

```bash
npm run build
```
