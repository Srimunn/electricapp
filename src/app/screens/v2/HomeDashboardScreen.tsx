import { Battery, MapPin, Zap, Clock, TrendingUp, ArrowRight, Navigation } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { BottomNavigation } from '@/app/components/BottomNavigation';

interface HomeDashboardScreenProps {
  onFindStation: () => void;
  onStartCharging: () => void;
  onNavigate: (screen: string) => void;
}

export function HomeDashboardScreen({ onFindStation, onStartCharging, onNavigate }: HomeDashboardScreenProps) {
  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header with Greeting */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1e293b] px-6 pt-12 pb-20 safe-area-top">
        <div className="mb-6">
          <p className="text-gray-400 text-sm mb-1">Good morning,</p>
          <h1 className="text-3xl font-bold text-white">Srimun</h1>
        </div>

        {/* Quick Status Card */}
        <div className="bg-white rounded-3xl p-5 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#2ECC71]/10 rounded-xl flex items-center justify-center">
                <Battery size={24} className="text-[#2ECC71]" />
              </div>
              <div>
                <p className="text-gray-500 text-sm">Tesla Model 3</p>
                <p className="text-[#0F172A] font-semibold text-lg">Battery Status</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-4xl font-bold text-[#2ECC71]">78%</p>
            </div>
          </div>
          
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#2ECC71] to-[#27AE60] rounded-full" style={{ width: '78%' }}></div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
            <div>
              <p className="text-gray-500 text-xs mb-1">Estimated Range</p>
              <p className="text-[#0F172A] font-semibold">279 miles</p>
            </div>
            <div>
              <p className="text-gray-500 text-xs mb-1">Last Charged</p>
              <p className="text-[#0F172A] font-semibold">2 hours ago</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex-1 -mt-12 px-6 pb-24 overflow-y-auto">
        {/* Nearby Station Preview Card */}
        <div className="bg-white rounded-3xl shadow-xl p-5 mb-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#0F172A] text-lg">Nearest Station</h2>
            <Badge className="bg-[#2ECC71] text-white hover:bg-[#2ECC71]">Available</Badge>
          </div>

          <div className="flex items-start gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#2ECC71] to-[#27AE60] rounded-2xl flex items-center justify-center shadow-lg shadow-[#2ECC71]/30">
              <Zap size={28} className="text-white" fill="white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-[#0F172A] mb-1">Downtown Charging Hub</h3>
              <div className="flex items-center gap-2 text-gray-500 text-sm mb-2">
                <MapPin size={14} />
                <span>1.2 km away</span>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1 text-[#1F6AE1]">
                  <Zap size={14} />
                  <span className="font-medium">150 kW</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                  <Clock size={14} />
                  <span className="font-medium">~25 min</span>
                </div>
              </div>
            </div>
          </div>

          <Button 
            variant="outline"
            onClick={onFindStation}
            className="w-full rounded-xl border-2 border-[#1F6AE1] text-[#1F6AE1] hover:bg-[#1F6AE1]/5"
          >
            <Navigation size={16} className="mr-2" />
            View on Map
          </Button>
        </div>

        {/* Recent Activity */}
        <div className="bg-gradient-to-br from-[#2ECC71]/10 to-[#1F6AE1]/10 rounded-3xl p-5 mb-6 border border-gray-200">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-[#2ECC71] rounded-xl flex items-center justify-center">
              <TrendingUp size={20} className="text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-[#0F172A]">Last Charging Session</h3>
              <p className="text-sm text-gray-600">Jan 24, 2026 • 2:45 PM</p>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0F172A]">42</p>
              <p className="text-xs text-gray-600">kWh</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0F172A]">28</p>
              <p className="text-xs text-gray-600">minutes</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0F172A]">$14.70</p>
              <p className="text-xs text-gray-600">cost</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            onClick={onFindStation}
            className="w-full h-14 rounded-2xl bg-[#1F6AE1] hover:bg-[#1654B8] text-white font-semibold shadow-lg shadow-[#1F6AE1]/30"
          >
            <MapPin className="mr-2" size={20} />
            Find Charging Station
          </Button>
          
          <Button 
            onClick={onStartCharging}
            className="w-full h-14 rounded-2xl bg-[#2ECC71] hover:bg-[#27AE60] text-white font-semibold shadow-lg shadow-[#2ECC71]/30"
          >
            <Zap className="mr-2" size={20} />
            Start Charging Now
            <ArrowRight className="ml-auto" size={20} />
          </Button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation active="home" onNavigate={onNavigate} />
    </div>
  );
}