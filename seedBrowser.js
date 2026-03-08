// seedBrowser.js
// ==============================================================
// HOW TO USE (EASIEST METHOD):
// 1. Open your app in the browser (localhost:8080)
// 2. Open DevTools → Console
// 3. Paste this ENTIRE script and press Enter
// 4. Watch for "✅ Seeded!" message
// ==============================================================

(async () => {
  // Import from the already-loaded Firebase in your app
  const { initializeApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js");
  const { getFirestore, doc, writeBatch } = await import("https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js");

  const firebaseConfig = {
    apiKey: "AIzaSyCskBJx5pI2RgsfdYlPWp9VIkkQqpPcd3Y",
    authDomain: "mahayatra-59d71.firebaseapp.com",
    projectId: "mahayatra-59d71",
    storageBucket: "mahayatra-59d71.firebasestorage.app",
    messagingSenderId: "617506393629",
    appId: "1:617506393629:web:58b3b7a92a52cd113f00f4"
  };

  const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];
  const db = getFirestore(app);

  const destinations = [
    {
      id: "ajanta-caves",
      name: "Ajanta Caves",
      location: "Aurangabad District",
      city: "Aurangabad",
      category: "Heritage",
      type: "Heritage",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80",
      description: "UNESCO World Heritage Site with ancient Buddhist cave paintings dating back to 2nd century BCE",
      fullDescription: "The Ajanta Caves are 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE to about 480 CE. The caves include paintings and rock-cut sculptures described as masterpieces of Buddhist religious art. Declared a UNESCO World Heritage Site in 1983.",
      bestTimeToVisit: "October to March",
      attractions: ["Rock-cut cave paintings", "Bodhisattva Padmapani mural", "Cave 17 murals", "Waghur River viewpoint", "Cave 26 reclining Buddha"],
      food: ["Naan Qalia", "Aurangabadi Biryani", "Sheer Khurma", "Paya Soup", "Tahri"],
      travelTips: ["Visit early morning", "Hire a guide (₹300-500)", "Photography allowed", "Carry water", "Closed Mondays"],
      hotels: [
        { id: "h-ajanta-1", name: "MTDC Ajanta Tourist Complex", pricePerNight: 1200, rating: 4.2, description: "Government-run resort nearest to caves", distanceFromDest: "0.5 km", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80", amenities: ["Restaurant", "Parking", "Garden"] },
        { id: "h-ajanta-2", name: "Hotel Kailas", pricePerNight: 800, rating: 3.8, description: "Budget stay with clean rooms", distanceFromDest: "2 km", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80", amenities: ["Restaurant", "WiFi", "AC"] },
        { id: "h-ajanta-3", name: "Lemon Tree Hotel", pricePerNight: 2800, rating: 4.5, description: "Premium hotel with pool", distanceFromDest: "8 km", image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80", amenities: ["Pool", "Spa", "Restaurant", "WiFi"] }
      ],
      budgetPlans: [
        { days: 1, transport: 300, hotel: 0, food: 400, entryFees: 250, misc: 150, total: 1100, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Ajanta Caves Full Day", activities: ["Cave 1 - Bodhisattva paintings", "Caves 2-9", "Lunch at MTDC canteen", "Caves 10-17", "Cave 26 reclining Buddha", "Panorama viewpoint"], meals: { breakfast: "Home", lunch: "MTDC Canteen", dinner: "Local dhaba" } }] },
        { days: 2, transport: 500, hotel: 800, food: 700, entryFees: 250, misc: 250, total: 2500, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Ajanta Caves", activities: ["Travel to Aurangabad", "Check in Hotel Kailas", "Visit Caves 1-15", "Aurangabad market"], meals: { breakfast: "Home", lunch: "MTDC Canteen", dinner: "Local restaurant" } }, { day: 2, title: "Remaining Caves & Return", activities: ["Caves 16-30", "Panoramic viewpoint", "Grishneshwar temple", "Return journey"], meals: { breakfast: "Hotel", lunch: "Road dhaba", dinner: "Home" } }] },
        { days: 3, transport: 700, hotel: 1600, food: 1200, entryFees: 500, misc: 400, total: 4400, underBudget: true, budgetNote: "3 Days Trip Under ₹4500", itinerary: [{ day: 1, title: "Journey & Ajanta", activities: ["Travel to Aurangabad", "Check in Hotel Kailas", "All 30 Ajanta caves", "Evening bazaar"], meals: { breakfast: "Home", lunch: "MTDC Canteen", dinner: "Hotel" } }, { day: 2, title: "Ellora Caves", activities: ["Drive to Ellora", "Buddhist caves 1-12", "Kailash Temple (Hindu)", "Jain caves 30-34"], meals: { breakfast: "Hotel", lunch: "Ellora canteen", dinner: "Local restaurant" } }, { day: 3, title: "Daulatabad Fort & Return", activities: ["Daulatabad Fort", "Bibi Ka Maqbara", "Panchakki water mill", "Return home"], meals: { breakfast: "Hotel", lunch: "Roadside dhaba", dinner: "Home" } }] }
      ]
    },
    {
      id: "gateway-of-india",
      name: "Gateway of India",
      location: "Mumbai",
      city: "Mumbai",
      category: "Iconic",
      type: "Iconic",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&q=80",
      description: "Iconic 26-metre basalt arch overlooking the Arabian Sea, built in 1924",
      fullDescription: "The Gateway of India is an arch monument built in early 20th century Mumbai. Erected to commemorate King George V's visit in 1911, it stands 26 metres high on the seafront at Apollo Bunder in South Mumbai.",
      bestTimeToVisit: "November to February",
      attractions: ["Gateway Arch", "Elephanta Caves ferry", "Taj Mahal Palace Hotel", "Colaba Causeway", "Marine Drive", "Apollo Bunder waterfront"],
      food: ["Vada Pav", "Pav Bhaji", "Bhel Puri", "Bombay Sandwich", "Keema Pav", "Falooda"],
      travelTips: ["Visit at sunrise for best photos", "Book Elephanta ferry in advance", "Evenings very crowded", "Beware of touts", "Local train to save money"],
      hotels: [
        { id: "h-mumbai-1", name: "Taj Mahal Palace", pricePerNight: 15000, rating: 5.0, description: "Iconic luxury hotel directly facing the Gateway", distanceFromDest: "0.1 km", image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80", amenities: ["Pool", "Spa", "5 Restaurants", "WiFi"] },
        { id: "h-mumbai-2", name: "Hotel Sea Palace", pricePerNight: 2500, rating: 4.0, description: "Mid-range hotel with partial sea views", distanceFromDest: "0.8 km", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80", amenities: ["Restaurant", "WiFi", "AC"] },
        { id: "h-mumbai-3", name: "Hotel Diplomat", pricePerNight: 1500, rating: 3.7, description: "Best budget option in Colaba", distanceFromDest: "1.2 km", image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80", amenities: ["WiFi", "AC", "Breakfast"] }
      ],
      budgetPlans: [
        { days: 1, transport: 400, hotel: 0, food: 500, entryFees: 100, misc: 200, total: 1200, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Mumbai Icons Day Trip", activities: ["Gateway of India", "Taj Hotel exterior", "Colaba market", "Elephanta Caves", "Marine Drive"], meals: { breakfast: "Home", lunch: "Leopold Cafe", dinner: "Bade Miya" } }] },
        { days: 2, transport: 600, hotel: 1500, food: 1000, entryFees: 300, misc: 400, total: 3800, underBudget: true, budgetNote: "2 Days Trip Under ₹4000", itinerary: [{ day: 1, title: "South Mumbai", activities: ["Gateway", "Elephanta Caves", "Colaba market", "Marine Drive"], meals: { breakfast: "Hotel", lunch: "Britannia & Co.", dinner: "Bade Miya" } }, { day: 2, title: "Central Mumbai", activities: ["Crawford Market", "CST Station", "Dharavi tour", "Bandra"], meals: { breakfast: "Irani Cafe", lunch: "Trishna", dinner: "Home" } }] },
        { days: 3, transport: 800, hotel: 3000, food: 1500, entryFees: 500, misc: 500, total: 6300, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "South Mumbai", activities: ["Gateway", "Elephanta", "Colaba", "Marine Drive"], meals: { breakfast: "Hotel", lunch: "Cafe Mondegar", dinner: "Bade Miya" } }, { day: 2, title: "Central", activities: ["Museum", "Crawford", "Dharavi", "Juhu"], meals: { breakfast: "Irani Cafe", lunch: "Hotel", dinner: "Beach stalls" } }, { day: 3, title: "Bandra", activities: ["Bandstand", "Carter Road", "Sea Link", "Shopping"], meals: { breakfast: "Hotel", lunch: "SodaBottleOpenerWala", dinner: "Home" } }] }
      ]
    },
    {
      id: "lonavala-khandala",
      name: "Lonavala & Khandala",
      location: "Pune District",
      city: "Pune",
      category: "Hill Station",
      type: "Hill Station",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      description: "Twin hill stations in the Sahyadri range with valleys, waterfalls and ancient caves",
      fullDescription: "Lonavala and Khandala are twin hill stations between Pune and Mumbai in the Sahyadri range. Famous for lush valleys, ancient caves, waterfalls, and the famous local sweet chikki. A top weekend getaway for both Mumbai and Pune residents.",
      bestTimeToVisit: "June to September (Monsoon) & October to February",
      attractions: ["Bhushi Dam", "Tiger's Leap", "Rajmachi Fort", "Karla Caves", "Bhaja Caves", "Duke's Nose", "Lonavala Lake", "Kune Falls"],
      food: ["Chikki", "Fudge", "Corn on cob", "Vada Pav", "Hot corn soup", "Maggi at viewpoints"],
      travelTips: ["Carry rain gear in monsoon", "Book in advance for weekends", "Best chikki: Cooper's or Maganlal", "Bhushi Dam crowded on weekends", "75 km from Mumbai via Expressway"],
      hotels: [
        { id: "h-lonavala-1", name: "Della Resorts", pricePerNight: 6000, rating: 4.6, description: "Luxury resort with adventure activities", distanceFromDest: "3 km", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80", amenities: ["Pool", "Adventure sports", "Spa", "Restaurant"] },
        { id: "h-lonavala-2", name: "Hotel Chandralok", pricePerNight: 900, rating: 3.9, description: "Budget stay in the heart of Lonavala", distanceFromDest: "1 km", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&q=80", amenities: ["Restaurant", "Parking", "AC"] },
        { id: "h-lonavala-3", name: "Fariyas Resort", pricePerNight: 3500, rating: 4.3, description: "Mid-range resort with valley views", distanceFromDest: "2 km", image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400&q=80", amenities: ["Pool", "Restaurant", "WiFi", "Valley view"] }
      ],
      budgetPlans: [
        { days: 1, transport: 350, hotel: 0, food: 500, entryFees: 150, misc: 200, total: 1200, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Lonavala Day Trip", activities: ["Bhushi Dam", "Tiger's Leap", "Duke's Nose", "Chikki shopping", "Lonavala Lake"], meals: { breakfast: "Home", lunch: "Lucky Restaurant", dinner: "Home" } }] },
        { days: 2, transport: 500, hotel: 900, food: 800, entryFees: 250, misc: 300, total: 2750, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Lonavala", activities: ["Bhushi Dam", "Tiger's Leap", "Rajmachi viewpoint"], meals: { breakfast: "Home", lunch: "Lucky Dhaba", dinner: "Hotel" } }, { day: 2, title: "Khandala & Caves", activities: ["Karla Caves", "Bhaja Caves", "Kune Falls"], meals: { breakfast: "Hotel", lunch: "Roadside stall", dinner: "Home" } }] },
        { days: 3, transport: 600, hotel: 1800, food: 1200, entryFees: 400, misc: 400, total: 4400, underBudget: true, budgetNote: "3 Days Trip Under ₹4500", itinerary: [{ day: 1, title: "Lonavala Arrival", activities: ["Bhushi Dam", "Tiger's Leap", "Lonavala Lake", "Market walk"], meals: { breakfast: "Home", lunch: "Lucky Restaurant", dinner: "Hotel Chandralok" } }, { day: 2, title: "Trekking & Forts", activities: ["Duke's Nose trek", "Khandala viewpoint", "Rajmachi Fort trek", "Campfire"], meals: { breakfast: "Hotel", lunch: "Packed lunch on trek", dinner: "Hotel" } }, { day: 3, title: "Caves & Return", activities: ["Karla Caves", "Bhaja Caves", "Kune Falls", "Chikki shopping"], meals: { breakfast: "Hotel", lunch: "Roadside dhaba", dinner: "Home" } }] }
      ]
    },
    {
      id: "shirdi",
      name: "Shirdi",
      location: "Ahmednagar District",
      city: "Ahmednagar",
      category: "Spiritual",
      type: "Spiritual",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1609766857543-869a2cc06f02?w=800&q=80",
      description: "Sacred pilgrimage town of Sai Baba, one of India's most visited spiritual destinations",
      fullDescription: "Shirdi is home to the Sai Baba temple, one of the most visited pilgrimage sites in India. The town has holy sites including Dwarkamai Masjid, Chavadi, and Gurusthan associated with Sai Baba's life.",
      bestTimeToVisit: "October to February",
      attractions: ["Sai Baba Temple", "Dwarkamai Masjid", "Chavadi", "Gurusthan", "Khandoba Temple", "Shani Shingnapur (70km)"],
      food: ["Prasad sweet rice", "Puri Bhaji", "Maharashtra thali", "Modak", "Shrikhand Puri", "Ladoo"],
      travelTips: ["VIP darshan pass saves 4 hours", "Morning aarti at 5:30 AM is special", "Remove footwear at entrance", "Dress modestly", "Free cloak room available"],
      hotels: [
        { id: "h-shirdi-1", name: "Sai Heritage Village", pricePerNight: 2000, rating: 4.2, description: "Themed hotel near temple with shuttle", distanceFromDest: "0.5 km", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80", amenities: ["Restaurant", "WiFi", "Temple shuttle"] },
        { id: "h-shirdi-2", name: "MTDC Shirdi", pricePerNight: 1000, rating: 3.5, description: "Government budget stay near Sai temple", distanceFromDest: "0.3 km", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80", amenities: ["Restaurant", "Parking"] }
      ],
      budgetPlans: [
        { days: 1, transport: 400, hotel: 0, food: 300, entryFees: 0, misc: 200, total: 900, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Shirdi Darshan", activities: ["Morning bus from city", "Sai Baba temple darshan", "Dwarkamai", "Chavadi & Gurusthan", "Temple market", "Evening return"], meals: { breakfast: "Home", lunch: "Prasadalaya (₹50)", dinner: "Home" } }] },
        { days: 3, transport: 700, hotel: 2000, food: 900, entryFees: 100, misc: 300, total: 4000, underBudget: true, budgetNote: "3 Days Trip Under ₹4500", itinerary: [{ day: 1, title: "Arrival & Evening Aarti", activities: ["Afternoon check-in", "Evening Sai aarti 7 PM", "Dwarkamai visit", "Night market"], meals: { breakfast: "Home", lunch: "Hotel", dinner: "Prasadalaya" } }, { day: 2, title: "Full Darshan & Shani Shingnapur", activities: ["5:30 AM morning aarti", "All temple sites", "Shani Shingnapur (70 km)", "Evening aarti"], meals: { breakfast: "Hotel", lunch: "Shani Shingnapur dhaba", dinner: "Hotel" } }, { day: 3, title: "Nashik & Return", activities: ["Trimbakeshwar temple", "Panchavati Ghat", "Kalaram Temple", "Return"], meals: { breakfast: "Hotel", lunch: "Nashik restaurant", dinner: "Home" } }] }
      ]
    },
    {
      id: "mahabaleshwar",
      name: "Mahabaleshwar",
      location: "Satara District",
      city: "Satara",
      category: "Hill Station",
      type: "Hill Station",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      description: "Maharashtra's highest hill station at 1372m with strawberry farms and panoramic views",
      fullDescription: "Mahabaleshwar is Maharashtra's premier hill station at 1372 metres. Known for strawberry farms (December-May), multiple river sources, viewpoints like Arthur's Seat and Wilson Point. Famous for pleasant weather, fresh strawberry cream, and Venna Lake boating.",
      bestTimeToVisit: "October to June",
      attractions: ["Arthur's Seat", "Wilson Point", "Venna Lake boating", "Pratapgad Fort", "Elephant's Head Point", "Mapro Garden", "Strawberry farms", "Lingmala Falls"],
      food: ["Fresh strawberries & cream", "Corn bhel", "Mapro fruit products", "Hot Maggi", "Kulfi", "Chicken dishes"],
      travelTips: ["Strawberry picking: Dec-May", "Go viewpoints early morning (fog clears by 9)", "Auto tour: ₹400-600", "Carry woolens in summer evenings", "Book weeks in advance for peak season"],
      hotels: [
        { id: "h-maha-1", name: "Le Méridien Mahabaleshwar", pricePerNight: 8000, rating: 4.7, description: "Luxury resort with infinity pool and valley views", distanceFromDest: "2 km", image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&q=80", amenities: ["Infinity pool", "Spa", "Fine dining", "Valley view"] },
        { id: "h-maha-2", name: "Hotel Dreamland", pricePerNight: 1200, rating: 3.9, description: "Popular budget hotel near market", distanceFromDest: "0.5 km", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80", amenities: ["Restaurant", "WiFi", "Hot water"] }
      ],
      budgetPlans: [
        { days: 1, transport: 500, hotel: 0, food: 600, entryFees: 100, misc: 300, total: 1500, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Mahabaleshwar Day", activities: ["Wilson Point sunrise", "Arthur's Seat", "Venna Lake boating", "Mapro Garden", "Strawberry farm", "Kate's Point sunset"], meals: { breakfast: "Home", lunch: "Mapro Garden", dinner: "Home" } }] },
        { days: 3, transport: 700, hotel: 2400, food: 1500, entryFees: 300, misc: 500, total: 5400, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Viewpoints", activities: ["Check in", "Wilson Point", "Arthur's Seat", "Kate's Point sunset"], meals: { breakfast: "Home", lunch: "Mapro Garden", dinner: "Hotel" } }, { day: 2, title: "Fort & Panchgani", activities: ["Pratapgad Fort", "Panchgani", "Table Land", "Strawberry picking"], meals: { breakfast: "Hotel", lunch: "Panchgani restaurant", dinner: "Hotel" } }, { day: 3, title: "Falls & Return", activities: ["Lingmala Falls", "Venna Lake", "Market", "Return"], meals: { breakfast: "Hotel", lunch: "Local", dinner: "Home" } }] }
      ]
    },
    {
      id: "nashik",
      name: "Nashik",
      location: "Nashik",
      city: "Nashik",
      category: "Spiritual",
      type: "Spiritual",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1609766857543-869a2cc06f02?w=800&q=80",
      description: "Sacred Godavari river city — Kumbh Mela host and India's wine capital",
      fullDescription: "Nashik is one of four holy cities hosting the Kumbh Mela. On the banks of the Godavari, it has Trimbakeshwar Jyotirlinga, Panchavati (Ramayana site), Pandava Leni caves, and is also India's wine capital with 40+ wineries including Sula Vineyards.",
      bestTimeToVisit: "October to March",
      attractions: ["Trimbakeshwar Temple", "Panchavati Ghat", "Kalaram Temple", "Pandava Leni Caves", "Sula Vineyards", "Muktidham Temple", "Saptashringi Devi"],
      food: ["Misal Pav", "Sabudana Khichdi", "Vada Pav", "Modak", "Puran Poli", "Local wine"],
      travelTips: ["Trimbakeshwar: arrive 5 AM for short queue", "Book vineyard tours in advance", "Ghats best at dawn", "Try York Winery for ambience", "Kumbh Mela every 12 years"],
      hotels: [
        { id: "h-nashik-1", name: "Express Inn Nashik", pricePerNight: 2200, rating: 4.1, description: "Business hotel with pool and good restaurant", distanceFromDest: "2 km", image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80", amenities: ["Restaurant", "WiFi", "Pool", "AC"] },
        { id: "h-nashik-2", name: "Hotel Panchavati", pricePerNight: 900, rating: 3.7, description: "Budget hotel steps from the Ghat", distanceFromDest: "0.2 km", image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&q=80", amenities: ["Restaurant", "WiFi", "Hot water"] }
      ],
      budgetPlans: [
        { days: 3, transport: 700, hotel: 1800, food: 1100, entryFees: 300, misc: 400, total: 4300, underBudget: true, budgetNote: "3 Days Trip Under ₹4500", itinerary: [{ day: 1, title: "Sacred Nashik", activities: ["Trimbakeshwar temple", "Panchavati Ghat", "Kalaram Temple", "Evening aarti"], meals: { breakfast: "Home", lunch: "Sadhana restaurant", dinner: "Hotel" } }, { day: 2, title: "Vineyards & Caves", activities: ["Sula Vineyards tour", "Pandava Leni Caves", "Muktidham Temple", "Tapovan"], meals: { breakfast: "Hotel", lunch: "Sula winery", dinner: "Local restaurant" } }, { day: 3, title: "Saptashringi & Return", activities: ["Saptashringi Devi Temple", "Vani market", "Local wine shopping", "Return"], meals: { breakfast: "Hotel", lunch: "Temple prasad", dinner: "Home" } }] }
      ]
    },
    {
      id: "kolhapur",
      name: "Kolhapur",
      location: "Kolhapur",
      city: "Kolhapur",
      category: "Heritage",
      type: "Heritage",
      rating: 4.5,
      image: "https://images.unsplash.com/photo-1544085701-4d6e2d9a5c43?w=800&q=80",
      description: "Royal city with Mahalakshmi Shakti Peetha, famous for Kolhapuri cuisine and wrestling",
      fullDescription: "Kolhapur is a royal heritage city in southern Maharashtra. Home to the Mahalakshmi Temple (Shakti Peetha), Rajwada palace, New Palace Museum, and famous for Kolhapuri chappals, fiery cuisine, and traditional wrestling.",
      bestTimeToVisit: "October to March",
      attractions: ["Mahalakshmi Temple", "Rankala Lake", "New Palace Museum", "Panhala Fort", "Jotiba Temple", "Bhavani Mandap"],
      food: ["Kolhapuri Chicken Rassa", "Tambda Rassa", "Pandhra Rassa", "Bhakri", "Sol Kadhi", "Kolhapuri Misal"],
      travelTips: ["Temple: visit 6-8 AM", "Try thali at Padma Guest House", "Buy chappals from Mahadwar Road", "Panhala Fort 20 km away", "Rankala Lake sunset is beautiful"],
      hotels: [
        { id: "h-kolhapur-1", name: "Opal Hotel", pricePerNight: 1500, rating: 4.0, description: "Well-located hotel with good Kolhapuri restaurant", distanceFromDest: "1 km", image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80", amenities: ["Restaurant", "WiFi", "AC", "Parking"] },
        { id: "h-kolhapur-2", name: "Rukmini Residency", pricePerNight: 900, rating: 3.7, description: "Budget hotel near Mahalakshmi temple", distanceFromDest: "0.3 km", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80", amenities: ["Restaurant", "Hot water", "Parking"] }
      ],
      budgetPlans: [
        { days: 3, transport: 800, hotel: 1800, food: 1200, entryFees: 200, misc: 400, total: 4400, underBudget: true, budgetNote: "3 Days Trip Under ₹4500", itinerary: [{ day: 1, title: "City Tour", activities: ["Mahalakshmi Temple", "New Palace Museum", "Rankala Lake", "Market"], meals: { breakfast: "Home", lunch: "Kolhapuri thali", dinner: "Hotel" } }, { day: 2, title: "Panhala Fort", activities: ["Panhala Fort", "Jotiba Temple", "Wrestling akhada", "Chappal shopping"], meals: { breakfast: "Hotel", lunch: "Fort canteen", dinner: "Padma Guest House" } }, { day: 3, title: "Temples & Return", activities: ["Bhavani Mandap", "Town Hall", "Market shopping", "Return"], meals: { breakfast: "Hotel", lunch: "Local", dinner: "Home" } }] }
      ]
    },
    {
      id: "alibaug",
      name: "Alibaug",
      location: "Raigad District",
      city: "Raigad",
      category: "Beach",
      type: "Beach",
      rating: 4.4,
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80",
      description: "Maharashtra's favourite coastal getaway with beaches and sea forts near Mumbai",
      fullDescription: "Alibaug (or Alibag) is a coastal town in Raigad district called the 'Goa of Maharashtra.' 95 km from Mumbai via ferry, known for Alibag Beach, Kolaba Fort, and nearby beaches like Kashid, Murud, Kihim. Fresh seafood and coconut cuisine are highlights.",
      bestTimeToVisit: "October to February",
      attractions: ["Alibag Beach", "Kolaba Fort (sea fort)", "Kashid Beach", "Murud-Janjira Fort", "Kihim Beach", "Nagaon Beach", "Revdanda Fort"],
      food: ["Surmai fry", "Kolambi bhaat", "Coconut fish curry", "Sol Kadhi", "Bombil fry", "Crab masala"],
      travelTips: ["Ferry from Gateway of India (1.5 hrs)", "Kolaba Fort: access 2 hrs before low tide", "Kashid has cleanest water", "Carry sunscreen — very hot by 11 AM", "Book resorts months ahead for December"],
      hotels: [
        { id: "h-alibaug-1", name: "Radisson Blu Alibaug", pricePerNight: 4500, rating: 4.4, description: "Premium beach resort with private beach and water sports", distanceFromDest: "0.5 km", image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80", amenities: ["Private beach", "Pool", "Water sports", "Spa"] },
        { id: "h-alibaug-2", name: "Sai Vihar Beach Resort", pricePerNight: 1200, rating: 3.6, description: "Budget beach resort with great seafood restaurant", distanceFromDest: "0.2 km", image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80", amenities: ["Restaurant", "Beach access", "Parking"] }
      ],
      budgetPlans: [
        { days: 2, transport: 600, hotel: 1200, food: 800, entryFees: 200, misc: 400, total: 3200, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Beaches & Fort", activities: ["Ferry to Alibaug", "Alibag Beach", "Kolaba Fort", "Kashid Beach", "Seafood dinner"], meals: { breakfast: "Home", lunch: "Beach shack", dinner: "Seafood restaurant" } }, { day: 2, title: "More Beaches", activities: ["Kihim Beach", "Murud-Janjira view", "Nagaon Beach", "Return ferry"], meals: { breakfast: "Hotel", lunch: "Local restaurant", dinner: "Home" } }] },
        { days: 3, transport: 800, hotel: 2400, food: 1200, entryFees: 400, misc: 500, total: 5300, underBudget: false, budgetNote: "", itinerary: [{ day: 1, title: "Arrival", activities: ["Ferry", "Check in", "Alibag Beach", "Kolaba Fort", "Seafood"], meals: { breakfast: "Home", lunch: "Beach shack", dinner: "Resort" } }, { day: 2, title: "Murud & Kashid", activities: ["Murud-Janjira Fort", "Kashid Beach", "Kihim", "Snorkeling"], meals: { breakfast: "Hotel", lunch: "Murud restaurant", dinner: "Seafood feast" } }, { day: 3, title: "Return", activities: ["Revdanda Fort", "Nagaon", "Seafood market", "Ferry home"], meals: { breakfast: "Hotel", lunch: "Local", dinner: "Home" } }] }
      ]
    }
  ];

  try {
    const batch = writeBatch(db);
    for (const dest of destinations) {
      const { id, ...data } = dest;
      const ref = doc(db, "destinations", id);
      batch.set(ref, { ...data, createdAt: new Date().toISOString() });
    }
    await batch.commit();
    console.log(`✅ Seeded ${destinations.length} destinations successfully!`);
    console.log("Refresh your app to see Firestore data.");
  } catch (e) {
    console.error("❌ Error seeding:", e);
  }
})();
