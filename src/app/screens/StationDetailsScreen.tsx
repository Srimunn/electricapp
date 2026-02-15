import { ArrowLeft, MapPin, Zap, DollarSign, Clock, Navigation } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';

interface StationDetailsScreenProps {
  onBack: () => void;
  onStartParking: () => void;
}

export function StationDetailsScreen({ onBack, onStartParking }: StationDetailsScreenProps) {
  return (
    <div className="h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 px-6 pt-8 pb-24 safe-area-top">
        <button onClick={onBack} className="mb-6 text-white">
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white mb-2">Downtown Charging Hub</h1>
            <div className="flex items-center gap-2 text-blue-100">
              <MapPin size={16} />
              <span className="text-sm">123 Main Street, Downtown</span>
            </div>
          </div>
          <Badge className="bg-green-500 text-white hover:bg-green-500">Available</Badge>
        </div>
      </div>

      {/* Content Card */}
      <div className="flex-1 -mt-16 px-6">
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 border border-blue-200">
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <Zap size={20} />
                <span className="text-sm font-medium">Charging Power</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">150 kW</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 border border-green-200">
              <div className="flex items-center gap-2 text-green-600 mb-2">
                <DollarSign size={20} />
                <span className="text-sm font-medium">Price</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">$0.35/kWh</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 border border-purple-200">
              <div className="flex items-center gap-2 text-purple-600 mb-2">
                <Clock size={20} />
                <span className="text-sm font-medium">Est. Time</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">~25 min</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 border border-orange-200">
              <div className="flex items-center gap-2 text-orange-600 mb-2">
                <Navigation size={20} />
                <span className="text-sm font-medium">Distance</span>
              </div>
              <p className="text-2xl font-bold text-gray-900">1.2 km</p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Available Slots</h3>
              <div className="flex gap-2">
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white font-semibold">
                  1
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white font-semibold">
                  2
                </div>
                <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center text-gray-500 font-semibold">
                  3
                </div>
                <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center text-white font-semibold">
                  4
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Amenities</h3>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="rounded-full">🅿️ Parking</Badge>
                <Badge variant="outline" className="rounded-full">☕ Café</Badge>
                <Badge variant="outline" className="rounded-full">🚻 Restroom</Badge>
                <Badge variant="outline" className="rounded-full">🛜 WiFi</Badge>
              </div>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Operating Hours</h3>
              <p className="text-gray-600">24/7 Available</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4 pb-6">
          <Button
            variant="outline"
            className="h-14 rounded-2xl border-2 border-blue-500 text-blue-600 font-semibold hover:bg-blue-50"
          >
            <Navigation className="mr-2" size={20} />
            Navigate
          </Button>
          <Button
            onClick={onStartParking}
            className="h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30"
          >
            Start Parking
          </Button>
        </div>
      </div>
    </div>
  );
}
