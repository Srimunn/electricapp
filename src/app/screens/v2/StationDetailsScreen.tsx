import { ArrowLeft, MapPin, Zap, DollarSign, Clock, Navigation, Star } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';

interface StationDetailsScreenProps {
  onBack: () => void;
  onNavigate: () => void;
}

export function StationDetailsScreen({ onBack, onNavigate }: StationDetailsScreenProps) {
  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header with Background */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1e293b] px-6 pt-8 pb-24 safe-area-top relative">
        <button onClick={onBack} className="mb-6 text-white flex items-center gap-2 hover:gap-3 transition-all">
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-2">Downtown Charging Hub</h1>
            <div className="flex items-center gap-2 text-gray-300 mb-2">
              <MapPin size={16} />
              <span className="text-sm">123 Main Street, Downtown</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star size={16} className="text-[#FACC15]" fill="#FACC15" />
                <span className="text-white font-semibold">4.8</span>
                <span className="text-gray-300 text-sm">(234 reviews)</span>
              </div>
            </div>
          </div>
          <Badge className="bg-[#2ECC71] text-white hover:bg-[#2ECC71] shadow-lg">
            Available
          </Badge>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-10 right-0 w-40 h-40 bg-[#2ECC71]/10 rounded-full blur-3xl"></div>
      </div>

      {/* Content Card */}
      <div className="flex-1 -mt-16 px-6 overflow-y-auto pb-6">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
          {/* Key Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-[#1F6AE1]/10 to-[#1F6AE1]/20 rounded-2xl p-4 border border-[#1F6AE1]/30">
              <div className="flex items-center gap-2 text-[#1F6AE1] mb-2">
                <Zap size={20} />
                <span className="text-sm font-medium">Charging Power</span>
              </div>
              <p className="text-3xl font-bold text-[#0F172A]">150 kW</p>
              <p className="text-xs text-gray-500 mt-1">Fast Charging</p>
            </div>

            <div className="bg-gradient-to-br from-[#2ECC71]/10 to-[#2ECC71]/20 rounded-2xl p-4 border border-[#2ECC71]/30">
              <div className="flex items-center gap-2 text-[#2ECC71] mb-2">
                <DollarSign size={20} />
                <span className="text-sm font-medium">Price</span>
              </div>
              <p className="text-3xl font-bold text-[#0F172A]">$0.35</p>
              <p className="text-xs text-gray-500 mt-1">per kWh</p>
            </div>

            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl p-4 border border-gray-300">
              <div className="flex items-center gap-2 text-gray-600 mb-2">
                <Clock size={20} />
                <span className="text-sm font-medium">Est. Time</span>
              </div>
              <p className="text-3xl font-bold text-[#0F172A]">~25</p>
              <p className="text-xs text-gray-500 mt-1">minutes</p>
            </div>

            <div className="bg-gradient-to-br from-[#1F6AE1]/10 to-[#1F6AE1]/20 rounded-2xl p-4 border border-[#1F6AE1]/30">
              <div className="flex items-center gap-2 text-[#1F6AE1] mb-2">
                <Navigation size={20} />
                <span className="text-sm font-medium">Distance</span>
              </div>
              <p className="text-3xl font-bold text-[#0F172A]">1.2</p>
              <p className="text-xs text-gray-500 mt-1">km away</p>
            </div>
          </div>

          {/* Available Slots */}
          <div className="mb-6">
            <h3 className="font-semibold text-[#0F172A] mb-3">Available Charging Slots</h3>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((slot) => {
                const isAvailable = slot !== 3 && slot !== 6;
                return (
                  <div
                    key={slot}
                    className={`aspect-square rounded-2xl flex flex-col items-center justify-center ${
                      isAvailable
                        ? 'bg-[#2ECC71] text-white shadow-lg shadow-[#2ECC71]/30'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    <Zap size={20} className={isAvailable ? 'mb-1' : 'mb-1 opacity-50'} />
                    <span className="text-sm font-bold">{slot}</span>
                  </div>
                );
              })}
            </div>
            <p className="text-sm text-gray-500 mt-2">
              <span className="font-semibold text-[#2ECC71]">6 slots</span> available now
            </p>
          </div>

          {/* Amenities */}
          <div className="mb-6">
            <h3 className="font-semibold text-[#0F172A] mb-3">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="rounded-full px-3 py-1.5 border-gray-300">🅿️ Free Parking</Badge>
              <Badge variant="outline" className="rounded-full px-3 py-1.5 border-gray-300">☕ Café Nearby</Badge>
              <Badge variant="outline" className="rounded-full px-3 py-1.5 border-gray-300">🚻 Restrooms</Badge>
              <Badge variant="outline" className="rounded-full px-3 py-1.5 border-gray-300">🛜 Free WiFi</Badge>
              <Badge variant="outline" className="rounded-full px-3 py-1.5 border-gray-300">🏪 Shopping</Badge>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="bg-[#F8FAFC] rounded-2xl p-4 border border-gray-200">
            <h3 className="font-semibold text-[#0F172A] mb-2">Operating Hours</h3>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#2ECC71] rounded-full animate-pulse"></div>
              <p className="text-[#0F172A] font-medium">Open 24/7</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pb-6">
          <Button
            onClick={onNavigate}
            className="w-full h-14 rounded-2xl bg-[#2ECC71] hover:bg-[#27AE60] text-white font-semibold shadow-lg shadow-[#2ECC71]/30"
          >
            <Navigation className="mr-2" size={20} />
            Navigate to Station
          </Button>
        </div>
      </div>
    </div>
  );
}