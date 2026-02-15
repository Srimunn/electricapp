import { MapPin, Navigation, Search, Zap, DollarSign, Clock } from 'lucide-react';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { BottomNavigation } from '@/app/components/BottomNavigation';

interface HomeMapScreenProps {
  onStationClick: () => void;
  onNavigate: (screen: string) => void;
}

export function HomeMapScreen({ onStationClick, onNavigate }: HomeMapScreenProps) {
  const stations = [
    { id: 1, x: '35%', y: '40%', available: true },
    { id: 2, x: '60%', y: '30%', available: true },
    { id: 3, x: '45%', y: '55%', available: false },
    { id: 4, x: '70%', y: '65%', available: true },
    { id: 5, x: '25%', y: '70%', available: true },
  ];

  return (
    <div className="h-screen bg-gray-50 flex flex-col relative">
      {/* Map Area */}
      <div className="flex-1 relative bg-gradient-to-br from-blue-100 via-green-50 to-blue-50">
        {/* Map visualization */}
        <div className="absolute inset-0">
          <svg className="w-full h-full" style={{ filter: 'blur(0.5px)' }}>
            {/* Street grid */}
            <line x1="0%" y1="30%" x2="100%" y2="30%" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="0%" y1="60%" x2="100%" y2="60%" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="30%" y1="0%" x2="30%" y2="100%" stroke="#CBD5E1" strokeWidth="2" />
            <line x1="70%" y1="0%" x2="70%" y2="100%" stroke="#CBD5E1" strokeWidth="2" />
          </svg>

          {/* Charging station pins */}
          {stations.map((station) => (
            <button
              key={station.id}
              onClick={onStationClick}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110"
              style={{ left: station.x, top: station.y }}
            >
              <div className={`relative ${station.available ? 'animate-pulse' : ''}`}>
                <MapPin
                  size={40}
                  className={station.available ? 'text-green-500' : 'text-gray-400'}
                  fill={station.available ? '#10B981' : '#9CA3AF'}
                />
                <Zap
                  size={16}
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white"
                />
              </div>
            </button>
          ))}
        </div>

        {/* Search Bar */}
        <div className="absolute top-0 left-0 right-0 p-4 safe-area-top">
          <div className="bg-white rounded-2xl shadow-lg p-1">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                placeholder="Search charging stations..."
                className="pl-12 pr-4 h-12 border-0 bg-transparent focus-visible:ring-0"
              />
            </div>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="absolute top-20 left-0 right-0 px-4">
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            <Badge className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full whitespace-nowrap shadow-md">
              <Zap size={14} className="mr-1" />
              Available
            </Badge>
            <Badge className="bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-full whitespace-nowrap shadow-md">
              <Navigation size={14} className="mr-1" />
              Fast Charging
            </Badge>
            <Badge className="bg-white hover:bg-gray-50 text-gray-700 px-4 py-2 rounded-full whitespace-nowrap shadow-md">
              <DollarSign size={14} className="mr-1" />
              Low Price
            </Badge>
          </div>
        </div>

        {/* Current Location Button */}
        <button className="absolute bottom-32 right-4 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors">
          <Navigation size={24} className="text-blue-500" />
        </button>
      </div>

      {/* Bottom Station Summary Card */}
      <div className="absolute bottom-20 left-0 right-0 px-4 pb-4">
        <button
          onClick={onStationClick}
          className="w-full bg-white rounded-3xl shadow-2xl p-5 hover:shadow-3xl transition-shadow"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-gray-900 text-lg">Downtown Charging Hub</h3>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">Available</Badge>
              </div>
              <p className="text-sm text-gray-500">123 Main Street, Downtown</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                <Navigation size={16} />
                <span className="font-semibold">1.2 km</span>
              </div>
              <p className="text-xs text-gray-500">Distance</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                <Zap size={16} />
                <span className="font-semibold">150 kW</span>
              </div>
              <p className="text-xs text-gray-500">Power</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-purple-600 mb-1">
                <Clock size={16} />
                <span className="font-semibold">~25 min</span>
              </div>
              <p className="text-xs text-gray-500">Est. Time</p>
            </div>
          </div>
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation active="map" onNavigate={onNavigate} />
    </div>
  );
}
