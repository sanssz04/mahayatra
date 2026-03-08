import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Star, Users, Map, ChevronRight } from 'lucide-react';
import { destinations } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';
import DestinationModal from '../components/DestinationModal';
import { Destination } from '../types';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const navigate = useNavigate();

  const featuredDestinations = destinations.slice(0, 6);

  const stats = [
    { icon: <MapPin className="w-6 h-6" />, value: '200+', label: 'Destinations' },
    { icon: <Star className="w-6 h-6" />, value: '4.8★', label: 'Average Rating' },
    { icon: <Users className="w-6 h-6" />, value: '50K+', label: 'Happy Travelers' },
    { icon: <Map className="w-6 h-6" />, value: '36', label: 'Districts Covered' },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/destinations?q=${encodeURIComponent(searchQuery)}`);
  };

  const experiences = [
    { emoji: '🏔️', title: 'Hill Stations', count: '12 spots', color: 'bg-green-50', textColor: 'text-green-700' },
    { emoji: '🏛️', title: 'Heritage Sites', count: '28 spots', color: 'bg-amber-50', textColor: 'text-amber-700' },
    { emoji: '🏖️', title: 'Beaches', count: '15 spots', color: 'bg-blue-50', textColor: 'text-blue-700' },
    { emoji: '🛕', title: 'Spiritual Places', count: '35 spots', color: 'bg-purple-50', textColor: 'text-purple-700' },
    { emoji: '🦁', title: 'Wildlife', count: '8 spots', color: 'bg-teal-50', textColor: 'text-teal-700' },
    { emoji: '🏰', title: 'Forts & Palaces', count: '22 spots', color: 'bg-red-50', textColor: 'text-red-700' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=1920&q=80"
            alt="Maharashtra"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-400/30 backdrop-blur-sm text-orange-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <span>🌟</span> Discover the Soul of Maharashtra
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Your Perfect
              <br />
              <span className="text-orange-400">Maharashtra</span>
              <br />
              Journey
            </h1>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
              From the ancient caves of Ajanta to the serene beaches of Alibaug — 
              explore Maharashtra with personalized itineraries and budget plans.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="flex gap-0 max-w-xl">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search destinations, cities..."
                  className="w-full pl-12 pr-4 py-4 bg-white text-gray-900 rounded-l-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-4 rounded-r-2xl font-semibold transition-colors whitespace-nowrap"
              >
                Search
              </button>
            </form>

            <div className="flex flex-wrap gap-2 mt-4">
              {['Ajanta Caves', 'Lonavala', 'Shirdi', 'Mumbai', 'Nashik'].map(tag => (
                <button
                  key={tag}
                  onClick={() => navigate(`/destinations?q=${encodeURIComponent(tag)}`)}
                  className="text-xs text-white/70 hover:text-white border border-white/30 hover:border-white/60 px-3 py-1.5 rounded-full transition-colors"
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm py-5 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                  {stat.icon}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-lg">{stat.value}</p>
                  <p className="text-gray-500 text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experiences Section */}
      <section className="py-20 bg-stone-50" id="experiences">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="section-title mb-4">Explore by Experience</h2>
            <p className="text-gray-600 max-w-xl mx-auto">Choose the kind of adventure that speaks to your soul</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {experiences.map(exp => (
              <button
                key={exp.title}
                onClick={() => navigate(`/destinations?type=${encodeURIComponent(exp.title.split(' ')[0])}`)}
                className={`${exp.color} rounded-2xl p-5 text-center hover:scale-105 transition-transform cursor-pointer group`}
              >
                <div className="text-3xl mb-3">{exp.emoji}</div>
                <p className={`font-semibold text-sm ${exp.textColor}`}>{exp.title}</p>
                <p className="text-xs text-gray-500 mt-1">{exp.count}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="section-title mb-2">Top Destinations</h2>
              <p className="text-gray-600">Most loved places in Maharashtra</p>
            </div>
            <button
              onClick={() => navigate('/destinations')}
              className="flex items-center gap-1 text-orange-500 font-semibold hover:text-orange-600 transition-colors"
            >
              View All <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Masonry-style grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Large card */}
            <div className="md:col-span-1 md:row-span-2">
              <DestinationCard
                destination={featuredDestinations[0]}
                onClick={setSelectedDest}
                size="large"
              />
            </div>
            {/* Regular cards */}
            {featuredDestinations.slice(1, 3).map(dest => (
              <DestinationCard key={dest.id} destination={dest} onClick={setSelectedDest} />
            ))}
            {featuredDestinations.slice(3, 6).map(dest => (
              <DestinationCard key={dest.id} destination={dest} onClick={setSelectedDest} />
            ))}
          </div>
        </div>
      </section>

      {/* Budget Travel CTA */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-500/20 text-green-400 text-sm font-medium px-4 py-2 rounded-full mb-6">
                <span>💰</span> Budget Travel Made Easy
              </div>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
                3-Day Trips
                <br />
                <span className="text-green-400">Under ₹4500</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-8">
                We've curated budget-friendly itineraries for the most popular destinations. 
                Travel smart without compromising on experience.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {['Ajanta Caves', 'Lonavala', 'Shirdi', 'Nashik', 'Kolhapur'].map(dest => (
                  <div key={dest} className="flex items-center gap-2 text-gray-300 text-sm">
                    <span className="w-2 h-2 bg-green-400 rounded-full" />
                    {dest} - 3 Days
                  </div>
                ))}
              </div>
              <button
                onClick={() => navigate('/destinations')}
                className="bg-green-500 hover:bg-green-400 text-white font-semibold px-8 py-4 rounded-full transition-colors"
              >
                Explore Budget Trips →
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: '🚌', label: 'Transport', desc: 'Shared buses & trains' },
                { icon: '🏨', label: 'Budget Hotels', desc: 'Clean & comfortable' },
                { icon: '🍽️', label: 'Local Food', desc: 'Authentic & affordable' },
                { icon: '🎟️', label: 'Entry Fees', desc: 'All included in budget' },
              ].map(item => (
                <div key={item.label} className="bg-gray-800 rounded-2xl p-5">
                  <div className="text-3xl mb-3">{item.icon}</div>
                  <p className="text-white font-semibold">{item.label}</p>
                  <p className="text-gray-400 text-sm mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Plan Trip CTA */}
      <section className="py-20 orange-gradient">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Explore Maharashtra?
          </h2>
          <p className="text-orange-100 text-lg mb-10 max-w-2xl mx-auto">
            Create your personalized trip plan, choose your dates, budget, and destinations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/plan-trip')}
              className="bg-white text-orange-600 hover:bg-orange-50 font-bold px-8 py-4 rounded-full transition-colors shadow-lg"
            >
              🗺️ Plan Your Trip Now
            </button>
            <button
              onClick={() => navigate('/destinations')}
              className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full transition-colors"
            >
              Browse Destinations
            </button>
          </div>
        </div>
      </section>

      {/* Destination Modal */}
      {selectedDest && (
        <DestinationModal
          destination={selectedDest}
          onClose={() => setSelectedDest(null)}
        />
      )}
    </div>
  );
}
