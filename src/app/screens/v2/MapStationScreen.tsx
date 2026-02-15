import { MapPin, Search, Zap, Navigation, DollarSign, Clock, X } from 'lucide-react';
import { Input } from '@/app/components/ui/input';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { BottomNavigation } from '@/app/components/BottomNavigation';
import { useState } from 'react';

interface MapStationScreenProps {
  onStationSelect: () => void;
  onNavigate: (screen: string) => void;
}

export function MapStationScreen({ onStationSelect, onNavigate }: MapStationScreenProps) {
  const [selectedStation, setSelectedStation] = useState<number | null>(1);
  
  const stations = [
    { id: 1, x: '35%', y: '40%', available: true, name: 'Downtown Hub' },
    { id: 2, x: '60%', y: '30%', available: true, name: 'Westside Station' },
    { id: 3, x: '45%', y: '55%', available: false, name: 'Central Plaza' },
    { id: 4, x: '70%', y: '65%', available: true, name: 'Airport Plaza' },
    { id: 5, x: '25%', y: '70%', available: true, name: 'Shopping Mall' },
  ];

  const selectedStationData = stations.find(s => s.id === selectedStation);

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col relative">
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
          {stations.map((station) => {
            const isSelected = selectedStation === station.id;
            return (
              <button
                key={station.id}
                onClick={() => setSelectedStation(station.id)}
                className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all ${
                  isSelected ? 'scale-125 z-10' : 'hover:scale-110'
                }`}
                style={{ left: station.x, top: station.y }}
              >
                <div className={`relative ${station.available && !isSelected ? 'animate-pulse' : ''}`}>
                  <MapPin
                    size={isSelected ? 48 : 40}
                    className={station.available ? 'text-[#1F6AE1]' : 'text-gray-400'}
                    fill={station.available ? '#1F6AE1' : '#9CA3AF'}
                  />
                  <Zap
                    size={isSelected ? 18 : 16}
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white"
                  />
                </div>
              </button>
            );
          })}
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
            <Badge className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-4 py-2 rounded-full whitespace-nowrap shadow-md">
              <Zap size={14} className="mr-1" />
              Available
            </Badge>
            <Badge className="bg-white hover:bg-gray-50 text-[#0F172A] px-4 py-2 rounded-full whitespace-nowrap shadow-md border border-gray-200">
              <Navigation size={14} className="mr-1" />
              Fast Charging
            </Badge>
            <Badge className="bg-white hover:bg-gray-50 text-[#0F172A] px-4 py-2 rounded-full whitespace-nowrap shadow-md border border-gray-200">
              <DollarSign size={14} className="mr-1" />
              Cheapest
            </Badge>
          </div>
        </div>

        {/* Current Location Button */}
        <button className="absolute bottom-[340px] right-4 w-14 h-14 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition-colors border border-gray-200">
          <Navigation size={24} className="text-[#1F6AE1]" />
        </button>
      </div>

      {/* Bottom Sheet - Station Details */}
      {selectedStationData && (
        <div className="absolute bottom-20 left-0 right-0 bg-white rounded-t-3xl shadow-2xl px-6 py-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-bold text-[#0F172A] text-xl">{selectedStationData.name}</h3>
                <Badge className={`${
                  selectedStationData.available 
                    ? 'bg-[#2ECC71] text-white hover:bg-[#2ECC71]' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-200'
                }`}>
                  {selectedStationData.available ? 'Available' : 'Busy'}
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                <MapPin size={16} />
                <span>123 Main Street, Downtown</span>
              </div>
            </div>
            <button 
              onClick={() => setSelectedStation(null)}
              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
            >
              <X size={20} className="text-gray-400" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-gradient-to-br from-[#1F6AE1]/10 to-[#1F6AE1]/20 rounded-xl p-3 text-center border border-[#1F6AE1]/20">
              <Navigation size={20} className="text-[#1F6AE1] mx-auto mb-1" />
              <p className="font-semibold text-[#0F172A]">1.2 km</p>
              <p className="text-xs text-gray-500">Distance</p>
            </div>
            <div className="bg-gradient-to-br from-[#2ECC71]/10 to-[#2ECC71]/20 rounded-xl p-3 text-center border border-[#2ECC71]/20">
              <Zap size={20} className="text-[#1F6AE1] mx-auto mb-1" />
              <p className="font-semibold text-[#0F172A]">150 kW</p>
              <p className="text-xs text-gray-500">Power</p>
            </div>
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl p-3 text-center border border-gray-200">
              <Clock size={20} className="text-gray-600 mx-auto mb-1" />
              <p className="font-semibold text-[#0F172A]">~25 min</p>
              <p className="text-xs text-gray-500">Est. Time</p>
            </div>
          </div>

          <Button 
            onClick={onStationSelect}
            className="w-full h-12 rounded-xl bg-[#2ECC71] hover:bg-[#27AE60] text-white font-semibold shadow-lg shadow-[#2ECC71]/30"
          >
            View Details
          </Button>
        </div>
      )}

      {/* Bottom Navigation */}
      <BottomNavigation active="map" onNavigate={onNavigate} />
    </div>
  );
}