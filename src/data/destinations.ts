import { Destination } from '../types';

export const destinations: Destination[] = [
  {
    id: 'ajanta-caves',
    name: 'Ajanta Caves',
    location: 'Aurangabad District',
    city: 'Aurangabad',
    category: 'Heritage',
    type: 'Heritage',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80',
    description: 'UNESCO World Heritage Site with ancient Buddhist cave paintings',
    fullDescription: 'The Ajanta Caves are 30 rock-cut Buddhist cave monuments dating from the 2nd century BCE to about 480 CE. The caves include paintings and rock-cut sculptures described as masterpieces of Buddhist religious art, with figures of the Buddha and depictions of the Jataka tales. They were declared a UNESCO World Heritage Site in 1983.',
    bestTimeToVisit: 'October to March',
    attractions: ['Rock-cut cave paintings', 'Buddhist sculptures', 'Cave 1 Bodhisattva paintings', 'Cave 17 murals', 'Waghur River viewpoint', 'Panorama viewpoint'],
    localFood: ['Naan Qalia', 'Aurangabadi Biryani', 'Sheer Khurma', 'Paya soup', 'Tahri'],
    travelTips: ['Carry water and snacks', 'Wear comfortable shoes', 'Visit early morning to avoid crowds', 'Hire a guide for better understanding', 'Photography allowed in most caves'],
    hotels: [
      {
        id: 'h1',
        name: 'MTDC Ajanta Tourist Complex',
        pricePerNight: 1200,
        rating: 4.2,
        description: 'Government-run resort near cave complex, basic amenities',
        distanceFromDest: '0.5 km',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80',
        amenities: ['Restaurant', 'Parking', 'Garden']
      },
      {
        id: 'h2',
        name: 'Hotel Kailas',
        pricePerNight: 800,
        rating: 3.8,
        description: 'Budget-friendly stay with clean rooms and good food',
        distanceFromDest: '2 km',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80',
        amenities: ['Restaurant', 'WiFi', 'AC']
      },
      {
        id: 'h3',
        name: 'Lemon Tree Hotel',
        pricePerNight: 2800,
        rating: 4.5,
        description: 'Premium hotel with modern amenities and pool',
        distanceFromDest: '8 km',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80',
        amenities: ['Pool', 'Spa', 'Restaurant', 'WiFi', 'Gym']
      }
    ],
    budgetPlans: [
      {
        days: 1,
        transport: 300,
        hotel: 0,
        food: 400,
        entryFees: 250,
        misc: 150,
        total: 1100,
        itinerary: [
          {
            day: 1,
            title: 'Ajanta Caves Exploration',
            activities: ['Start at Cave 1 - Bodhisattva paintings', 'Explore Caves 2-9', 'Lunch break', 'Visit Caves 10-17', 'Panorama viewpoint sunset'],
            meals: { breakfast: 'Hotel/Home', lunch: 'MTDC Canteen', dinner: 'Local dhaba' }
          }
        ]
      },
      {
        days: 2,
        transport: 500,
        hotel: 800,
        food: 700,
        entryFees: 250,
        misc: 250,
        total: 2500,
        itinerary: [
          {
            day: 1,
            title: 'Journey & Caves Exploration',
            activities: ['Travel to Aurangabad', 'Check in hotel', 'Visit first 15 caves', 'Evening at Aurangabad market'],
            meals: { breakfast: 'Home', lunch: 'MTDC Canteen', dinner: 'Aurangabad restaurant' }
          },
          {
            day: 2,
            title: 'Remaining Caves & Return',
            activities: ['Early morning Caves 16-30', 'Panoramic viewpoint', 'Local market shopping', 'Return journey'],
            meals: { breakfast: 'Hotel', lunch: 'Road dhaba', dinner: 'Home' }
          }
        ]
      },
      {
        days: 3,
        transport: 700,
        hotel: 1600,
        food: 1200,
        entryFees: 500,
        misc: 400,
        total: 4400,
        underBudget: true,
        budgetNote: '3 Days Trip Under ₹4500',
        itinerary: [
          {
            day: 1,
            title: 'Journey & Ajanta Caves',
            activities: ['Morning travel to Aurangabad', 'Check in Hotel Kailas', 'Visit Ajanta Caves (all 30)', 'Evening local bazaar'],
            meals: { breakfast: 'Home', lunch: 'MTDC Canteen', dinner: 'Hotel restaurant' }
          },
          {
            day: 2,
            title: 'Ellora Caves',
            activities: ['Breakfast at hotel', 'Drive to Ellora Caves', 'Explore Hindu caves 13-29', 'Buddhist caves 1-12', 'Jain caves 30-34', 'Evening rest'],
            meals: { breakfast: 'Hotel', lunch: 'Ellora canteen', dinner: 'Local restaurant' }
          },
          {
            day: 3,
            title: 'Daulatabad Fort & Return',
            activities: ['Visit Daulatabad Fort', 'Bibi ka Maqbara', 'Local shopping', 'Return home'],
            meals: { breakfast: 'Hotel', lunch: 'Roadside dhaba', dinner: 'Home' }
          }
        ]
      }
    ]
  },
  {
    id: 'gateway-of-india',
    name: 'Gateway of India',
    location: 'Mumbai',
    city: 'Mumbai',
    category: 'Iconic',
    type: 'Iconic',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800&q=80',
    description: 'Iconic 26m basalt arch monument overlooking the Arabian Sea',
    fullDescription: 'The Gateway of India is an arch monument built in the early 20th century in the city of Mumbai. It was erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder in December 1911. The gateway is 26 metres high and built of basalt. It stands on the seafront at Apollo Bunder area at the tip of Apollo Bunder in South Mumbai.',
    bestTimeToVisit: 'November to February',
    attractions: ['Gateway Arch', 'Arabian Sea boat rides', 'Taj Mahal Palace Hotel', 'Colaba Causeway', 'Elephanta Caves ferry', 'Street food at Apollo Bunder'],
    localFood: ['Vada Pav', 'Pav Bhaji', 'Bhel Puri', 'Bombay Sandwich', 'Keema Pav', 'Falooda'],
    travelTips: ['Visit early morning for fewer crowds', 'Beware of touts', 'Book Elephanta ferry in advance', 'Evenings are very crowded', 'Great photo spot at sunrise'],
    hotels: [
      {
        id: 'h4',
        name: 'Taj Mahal Palace',
        pricePerNight: 15000,
        rating: 5.0,
        description: 'Iconic luxury hotel facing the Gateway, world-class service',
        distanceFromDest: '0.1 km',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80',
        amenities: ['Pool', 'Spa', 'Multiple restaurants', 'WiFi', 'Concierge']
      },
      {
        id: 'h5',
        name: 'Hotel Sea Palace',
        pricePerNight: 2500,
        rating: 4.0,
        description: 'Mid-range hotel with sea views, close to attractions',
        distanceFromDest: '0.8 km',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80',
        amenities: ['Restaurant', 'WiFi', 'AC', 'Room service']
      },
      {
        id: 'h6',
        name: 'Hotel Diplomat',
        pricePerNight: 1500,
        rating: 3.7,
        description: 'Budget-friendly in Colaba with good location',
        distanceFromDest: '1.2 km',
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80',
        amenities: ['WiFi', 'AC', 'Breakfast']
      }
    ],
    budgetPlans: [
      {
        days: 1,
        transport: 400,
        hotel: 0,
        food: 500,
        entryFees: 100,
        misc: 200,
        total: 1200,
        itinerary: [
          {
            day: 1,
            title: 'Mumbai Day Trip',
            activities: ['Gateway of India', 'Taj Hotel exterior', 'Colaba Causeway shopping', 'Elephanta Caves ferry (optional)', 'Marine Drive sunset'],
            meals: { breakfast: 'Home', lunch: 'Leopold Cafe', dinner: 'Bade Miya' }
          }
        ]
      },
      {
        days: 2,
        transport: 600,
        hotel: 1500,
        food: 1000,
        entryFees: 300,
        misc: 400,
        total: 3800,
        itinerary: [
          {
            day: 1,
            title: 'South Mumbai Exploration',
            activities: ['Gateway of India', 'Elephanta Caves', 'Colaba Causeway', 'Leopold Cafe', 'Marine Drive evening walk'],
            meals: { breakfast: 'Hotel', lunch: 'Khyber', dinner: 'Marine Plaza' }
          },
          {
            day: 2,
            title: 'North Mumbai & Departure',
            activities: ['Crawford Market', 'CST Station', 'Dharavi (guided tour)', 'Bandra-Worli Sea Link', 'Return home'],
            meals: { breakfast: 'Irani Cafe', lunch: 'Trishna', dinner: 'Home' }
          }
        ]
      },
      {
        days: 3,
        transport: 800,
        hotel: 3000,
        food: 1500,
        entryFees: 500,
        misc: 500,
        total: 6300,
        underBudget: false,
        itinerary: [
          {
            day: 1,
            title: 'South Mumbai',
            activities: ['Gateway of India', 'Taj Hotel', 'Elephanta Caves', 'Colaba market', 'Marine Drive'],
            meals: { breakfast: 'Hotel', lunch: 'Cafe Mondegar', dinner: 'Bade Miya' }
          },
          {
            day: 2,
            title: 'Central Mumbai',
            activities: ['Chhatrapati Shivaji Museum', 'Crawford Market', 'Dharavi tour', 'Juhu Beach', 'Bollywood tour'],
            meals: { breakfast: 'Irani Cafe', lunch: 'Hotel', dinner: 'Juhu Beach stalls' }
          },
          {
            day: 3,
            title: 'Bandra & Return',
            activities: ['Bandra Bandstand', 'Carter Road', 'Sea Link view', 'Linking Road shopping', 'Departure'],
            meals: { breakfast: 'Hotel', lunch: 'SodaBottleOpenerWala', dinner: 'Home' }
          }
        ]
      }
    ]
  },
  {
    id: 'lonavala-khandala',
    name: 'Lonavala & Khandala',
    location: 'Pune District',
    city: 'Pune',
    category: 'Hill Station',
    type: 'Hill Station',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    description: 'Twin hill stations with lush valleys and scenic waterfalls',
    fullDescription: 'Lonavala and Khandala are twin hill stations situated in the Sahyadri mountain range in Maharashtra. They are located between Pune and Mumbai and are known for their scenic beauty, lush green valleys, misty mountains, waterfalls, and ancient caves. Famous for chikki (a local sweet) and the serene Bhushi Dam.',
    bestTimeToVisit: 'June to September (Monsoon) and October to February',
    attractions: ['Bhushi Dam', 'Tiger\'s Leap', 'Rajmachi Fort', 'Karla Caves', 'Lohagad Fort', 'Della Adventure Park', 'Lonavala Lake', 'Kune Falls'],
    localFood: ['Chikki', 'Fudge', 'Corn on cob', 'Maggi at viewpoints', 'Vadapav', 'Hot corn soup'],
    travelTips: ['Carry rain gear in monsoon', 'Book hotels in advance during weekends', 'Avoid driving in heavy fog', 'Chikki is best bought from old shops', 'Bhushi Dam gets very crowded'],
    hotels: [
      {
        id: 'h7',
        name: 'Della Resorts',
        pricePerNight: 6000,
        rating: 4.6,
        description: 'Luxury resort with adventure activities included',
        distanceFromDest: '3 km',
        image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80',
        amenities: ['Pool', 'Adventure sports', 'Spa', 'Restaurant', 'WiFi']
      },
      {
        id: 'h8',
        name: 'Hotel Chandralok',
        pricePerNight: 900,
        rating: 3.9,
        description: 'Clean budget stay in the heart of Lonavala',
        distanceFromDest: '1 km',
        image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&q=80',
        amenities: ['Restaurant', 'Parking', 'AC']
      },
      {
        id: 'h9',
        name: 'Fariyas Resort',
        pricePerNight: 3500,
        rating: 4.3,
        description: 'Mid-range resort with valley views and good food',
        distanceFromDest: '2 km',
        image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=400&q=80',
        amenities: ['Pool', 'Restaurant', 'WiFi', 'Valley view']
      }
    ],
    budgetPlans: [
      {
        days: 1,
        transport: 350,
        hotel: 0,
        food: 500,
        entryFees: 150,
        misc: 200,
        total: 1200,
        itinerary: [
          {
            day: 1,
            title: 'Lonavala Day Trip',
            activities: ['Bhushi Dam', 'Tiger\'s Leap viewpoint', 'Chikki shopping', 'Lonavala Lake', 'Sunset at Duke\'s Nose'],
            meals: { breakfast: 'Home', lunch: 'Lucky Restaurant', dinner: 'Home' }
          }
        ]
      },
      {
        days: 2,
        transport: 500,
        hotel: 900,
        food: 800,
        entryFees: 250,
        misc: 300,
        total: 2750,
        itinerary: [
          {
            day: 1,
            title: 'Lonavala Highlights',
            activities: ['Bhushi Dam', 'Tiger\'s Leap', 'Rajmachi viewpoint', 'Chikki market'],
            meals: { breakfast: 'Home', lunch: 'Lucky Dhaba', dinner: 'Hotel' }
          },
          {
            day: 2,
            title: 'Khandala & Caves',
            activities: ['Karla Caves', 'Bhaja Caves', 'Kune Falls', 'Local market', 'Return'],
            meals: { breakfast: 'Hotel', lunch: 'Roadside stall', dinner: 'Home' }
          }
        ]
      },
      {
        days: 3,
        transport: 600,
        hotel: 1800,
        food: 1200,
        entryFees: 400,
        misc: 400,
        total: 4400,
        underBudget: true,
        budgetNote: '3 Days Trip Under ₹4500',
        itinerary: [
          {
            day: 1,
            title: 'Lonavala',
            activities: ['Bhushi Dam', 'Tiger\'s Leap', 'Lonavala Lake', 'Market walk'],
            meals: { breakfast: 'Home', lunch: 'Lucky Restaurant', dinner: 'Hotel Chandralok' }
          },
          {
            day: 2,
            title: 'Khandala & Forts',
            activities: ['Duke\'s Nose trek', 'Khandala viewpoint', 'Rajmachi Fort trek', 'Campfire evening'],
            meals: { breakfast: 'Hotel', lunch: 'Packed lunch on trek', dinner: 'Hotel' }
          },
          {
            day: 3,
            title: 'Caves & Return',
            activities: ['Karla Caves', 'Bhaja Caves', 'Kune Falls', 'Chikki shopping', 'Return'],
            meals: { breakfast: 'Hotel', lunch: 'Roadside', dinner: 'Home' }
          }
        ]
      }
    ]
  },
  {
    id: 'mahabaleshwar',
    name: 'Mahabaleshwar',
    location: 'Satara District',
    city: 'Satara',
    category: 'Hill Station',
    type: 'Hill Station',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80',
    description: 'Maharashtra\'s highest hill station with strawberry farms and valley views',
    fullDescription: 'Mahabaleshwar is a hill station in the Western Ghats of Maharashtra. At an altitude of 1372 metres, it is the highest point in the Sahyadri range. Known for its strawberry farms, multiple rivers, magnificent views, and pleasant climate year-round. The town has several viewpoints offering breathtaking views of the Deccan plateau.',
    bestTimeToVisit: 'October to June',
    attractions: ['Arthur\'s Seat', 'Elephant\'s Head Point', 'Wilson Point', 'Pratapgad Fort', 'Venna Lake', 'Strawberry farms', 'Mapro Garden', 'Kate\'s Point'],
    localFood: ['Fresh strawberries', 'Strawberry cream', 'Corn bhel', 'Mapro fruit products', 'Chicken dishes', 'Hot Maggi'],
    travelTips: ['Book hotels in advance for peak season', 'Strawberry picking season is Dec-May', 'Fog can reduce visibility at viewpoints', 'Hire local auto for viewpoints tour', 'Carry light woolens even in summer'],
    hotels: [
      {
        id: 'h10',
        name: 'Le Méridien Mahabaleshwar',
        pricePerNight: 8000,
        rating: 4.7,
        description: 'Luxury resort with infinity pool and valley views',
        distanceFromDest: '2 km',
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=400&q=80',
        amenities: ['Infinity pool', 'Spa', 'Restaurant', 'Valley view', 'WiFi']
      },
      {
        id: 'h11',
        name: 'MTDC Mahabaleshwar',
        pricePerNight: 1500,
        rating: 3.8,
        description: 'Government resort with decent facilities',
        distanceFromDest: '1 km',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80',
        amenities: ['Restaurant', 'Parking', 'Garden']
      }
    ],
    budgetPlans: [
      {
        days: 1,
        transport: 500,
        hotel: 0,
        food: 600,
        entryFees: 100,
        misc: 300,
        total: 1500,
        itinerary: [
          {
            day: 1,
            title: 'Mahabaleshwar Highlights',
            activities: ['Wilson Point sunrise', 'Arthur\'s Seat', 'Venna Lake boating', 'Mapro Garden', 'Strawberry farm visit'],
            meals: { breakfast: 'Home', lunch: 'Mapro Garden', dinner: 'Home' }
          }
        ]
      },
      {
        days: 3,
        transport: 700,
        hotel: 3000,
        food: 1500,
        entryFees: 300,
        misc: 500,
        total: 6000,
        underBudget: false,
        itinerary: [
          {
            day: 1,
            title: 'Arrival & Viewpoints',
            activities: ['Check in', 'Wilson Point', 'Arthur\'s Seat', 'Sunset at Kate\'s Point'],
            meals: { breakfast: 'Home', lunch: 'Mapro Garden', dinner: 'Hotel' }
          },
          {
            day: 2,
            title: 'Pratapgad & Panchgani',
            activities: ['Pratapgad Fort', 'Panchgani viewpoint', 'Table Land', 'Strawberry picking'],
            meals: { breakfast: 'Hotel', lunch: 'Panchgani restaurant', dinner: 'Hotel' }
          },
          {
            day: 3,
            title: 'Lingmala Falls & Return',
            activities: ['Lingmala Waterfall', 'Venna Lake', 'Local shopping', 'Return'],
            meals: { breakfast: 'Hotel', lunch: 'Local', dinner: 'Home' }
          }
        ]
      }
    ]
  },
  {
    id: 'shirdi',
    name: 'Shirdi',
    location: 'Ahmednagar District',
    city: 'Ahmednagar',
    category: 'Spiritual',
    type: 'Spiritual',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1609766857543-869a2cc06f02?w=800&q=80',
    description: 'Sacred pilgrimage town of Sai Baba attracting millions of devotees',
    fullDescription: 'Shirdi is a municipal council town in the Ahmednagar district of Maharashtra, India. It is a major pilgrimage site for the followers of Sai Baba of Shirdi. The Sai Baba Temple draws millions of pilgrims every year. Shirdi also has Dwarkamai Masjid, Chavadi, Gurusthan, and other holy sites associated with Sai Baba.',
    bestTimeToVisit: 'October to February',
    attractions: ['Sai Baba Temple', 'Dwarkamai', 'Chavadi', 'Gurusthan', 'Khandoba Temple', 'Wet n Joy Water Park', 'Sakuri Upasni Maharaj Ashram'],
    localFood: ['Prasad (sweet rice)', 'Puri Bhaji', 'Maharashtra thali', 'Ladoo', 'Modak', 'Shrikhand Puri'],
    travelTips: ['Queue for darshan can be 3-6 hours', 'Book VIP darshan online to save time', 'Remove footwear before entering temple', 'Dress modestly', 'Store luggage at cloak room'],
    hotels: [
      {
        id: 'h12',
        name: 'Sai Heritage Village',
        pricePerNight: 2000,
        rating: 4.2,
        description: 'Themed hotel near Sai Baba temple with great facilities',
        distanceFromDest: '0.5 km',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80',
        amenities: ['Restaurant', 'WiFi', 'Parking', 'Temple shuttle']
      },
      {
        id: 'h13',
        name: 'MTDC Shirdi',
        pricePerNight: 1000,
        rating: 3.5,
        description: 'Budget government accommodation near Sai temple',
        distanceFromDest: '0.3 km',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80',
        amenities: ['Restaurant', 'Parking']
      }
    ],
    budgetPlans: [
      {
        days: 1,
        transport: 400,
        hotel: 0,
        food: 300,
        entryFees: 0,
        misc: 200,
        total: 900,
        itinerary: [
          {
            day: 1,
            title: 'Shirdi Darshan',
            activities: ['Sai Baba Temple darshan', 'Dwarkamai visit', 'Chavadi', 'Gurusthan', 'Temple shopping'],
            meals: { breakfast: 'Home', lunch: 'Prasadalaya', dinner: 'Home' }
          }
        ]
      },
      {
        days: 2,
        transport: 600,
        hotel: 1000,
        food: 600,
        entryFees: 0,
        misc: 300,
        total: 2500,
        itinerary: [
          {
            day: 1,
            title: 'Arrival & Temple Darshan',
            activities: ['Check in', 'Evening aarti at Sai temple', 'Dwarkamai', 'Night market'],
            meals: { breakfast: 'Home', lunch: 'Hotel', dinner: 'Temple trust restaurant' }
          },
          {
            day: 2,
            title: 'Remaining Sites & Return',
            activities: ['Morning aarti', 'Chavadi', 'Gurusthan', 'Khandoba Temple', 'Return'],
            meals: { breakfast: 'Hotel', lunch: 'Local', dinner: 'Home' }
          }
        ]
      },
      {
        days: 3,
        transport: 700,
        hotel: 2000,
        food: 900,
        entryFees: 100,
        misc: 400,
        total: 4100,
        underBudget: true,
        budgetNote: '3 Days Trip Under ₹4500',
        itinerary: [
          {
            day: 1,
            title: 'Arrival & Evening Darshan',
            activities: ['Check in MTDC', 'Evening Sai Baba aarti', 'Dwarkamai', 'Night shopping'],
            meals: { breakfast: 'Home', lunch: 'Hotel', dinner: 'Prasadalaya' }
          },
          {
            day: 2,
            title: 'Full Temple Tour',
            activities: ['Morning aarti 5:30 AM', 'All temple sites', 'Shani Shingnapur (50 km)', 'Evening aarti'],
            meals: { breakfast: 'Hotel', lunch: 'Shani Shingnapur', dinner: 'Hotel' }
          },
          {
            day: 3,
            title: 'Nashik & Return',
            activities: ['Nashik Trimbakeshwar temple', 'Panchavati Ghat', 'Kalaram Temple', 'Return'],
            meals: { breakfast: 'Hotel', lunch: 'Nashik restaurant', dinner: 'Home' }
          }
        ]
      }
    ]
  },
  {
    id: 'kolhapur',
    name: 'Kolhapur',
    location: 'Kolhapur',
    city: 'Kolhapur',
    category: 'Heritage',
    type: 'Heritage',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1544085701-4d6e2d9a5c43?w=800&q=80',
    description: 'Royal city famous for Mahalakshmi temple and wrestling culture',
    fullDescription: 'Kolhapur is a city in the southern part of Maharashtra, known for its rich cultural heritage and historical importance. The city has the famous Mahalakshmi Temple (one of the 51 Shakti Peethas), the old Rajwada palace, and is renowned for Kolhapuri chappals, spicy cuisine, and the Kolhapuri wrestling tradition.',
    bestTimeToVisit: 'October to March',
    attractions: ['Mahalakshmi Temple', 'Rankala Lake', 'New Palace Museum', 'Bhavani Mandap', 'Town Hall', 'Jotiba Temple', 'Panhala Fort'],
    localFood: ['Kolhapuri Chicken', 'Tambda Rassa', 'Pandhra Rassa', 'Bhakri', 'Sol Kadhi', 'Kolhapuri Misal'],
    travelTips: ['Visit Mahalakshmi temple early morning', 'Try authentic Kolhapuri thali', 'Buy genuine Kolhapuri chappals', 'Panhala Fort is 20 km away', 'Rankala Lake is beautiful at sunset'],
    hotels: [
      {
        id: 'h14',
        name: 'Opal Hotel',
        pricePerNight: 1500,
        rating: 4.0,
        description: 'Comfortable hotel near city center with good food',
        distanceFromDest: '1 km',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80',
        amenities: ['Restaurant', 'WiFi', 'AC', 'Parking']
      }
    ],
    budgetPlans: [
      {
        days: 3,
        transport: 800,
        hotel: 1500,
        food: 1200,
        entryFees: 300,
        misc: 400,
        total: 4200,
        underBudget: true,
        budgetNote: '3 Days Trip Under ₹4500',
        itinerary: [
          {
            day: 1,
            title: 'Kolhapur City Tour',
            activities: ['Mahalakshmi Temple', 'New Palace Museum', 'Rankala Lake', 'Local market'],
            meals: { breakfast: 'Home', lunch: 'Kolhapuri thali', dinner: 'Hotel' }
          },
          {
            day: 2,
            title: 'Panhala Fort',
            activities: ['Panhala Fort', 'Shivaji Museum', 'Jotiba Temple', 'Local chappal shopping'],
            meals: { breakfast: 'Hotel', lunch: 'Fort cafeteria', dinner: 'Padma Guest House' }
          },
          {
            day: 3,
            title: 'Temples & Return',
            activities: ['Bhavani Mandap', 'Town Hall', 'Wrestling arena visit', 'Return'],
            meals: { breakfast: 'Hotel', lunch: 'Local', dinner: 'Home' }
          }
        ]
      }
    ]
  },
  {
    id: 'alibaug',
    name: 'Alibaug',
    location: 'Raigad District',
    city: 'Raigad',
    category: 'Beach',
    type: 'Beach',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    description: 'Serene coastal town with beaches and Kolaba Fort near Mumbai',
    fullDescription: 'Alibaug is a coastal town near Mumbai, known for its clean beaches, ancient forts, and coconut groves. It is often called the "Goa of Maharashtra" and is a popular weekend getaway from Mumbai. The Kolaba Fort stands in the middle of the sea and is accessible during low tide.',
    bestTimeToVisit: 'October to February',
    attractions: ['Alibaug Beach', 'Kolaba Fort', 'Kashid Beach', 'Murud-Janjira Fort', 'Kihim Beach', 'Chaul', 'Revdanda Fort'],
    localFood: ['Fresh seafood', 'Surmai fry', 'Kolambi bhaat', 'Coconut curry', 'Sol Kadhi', 'Bombil fry'],
    travelTips: ['Take ferry from Gateway of India for scenic route', 'Kolaba Fort accessible only at low tide', 'Carry sunscreen and water', 'Book accommodation in advance for weekends', 'Best beaches for swimming are Kihim and Nagaon'],
    hotels: [
      {
        id: 'h15',
        name: 'Novotel Imagica Khopoli',
        pricePerNight: 4500,
        rating: 4.4,
        description: 'Luxury beach resort with great amenities',
        distanceFromDest: '5 km',
        image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=400&q=80',
        amenities: ['Beach access', 'Pool', 'Spa', 'Restaurant', 'WiFi']
      },
      {
        id: 'h16',
        name: 'Sai Vihar Beach Resort',
        pricePerNight: 1200,
        rating: 3.6,
        description: 'Budget beach resort with basic amenities',
        distanceFromDest: '0.2 km',
        image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80',
        amenities: ['Restaurant', 'Beach access', 'Parking']
      }
    ],
    budgetPlans: [
      {
        days: 2,
        transport: 600,
        hotel: 1200,
        food: 800,
        entryFees: 200,
        misc: 400,
        total: 3200,
        itinerary: [
          {
            day: 1,
            title: 'Beaches & Fort',
            activities: ['Ferry from Mumbai to Alibaug', 'Alibaug Beach', 'Kolaba Fort', 'Kashid Beach drive', 'Sunset at beach'],
            meals: { breakfast: 'Home', lunch: 'Beach shack', dinner: 'Seafood restaurant' }
          },
          {
            day: 2,
            title: 'More Beaches & Return',
            activities: ['Kihim Beach', 'Murud-Janjira Fort', 'Nagaon Beach', 'Return ferry'],
            meals: { breakfast: 'Hotel', lunch: 'Local restaurant', dinner: 'Home' }
          }
        ]
      },
      {
        days: 3,
        transport: 800,
        hotel: 2400,
        food: 1200,
        entryFees: 400,
        misc: 500,
        total: 5300,
        underBudget: false,
        itinerary: [
          {
            day: 1,
            title: 'Arrival & Alibaug Beach',
            activities: ['Ferry ride', 'Check in', 'Alibaug Beach', 'Kolaba Fort', 'Evening seafood'],
            meals: { breakfast: 'Home', lunch: 'Beach shack', dinner: 'Resort' }
          },
          {
            day: 2,
            title: 'Murud & Kashid',
            activities: ['Murud-Janjira Fort', 'Kashid Beach', 'Kihim Beach', 'Snorkeling'],
            meals: { breakfast: 'Hotel', lunch: 'Murud restaurant', dinner: 'Seafood feast' }
          },
          {
            day: 3,
            title: 'Revdanda & Return',
            activities: ['Revdanda Fort', 'Nagaon Beach', 'Local market', 'Return ferry'],
            meals: { breakfast: 'Hotel', lunch: 'Local', dinner: 'Home' }
          }
        ]
      }
    ]
  },
  {
    id: 'nashik',
    name: 'Nashik',
    location: 'Nashik',
    city: 'Nashik',
    category: 'Spiritual',
    type: 'Spiritual',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1609766857543-869a2cc06f02?w=800&q=80',
    description: 'Sacred city on Godavari river, wine capital of India',
    fullDescription: 'Nashik is one of the four Hindu holy cities in India where the Kumbh Mela is held every 12 years. Located on the banks of the Godavari river, it is home to several important Hindu temples. Nashik is also known as the "Wine Capital of India" with numerous vineyards and wineries nearby.',
    bestTimeToVisit: 'October to March',
    attractions: ['Trimbakeshwar Temple', 'Panchavati Ghat', 'Kalaram Temple', 'Pandava Leni Caves', 'Sula Vineyards', 'Muktidham Temple', 'Saptashringi Devi Temple'],
    localFood: ['Misal Pav', 'Sabudana Khichdi', 'Vada Pav', 'Modak', 'Puran Poli', 'Wine (local)'],
    travelTips: ['Visit Trimbakeshwar early morning for shorter queues', 'Vineyard tours usually require prior booking', 'Kumbh Mela dates bring millions of pilgrims', 'River ghats are peaceful at dawn', 'Try local wine at Sula or York Wineries'],
    hotels: [
      {
        id: 'h17',
        name: 'Express Inn',
        pricePerNight: 2200,
        rating: 4.1,
        description: 'Business hotel in city center with all amenities',
        distanceFromDest: '2 km',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80',
        amenities: ['Restaurant', 'WiFi', 'AC', 'Pool']
      },
      {
        id: 'h18',
        name: 'Hotel Panchavati',
        pricePerNight: 900,
        rating: 3.7,
        description: 'Budget hotel near Panchavati Ghat',
        distanceFromDest: '0.5 km',
        image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=400&q=80',
        amenities: ['Restaurant', 'WiFi']
      }
    ],
    budgetPlans: [
      {
        days: 3,
        transport: 700,
        hotel: 1800,
        food: 1100,
        entryFees: 300,
        misc: 400,
        total: 4300,
        underBudget: true,
        budgetNote: '3 Days Trip Under ₹4500',
        itinerary: [
          {
            day: 1,
            title: 'Sacred Nashik',
            activities: ['Trimbakeshwar Temple', 'Panchavati Ghat', 'Kalaram Temple', 'Evening aarti'],
            meals: { breakfast: 'Home', lunch: 'Sadhana restaurant', dinner: 'Hotel' }
          },
          {
            day: 2,
            title: 'Vineyards & Caves',
            activities: ['Sula Vineyards tour', 'Pandava Leni Caves', 'Muktidham Temple', 'Tapovan'],
            meals: { breakfast: 'Hotel', lunch: 'Sula winery', dinner: 'Local restaurant' }
          },
          {
            day: 3,
            title: 'Saptashringi & Return',
            activities: ['Saptashringi Devi Temple', 'Vani market', 'Local shopping', 'Return'],
            meals: { breakfast: 'Hotel', lunch: 'Temple prasad', dinner: 'Home' }
          }
        ]
      }
    ]
  }
];

export const categories = ['All', 'Hill Station', 'Heritage', 'Beach', 'Spiritual', 'Wildlife', 'Iconic', 'Waterfall', 'Fort'];
