import { useState } from 'react';
import { X, Star, MapPin, Clock, Utensils, Lightbulb, Hotel, Calendar, Wallet, ChevronDown, ChevronUp, Heart } from 'lucide-react';
import { Destination } from '../types';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

interface Props {
  destination: Destination;
  onClose: () => void;
}

export default function DestinationModal({ destination, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<'overview' | 'itinerary' | 'hotels' | 'budget'>('overview');
  const [selectedDays, setSelectedDays] = useState(3);
  const [expandedDay, setExpandedDay] = useState<number | null>(1);
  const { currentUser, savedDestinations, saveDestination, unsaveDestination } = useAuth();
  const navigate = useNavigate();
  const isSaved = savedDestinations.includes(destination.id);

  const selectedPlan = destination.budgetPlans.find(p => p.days === selectedDays) || destination.budgetPlans[0];

  const handleSave = async () => {
    if (!currentUser) { navigate('/auth'); onClose(); return; }
    if (isSaved) await unsaveDestination(destination.id);
    else await saveDestination(destination.id);
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '🏞️' },
    { id: 'itinerary', label: 'Itinerary', icon: '📅' },
    { id: 'hotels', label: 'Hotels', icon: '🏨' },
    { id: 'budget', label: 'Budget', icon: '💰' },
  ] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-overlay" onClick={onClose}>
      <div
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-hidden shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Hero Image */}
        <div className="relative h-64 md:h-80">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-black/40 backdrop-blur-sm hover:bg-black/60 rounded-full flex items-center justify-center text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            onClick={handleSave}
            className="absolute top-4 right-16 w-10 h-10 bg-black/40 backdrop-blur-sm hover:bg-black/60 rounded-full flex items-center justify-center transition-all"
          >
            <Heart className={`w-5 h-5 ${isSaved ? 'fill-red-400 text-red-400' : 'text-white'}`} />
          </button>

          <div className="absolute bottom-0 left-0 p-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                {destination.type}
              </span>
              {selectedPlan?.underBudget && (
                <span className="bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  ✅ 3 Days Under ₹4500
                </span>
              )}
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white">{destination.name}</h2>
            <div className="flex items-center gap-4 mt-2 text-white/80 text-sm">
              <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{destination.location}</span>
              <span className="flex items-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />{destination.rating}</span>
              <span className="flex items-center gap-1"><Clock className="w-4 h-4" />Best: {destination.bestTimeToVisit}</span>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-100 overflow-x-auto">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id
                  ? 'border-orange-500 text-orange-500'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="overflow-y-auto" style={{ maxHeight: 'calc(90vh - 400px)' }}>
          
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-display text-xl font-bold text-gray-900 mb-2">About</h3>
                <p className="text-gray-600 leading-relaxed">{destination.fullDescription}</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Attractions */}
                <div className="bg-orange-50 rounded-2xl p-5">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <span>🎯</span> Popular Attractions
                  </h4>
                  <ul className="space-y-2">
                    {destination.attractions.map(attr => (
                      <li key={attr} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-orange-500 mt-0.5">•</span> {attr}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Local Food */}
                <div className="bg-amber-50 rounded-2xl p-5">
                  <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                    <Utensils className="w-4 h-4 text-amber-600" /> Local Food
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {destination.localFood.map(food => (
                      <span key={food} className="bg-amber-100 text-amber-800 text-xs font-medium px-3 py-1.5 rounded-full">
                        {food}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Travel Tips */}
              <div className="bg-blue-50 rounded-2xl p-5">
                <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4 text-blue-600" /> Travel Tips
                </h4>
                <ul className="grid md:grid-cols-2 gap-2">
                  {destination.travelTips.map(tip => (
                    <li key={tip} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-blue-500 mt-0.5">💡</span> {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Itinerary Tab */}
          {activeTab === 'itinerary' && (
            <div className="p-6">
              {/* Days selector */}
              <div className="flex gap-3 mb-6">
                {destination.budgetPlans.map(plan => (
                  <button
                    key={plan.days}
                    onClick={() => setSelectedDays(plan.days)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      selectedDays === plan.days
                        ? 'bg-orange-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {plan.days} {plan.days === 1 ? 'Day' : 'Days'}
                    {plan.underBudget && <span className="ml-1 text-green-300">✓</span>}
                  </button>
                ))}
              </div>

              {selectedPlan?.underBudget && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-5 flex items-center gap-3">
                  <span className="text-2xl">🎉</span>
                  <div>
                    <p className="font-bold text-green-800">{selectedPlan.budgetNote}</p>
                    <p className="text-sm text-green-600">Total estimated cost: ₹{selectedPlan.total.toLocaleString()}</p>
                  </div>
                </div>
              )}

              {/* Calendar-style day planner */}
              <div className="space-y-3">
                {selectedPlan?.itinerary.map(day => (
                  <div key={day.day} className="border border-gray-100 rounded-2xl overflow-hidden">
                    <button
                      onClick={() => setExpandedDay(expandedDay === day.day ? null : day.day)}
                      className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold">
                          <div>
                            <div className="text-xs">Day</div>
                            <div className="text-lg leading-none">{day.day}</div>
                          </div>
                        </div>
                        <div className="text-left">
                          <p className="font-semibold text-gray-900">{day.title}</p>
                          <p className="text-sm text-gray-500">{day.activities.length} activities planned</p>
                        </div>
                      </div>
                      {expandedDay === day.day ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                    </button>

                    {expandedDay === day.day && (
                      <div className="px-5 pb-5 space-y-4 bg-gray-50/50">
                        {/* Activities */}
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Activities</p>
                          <div className="space-y-2">
                            {day.activities.map((activity, i) => (
                              <div key={i} className="flex items-center gap-3 text-sm text-gray-700">
                                <div className="w-6 h-6 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                                  {i + 1}
                                </div>
                                {activity}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Meals */}
                        <div>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Meals</p>
                          <div className="grid grid-cols-3 gap-2">
                            {day.meals.breakfast && (
                              <div className="bg-yellow-50 rounded-lg p-2 text-center">
                                <p className="text-xs text-gray-500">🌅 Breakfast</p>
                                <p className="text-xs font-medium text-gray-800 mt-0.5">{day.meals.breakfast}</p>
                              </div>
                            )}
                            {day.meals.lunch && (
                              <div className="bg-orange-50 rounded-lg p-2 text-center">
                                <p className="text-xs text-gray-500">☀️ Lunch</p>
                                <p className="text-xs font-medium text-gray-800 mt-0.5">{day.meals.lunch}</p>
                              </div>
                            )}
                            {day.meals.dinner && (
                              <div className="bg-indigo-50 rounded-lg p-2 text-center">
                                <p className="text-xs text-gray-500">🌙 Dinner</p>
                                <p className="text-xs font-medium text-gray-800 mt-0.5">{day.meals.dinner}</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {day.tips && (
                          <div className="bg-blue-50 rounded-lg p-3 text-sm text-blue-800">
                            💡 {day.tips}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Hotels Tab */}
          {activeTab === 'hotels' && (
            <div className="p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-gray-900">Nearby Hotels</h3>
              {destination.hotels.map(hotel => (
                <div key={hotel.id} className="flex gap-4 border border-gray-100 rounded-2xl p-4 hover:border-orange-200 hover:shadow-sm transition-all">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&q=80';
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-semibold text-gray-900">{hotel.name}</h4>
                        <div className="flex items-center gap-1 text-sm text-gray-500 mt-0.5">
                          <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                          {hotel.rating}
                          <span className="mx-1">•</span>
                          <Hotel className="w-3.5 h-3.5" />
                          {hotel.distanceFromDest}
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-orange-600">₹{hotel.pricePerNight.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">per night</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2 line-clamp-2">{hotel.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {hotel.amenities.map(am => (
                        <span key={am} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">{am}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Budget Tab */}
          {activeTab === 'budget' && (
            <div className="p-6">
              <div className="flex gap-3 mb-6">
                {destination.budgetPlans.map(plan => (
                  <button
                    key={plan.days}
                    onClick={() => setSelectedDays(plan.days)}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                      selectedDays === plan.days
                        ? 'bg-orange-500 text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {plan.days} {plan.days === 1 ? 'Day' : 'Days'}
                  </button>
                ))}
              </div>

              {selectedPlan && (
                <>
                  {selectedPlan.underBudget && (
                    <div className="orange-gradient rounded-2xl p-5 mb-6 text-white">
                      <div className="flex items-center gap-3">
                        <span className="text-3xl">🎉</span>
                        <div>
                          <h3 className="font-bold text-xl">{selectedPlan.budgetNote}</h3>
                          <p className="text-white/80 text-sm">Budget-friendly trip for {selectedPlan.days} days!</p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-3 mb-6">
                    {[
                      { label: 'Transport', icon: '🚌', value: selectedPlan.transport },
                      { label: 'Accommodation', icon: '🏨', value: selectedPlan.hotel },
                      { label: 'Food & Meals', icon: '🍽️', value: selectedPlan.food },
                      { label: 'Entry Fees', icon: '🎟️', value: selectedPlan.entryFees },
                      { label: 'Miscellaneous', icon: '💼', value: selectedPlan.misc },
                    ].map(item => (
                      <div key={item.label} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{item.icon}</span>
                          <span className="text-gray-700 font-medium">{item.label}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="w-32 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-orange-500 h-2 rounded-full"
                              style={{ width: `${(item.value / selectedPlan.total) * 100}%` }}
                            />
                          </div>
                          <span className="font-bold text-gray-900 w-20 text-right">₹{item.value.toLocaleString()}</span>
                        </div>
                      </div>
                    ))}

                    <div className={`flex items-center justify-between p-4 rounded-xl ${selectedPlan.underBudget ? 'bg-green-50 border-2 border-green-400' : 'bg-orange-50 border-2 border-orange-200'}`}>
                      <div className="flex items-center gap-3">
                        <Wallet className={`w-5 h-5 ${selectedPlan.underBudget ? 'text-green-600' : 'text-orange-600'}`} />
                        <span className={`font-bold text-lg ${selectedPlan.underBudget ? 'text-green-800' : 'text-orange-800'}`}>Total Estimated Cost</span>
                      </div>
                      <span className={`font-bold text-2xl ${selectedPlan.underBudget ? 'text-green-700' : 'text-orange-700'}`}>
                        ₹{selectedPlan.total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-4 text-sm text-blue-700">
                    <p className="font-semibold mb-1">💡 Budget Notes:</p>
                    <ul className="space-y-1 text-blue-600">
                      <li>• Prices are per person for budget travel</li>
                      <li>• Hotel costs based on shared/dormitory or budget options</li>
                      <li>• Transport via public/shared vehicles</li>
                      <li>• Food at local dhabas and canteens</li>
                    </ul>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Bottom action bar */}
        <div className="border-t border-gray-100 p-4 flex items-center justify-between bg-white">
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
              isSaved
                ? 'bg-red-50 text-red-600 hover:bg-red-100'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500' : ''}`} />
            {isSaved ? 'Saved' : 'Save Destination'}
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => { setActiveTab('itinerary'); }}
              className="flex items-center gap-2 px-5 py-2.5 bg-orange-50 text-orange-600 rounded-full text-sm font-semibold hover:bg-orange-100 transition-colors"
            >
              <Calendar className="w-4 h-4" /> View Itinerary
            </button>
            <button
              onClick={onClose}
              className="btn-primary text-sm py-2.5"
            >
              Plan This Trip →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
