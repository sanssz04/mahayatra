import { useNavigate } from 'react-router-dom';
import { MapPin, Search, Wallet, Calendar, Star, Users, Map, Heart } from 'lucide-react';

export default function AboutPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Search className="w-6 h-6" />,
      title: 'Smart Destination Search',
      description: 'Instantly search and filter 200+ destinations across Maharashtra by name, city, or category. Find exactly what you are looking for in seconds.',
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: <Wallet className="w-6 h-6" />,
      title: 'Budget Trip Planning',
      description: 'We provide transparent breakdowns of transport, hotel, food, and entry fees. Find 3-day trips under ₹4500 for budget-conscious travelers.',
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Day-wise Itineraries',
      description: 'Pre-planned 1, 2, and 3-day itineraries for every destination with meal suggestions and activity schedules. Travel stress-free.',
      color: 'bg-orange-50 text-orange-600',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Hotel Suggestions',
      description: 'Curated hotel recommendations with prices, ratings, amenities, and distance from the destination. From budget to luxury.',
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Save Favorites',
      description: 'Create an account to save your favorite destinations and access your custom itineraries from anywhere, anytime.',
      color: 'bg-red-50 text-red-600',
    },
    {
      icon: <Map className="w-6 h-6" />,
      title: 'Custom Itinerary Builder',
      description: 'Build your own trip from scratch. Select destination, number of days, budget, places to visit, and preferred hotel.',
      color: 'bg-teal-50 text-teal-600',
    },
  ];

  const stats = [
    { icon: <MapPin />, value: '200+', label: 'Destinations' },
    { icon: <Star />, value: '4.8★', label: 'Avg Rating' },
    { icon: <Users />, value: '50K+', label: 'Travelers' },
    { icon: <Map />, value: '36', label: 'Districts' },
  ];

  const categories = [
    { emoji: '🏛️', name: 'Heritage Sites', desc: 'Ajanta, Ellora, Bibi Ka Maqbara' },
    { emoji: '🏔️', name: 'Hill Stations', desc: 'Mahabaleshwar, Lonavala, Matheran' },
    { emoji: '🏖️', name: 'Beaches', desc: 'Alibaug, Ganpatipule, Murud' },
    { emoji: '🛕', name: 'Spiritual', desc: 'Shirdi, Nashik, Kolhapur' },
    { emoji: '🦁', name: 'Wildlife', desc: 'Tadoba, Pench, Melghat' },
    { emoji: '🏰', name: 'Forts', desc: 'Raigad, Sinhagad, Daulatabad' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div className="relative bg-gray-900 py-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-orange-500 rounded-2xl flex items-center justify-center shadow-xl">
              <MapPin className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
          </div>
          <h1 className="font-display text-5xl md:text-6xl font-black text-white mb-6">
            About <span className="text-orange-400">MahaYatra</span>
          </h1>
          <p className="text-gray-300 text-xl leading-relaxed max-w-2xl mx-auto">
            Maharashtra's most comprehensive travel companion — helping you discover, plan, and experience 
            the incredible diversity of India's most vibrant state.
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600 mx-auto mb-3">
                  {stat.icon}
                </div>
                <p className="font-display text-3xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-6">
              Our Mission
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              MahaYatra was born from a passion for Maharashtra's extraordinary landscapes, ancient history, 
              and vibrant culture. We believe every traveler — regardless of budget — deserves access to 
              the best of what Maharashtra has to offer.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              From the 2,000-year-old rock-cut masterpieces of Ajanta to the misty ghats of Lonavala, 
              from the sacred shores of Shirdi to the pristine beaches of Alibaug — Maharashtra is 
              endlessly diverse and endlessly beautiful.
            </p>
            <p className="text-gray-600 leading-relaxed">
              MahaYatra makes it easy to discover, plan, and experience all of it — with detailed 
              itineraries, honest budget breakdowns, hotel recommendations, and tools to create your 
              own perfect trip.
            </p>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80"
              alt="Ajanta Caves"
              className="rounded-3xl shadow-2xl w-full object-cover h-80"
            />
            <div className="absolute -bottom-6 -left-6 bg-orange-500 text-white rounded-2xl p-5 shadow-xl">
              <p className="font-bold text-2xl">₹4500</p>
              <p className="text-orange-200 text-sm">3-day trips available</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold text-gray-900 mb-4">What MahaYatra Offers</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Everything you need to plan a perfect Maharashtra trip</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(feature => (
              <div key={feature.title} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="font-semibold text-gray-900 text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Destination categories */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-bold text-white mb-4">
              Explore Every Side of Maharashtra
            </h2>
            <p className="text-gray-400">From ancient heritage to pristine nature</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {categories.map(cat => (
              <div key={cat.name} className="bg-gray-800 rounded-2xl p-6 hover:bg-gray-700 transition-colors cursor-pointer group"
                onClick={() => navigate('/destinations')}>
                <div className="text-4xl mb-4">{cat.emoji}</div>
                <h3 className="text-white font-semibold text-lg group-hover:text-orange-400 transition-colors">{cat.name}</h3>
                <p className="text-gray-400 text-sm mt-1">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 orange-gradient">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Start Your Maharashtra Journey Today
          </h2>
          <p className="text-orange-100 text-lg mb-10">
            Join thousands of travelers who've discovered Maharashtra with MahaYatra
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/destinations')}
              className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-4 rounded-full transition-colors shadow-lg"
            >
              Explore Destinations
            </button>
            <button
              onClick={() => navigate('/plan-trip')}
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Plan Your Trip
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
