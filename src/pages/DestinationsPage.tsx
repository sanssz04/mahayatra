import { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { destinations, categories } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';
import DestinationModal from '../components/DestinationModal';
import { Destination } from '../types';

export default function DestinationsPage() {
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialQuery = params.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState<'rating' | 'name'>('rating');
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search).get('q') || '';
    setSearchQuery(q);
  }, [location.search]);

  const filtered = useMemo(() => {
    let result = destinations;

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(d =>
        d.name.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.location.toLowerCase().includes(q) ||
        d.type.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.description.toLowerCase().includes(q)
      );
    }

    if (selectedCategory !== 'All') {
      result = result.filter(d => d.type === selectedCategory || d.category === selectedCategory);
    }

    return [...result].sort((a, b) =>
      sortBy === 'rating' ? b.rating - a.rating : a.name.localeCompare(b.name)
    );
  }, [searchQuery, selectedCategory, sortBy]);

  const budgetDestinations = destinations.filter(d => d.budgetPlans.some(p => p.underBudget));

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero banner */}
      <div className="bg-gray-900 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Discover <span className="text-orange-400">Maharashtra</span>
          </h1>
          <p className="text-gray-400 text-lg mb-8">
            Explore {destinations.length}+ handpicked destinations across the state
          </p>

          {/* Search */}
          <div className="flex gap-0 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by name, city, type..."
                className="w-full pl-12 pr-4 py-4 bg-white text-gray-900 rounded-l-2xl text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-4 rounded-r-2xl flex items-center gap-2 transition-colors"
            >
              <SlidersHorizontal className="w-5 h-5" />
              <span className="hidden sm:inline font-medium">Filters</span>
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Bar */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-8">
          <div className="flex gap-2 flex-wrap">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-orange-500 text-white shadow-md'
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'rating' | 'name')}
              className="text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-orange-500 bg-white"
            >
              <option value="rating">Top Rated</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>

        {/* Results count */}
        <div className="mb-5 flex items-center gap-2">
          <p className="text-gray-600 text-sm">
            Showing <strong>{filtered.length}</strong> destinations
            {searchQuery && <span> for "<strong>{searchQuery}</strong>"</span>}
          </p>
          {budgetDestinations.length > 0 && selectedCategory === 'All' && !searchQuery && (
            <span className="bg-green-100 text-green-700 text-xs font-medium px-3 py-1 rounded-full">
              🎯 {budgetDestinations.length} Budget-friendly options
            </span>
          )}
        </div>

        {/* Budget trip highlight */}
        {selectedCategory === 'All' && !searchQuery && (
          <div className="bg-gradient-to-r from-green-600 to-green-500 rounded-2xl p-5 mb-8 flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <span className="text-4xl">💰</span>
              <div className="text-white">
                <h3 className="font-bold text-lg">3-Day Trips Under ₹4500</h3>
                <p className="text-green-100 text-sm">{budgetDestinations.length} destinations with budget-friendly plans available</p>
              </div>
            </div>
            <button
              onClick={() => {
                const budgetDests = destinations.filter(d => d.budgetPlans.some(p => p.underBudget));
                if (budgetDests.length > 0) setSelectedDest(budgetDests[0]);
              }}
              className="bg-white text-green-700 font-semibold px-5 py-2.5 rounded-full hover:bg-green-50 transition-colors"
            >
              View Plans →
            </button>
          </div>
        )}

        {/* Destinations Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map(dest => (
              <DestinationCard key={dest.id} destination={dest} onClick={setSelectedDest} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="font-display text-2xl font-bold text-gray-700 mb-2">No destinations found</h3>
            <p className="text-gray-500 mb-6">Try a different search or category</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="btn-primary"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>

      {selectedDest && (
        <DestinationModal destination={selectedDest} onClose={() => setSelectedDest(null)} />
      )}
    </div>
  );
}
