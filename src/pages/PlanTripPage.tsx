import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Wallet, Plus, Check, ChevronRight, Save } from 'lucide-react';
import { destinations } from '../data/destinations';
import { useAuth } from '../hooks/useAuth';
import DestinationModal from '../components/DestinationModal';
import { Destination } from '../types';
import { doc, addDoc, collection } from 'firebase/firestore';
import { db } from '../lib/firebase';
import Toast from '../components/Toast';

export default function PlanTripPage() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'ready' | 'custom'>('ready');
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  
  // Custom planner state
  const [customDestId, setCustomDestId] = useState('');
  const [customDays, setCustomDays] = useState(3);
  const [customBudget, setCustomBudget] = useState(5000);
  const [startDate, setStartDate] = useState('');
  const [customPlaces, setCustomPlaces] = useState<string[]>(['']);
  const [selectedHotelId, setSelectedHotelId] = useState('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);

  const selectedDestination = destinations.find(d => d.id === customDestId);
  
  const endDate = startDate
    ? new Date(new Date(startDate).getTime() + customDays * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    : '';

  const budgetDestinations = destinations.filter(d => d.budgetPlans.some(p => p.underBudget));

  async function handleSaveItinerary() {
    if (!currentUser) { navigate('/auth'); return; }
    if (!customDestId || !startDate) {
      setToast({ message: 'Please select a destination and start date', type: 'error' });
      return;
    }
    setSaving(true);
    try {
      await addDoc(collection(db, 'users', currentUser.uid, 'itineraries'), {
        destinationId: customDestId,
        destinationName: selectedDestination?.name,
        days: customDays,
        budget: customBudget,
        startDate,
        endDate,
        customPlaces: customPlaces.filter(Boolean),
        hotelId: selectedHotelId,
        createdAt: new Date().toISOString()
      });
      setToast({ message: 'Itinerary saved successfully! 🎉', type: 'success' });
    } catch {
      setToast({ message: 'Failed to save itinerary. Please try again.', type: 'error' });
    } finally {
      setSaving(false);
    }
  }

  const addPlaceField = () => setCustomPlaces(prev => [...prev, '']);
  const updatePlace = (idx: number, val: string) => {
    const updated = [...customPlaces];
    updated[idx] = val;
    setCustomPlaces(updated);
  };
  const removePlace = (idx: number) => setCustomPlaces(prev => prev.filter((_, i) => i !== idx));

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <div className="bg-gray-900 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4">
            Plan Your <span className="text-orange-400">Perfect Trip</span>
          </h1>
          <p className="text-gray-400 text-lg">Choose a ready-made itinerary or build your own</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Tab switcher */}
        <div className="flex bg-white rounded-2xl p-1.5 shadow-sm max-w-md mx-auto mb-10 border border-gray-100">
          <button
            onClick={() => setActiveTab('ready')}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'ready' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            🗺️ Ready Itineraries
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeTab === 'custom' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            ✏️ Build My Own
          </button>
        </div>

        {/* READY ITINERARIES TAB */}
        {activeTab === 'ready' && (
          <div>
            {/* Budget section */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-gray-900">3-Day Trips Under ₹4500</h2>
                  <p className="text-gray-500 text-sm mt-1">Budget-friendly pre-planned itineraries</p>
                </div>
                <span className="bg-green-100 text-green-700 text-sm font-bold px-4 py-2 rounded-full">
                  💰 Budget Friendly
                </span>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                {budgetDestinations.map(dest => {
                  const plan = dest.budgetPlans.find(p => p.underBudget)!;
                  return (
                    <div
                      key={dest.id}
                      onClick={() => setSelectedDest(dest)}
                      className="card cursor-pointer group"
                    >
                      <div className="relative h-44 overflow-hidden">
                        <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                          {plan.budgetNote}
                        </div>
                        <div className="absolute bottom-3 left-4">
                          <h3 className="text-white font-bold text-xl">{dest.name}</h3>
                          <p className="text-white/70 text-sm">{dest.location}</p>
                        </div>
                      </div>
                      <div className="p-4">
                        <div className="grid grid-cols-3 gap-2 mb-3">
                          {[
                            { label: 'Transport', val: plan.transport },
                            { label: 'Hotel', val: plan.hotel },
                            { label: 'Food', val: plan.food },
                          ].map(item => (
                            <div key={item.label} className="text-center bg-gray-50 rounded-lg p-2">
                              <p className="text-xs text-gray-500">{item.label}</p>
                              <p className="text-sm font-bold text-gray-800">₹{item.val}</p>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-xs text-gray-500">Total Cost</span>
                            <p className="text-xl font-bold text-green-600">₹{plan.total.toLocaleString()}</p>
                          </div>
                          <button className="flex items-center gap-1 text-orange-500 font-semibold text-sm hover:text-orange-600">
                            View Details <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* All destinations itineraries */}
            <div>
              <h2 className="font-display text-2xl font-bold text-gray-900 mb-5">All Itineraries</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {destinations.map(dest => (
                  <button
                    key={dest.id}
                    onClick={() => setSelectedDest(dest)}
                    className="text-left bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-orange-200 hover:shadow-md transition-all group"
                  >
                    <div className="relative h-32 overflow-hidden">
                      <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <span className={`absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded-full ${
                        dest.budgetPlans.some(p => p.underBudget) ? 'bg-green-500 text-white' : 'bg-orange-500 text-white'
                      }`}>
                        {dest.budgetPlans.length} plans
                      </span>
                    </div>
                    <div className="p-3">
                      <h4 className="font-semibold text-gray-900 text-sm">{dest.name}</h4>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3" />{dest.location}
                      </p>
                      <div className="flex gap-2 mt-2">
                        {dest.budgetPlans.map(p => (
                          <span key={p.days} className="text-xs bg-orange-50 text-orange-600 px-2 py-0.5 rounded-full">
                            {p.days}D
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CUSTOM PLANNER TAB */}
        {activeTab === 'custom' && (
          <div className="max-w-3xl mx-auto">
            {!currentUser && (
              <div className="bg-orange-50 border border-orange-200 rounded-2xl p-5 mb-6 flex items-center justify-between">
                <div>
                  <p className="font-semibold text-orange-800">Sign in to save your itinerary</p>
                  <p className="text-sm text-orange-600">Create an account to access your plans anywhere</p>
                </div>
                <button onClick={() => navigate('/auth')} className="btn-primary text-sm">
                  Sign In
                </button>
              </div>
            )}

            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 space-y-8">
              <h2 className="font-display text-2xl font-bold text-gray-900">Create Custom Itinerary</h2>

              {/* Step 1: Destination */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <div className="w-6 h-6 bg-orange-500 text-white rounded-full text-xs flex items-center justify-center font-bold">1</div>
                  Select Destination
                </label>
                <select
                  value={customDestId}
                  onChange={e => { setCustomDestId(e.target.value); setSelectedHotelId(''); }}
                  className="w-full border border-gray-200 rounded-2xl px-4 py-3.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 bg-gray-50"
                >
                  <option value="">Choose a destination...</option>
                  {destinations.map(d => (
                    <option key={d.id} value={d.id}>{d.name} — {d.location}</option>
                  ))}
                </select>
                {selectedDestination && (
                  <div className="mt-3 flex items-center gap-3 bg-orange-50 rounded-xl p-3">
                    <img src={selectedDestination.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <div>
                      <p className="font-medium text-gray-900 text-sm">{selectedDestination.name}</p>
                      <p className="text-xs text-gray-500">Best time: {selectedDestination.bestTimeToVisit}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Step 2: Days */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <div className="w-6 h-6 bg-orange-500 text-white rounded-full text-xs flex items-center justify-center font-bold">2</div>
                  Number of Days
                </label>
                <div className="flex gap-3">
                  {[1, 2, 3, 4, 5, 7].map(d => (
                    <button
                      key={d}
                      onClick={() => setCustomDays(d)}
                      className={`px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                        customDays === d ? 'bg-orange-500 text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {d}D
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Budget */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <div className="w-6 h-6 bg-orange-500 text-white rounded-full text-xs flex items-center justify-center font-bold">3</div>
                  <Wallet className="w-4 h-4" /> Budget (₹)
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min={1000}
                    max={50000}
                    step={500}
                    value={customBudget}
                    onChange={e => setCustomBudget(Number(e.target.value))}
                    className="flex-1 accent-orange-500"
                  />
                  <div className="bg-orange-50 border border-orange-200 rounded-xl px-4 py-2 text-orange-700 font-bold min-w-[100px] text-center">
                    ₹{customBudget.toLocaleString()}
                  </div>
                </div>
                {customBudget <= 4500 && customDays === 3 && (
                  <p className="mt-2 text-sm text-green-600 flex items-center gap-1">
                    <Check className="w-4 h-4" /> Budget-friendly! 3 days under ₹4500
                  </p>
                )}
              </div>

              {/* Step 4: Dates */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <div className="w-6 h-6 bg-orange-500 text-white rounded-full text-xs flex items-center justify-center font-bold">4</div>
                  <Calendar className="w-4 h-4" /> Travel Dates
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">Start Date</label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={e => setStartDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 mb-1 block">End Date (auto)</label>
                    <input
                      type="date"
                      value={endDate}
                      readOnly
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm bg-gray-50 text-gray-500"
                    />
                  </div>
                </div>
              </div>

              {/* Step 5: Places */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                  <div className="w-6 h-6 bg-orange-500 text-white rounded-full text-xs flex items-center justify-center font-bold">5</div>
                  Places to Visit
                </label>
                <div className="space-y-2">
                  {customPlaces.map((place, idx) => (
                    <div key={idx} className="flex gap-2">
                      <input
                        type="text"
                        value={place}
                        onChange={e => updatePlace(idx, e.target.value)}
                        placeholder={`Place ${idx + 1}...`}
                        className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      {customPlaces.length > 1 && (
                        <button onClick={() => removePlace(idx)} className="px-3 text-red-400 hover:text-red-600">×</button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={addPlaceField}
                    className="flex items-center gap-2 text-orange-500 text-sm font-medium hover:text-orange-600 mt-1"
                  >
                    <Plus className="w-4 h-4" /> Add another place
                  </button>
                </div>
              </div>

              {/* Step 6: Hotel */}
              {selectedDestination && selectedDestination.hotels.length > 0 && (
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-3">
                    <div className="w-6 h-6 bg-orange-500 text-white rounded-full text-xs flex items-center justify-center font-bold">6</div>
                    Select Hotel
                  </label>
                  <div className="space-y-2">
                    {selectedDestination.hotels.map(hotel => (
                      <label
                        key={hotel.id}
                        className={`flex items-center gap-3 p-3 rounded-xl border-2 cursor-pointer transition-all ${
                          selectedHotelId === hotel.id ? 'border-orange-400 bg-orange-50' : 'border-gray-100 hover:border-gray-200'
                        }`}
                      >
                        <input
                          type="radio"
                          name="hotel"
                          value={hotel.id}
                          checked={selectedHotelId === hotel.id}
                          onChange={() => setSelectedHotelId(hotel.id)}
                          className="accent-orange-500"
                        />
                        <img src={hotel.image} alt={hotel.name} className="w-12 h-12 rounded-lg object-cover" />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-gray-900">{hotel.name}</p>
                          <p className="text-xs text-gray-500">★{hotel.rating} • {hotel.distanceFromDest}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-orange-600">₹{hotel.pricePerNight.toLocaleString()}</p>
                          <p className="text-xs text-gray-400">/night</p>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Save button */}
              <button
                onClick={handleSaveItinerary}
                disabled={saving}
                className="w-full btn-primary flex items-center justify-center gap-2 py-4"
              >
                {saving ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Saving...
                  </span>
                ) : (
                  <>
                    <Save className="w-5 h-5" />
                    Save My Itinerary
                  </>
                )}
              </button>

              {!currentUser && (
                <p className="text-center text-sm text-gray-500">
                  <button onClick={() => navigate('/auth')} className="text-orange-500 font-medium">Sign in</button>{' '}
                  to save your itinerary
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {selectedDest && (
        <DestinationModal destination={selectedDest} onClose={() => setSelectedDest(null)} />
      )}

      {toast && (
        <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  );
}
