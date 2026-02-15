import { Calendar, MapPin, Zap, Clock, DollarSign, ChevronRight } from 'lucide-react';
import { BottomNavigation } from '@/app/components/BottomNavigation';
import { Badge } from '@/app/components/ui/badge';

interface ChargingHistoryScreenProps {
  onNavigate: (screen: string) => void;
}

export function ChargingHistoryScreen({ onNavigate }: ChargingHistoryScreenProps) {
  const sessions = [
    {
      id: 1,
      date: 'Jan 24, 2026',
      time: '2:45 PM',
      station: 'Downtown Hub',
      location: 'Slot 2',
      energy: 42,
      duration: 28,
      cost: 14.70,
      status: 'completed',
    },
    {
      id: 2,
      date: 'Jan 22, 2026',
      time: '10:15 AM',
      station: 'Westside Station',
      location: 'Slot 1',
      energy: 38,
      duration: 25,
      cost: 13.30,
      status: 'completed',
    },
    {
      id: 3,
      date: 'Jan 20, 2026',
      time: '4:30 PM',
      station: 'Airport Plaza',
      location: 'Slot 4',
      energy: 45,
      duration: 32,
      cost: 15.75,
      status: 'completed',
    },
    {
      id: 4,
      date: 'Jan 18, 2026',
      time: '8:00 AM',
      station: 'Shopping Mall',
      location: 'Slot 3',
      energy: 40,
      duration: 30,
      cost: 14.00,
      status: 'completed',
    },
    {
      id: 5,
      date: 'Jan 15, 2026',
      time: '6:20 PM',
      station: 'Downtown Hub',
      location: 'Slot 1',
      energy: 35,
      duration: 22,
      cost: 12.25,
      status: 'completed',
    },
  ];

  const totalEnergy = sessions.reduce((sum, session) => sum + session.energy, 0);
  const totalCost = sessions.reduce((sum, session) => sum + session.cost, 0);

  return (
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-blue-500 to-blue-600 px-6 pt-8 pb-16 safe-area-top">
        <h1 className="text-3xl font-bold text-white mb-2">Charging History</h1>
        <p className="text-blue-100 mb-6">Track all your charging sessions</p>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{sessions.length}</p>
            <p className="text-xs text-blue-100 mt-1">Sessions</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-white">{totalEnergy}</p>
            <p className="text-xs text-blue-100 mt-1">kWh Total</p>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-white">${totalCost.toFixed(2)}</p>
            <p className="text-xs text-blue-100 mt-1">Total Spent</p>
          </div>
        </div>
      </div>

      {/* Sessions List */}
      <div className="flex-1 -mt-6 px-6 pb-24 overflow-y-auto">
        <div className="space-y-4">
          {sessions.map((session) => (
            <button
              key={session.id}
              className="w-full bg-white rounded-2xl shadow-md hover:shadow-lg p-5 transition-all border border-gray-100"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">{session.station}</h3>
                    <Badge className="bg-green-100 text-green-700 hover:bg-green-100 text-xs">
                      {session.status}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <MapPin size={14} />
                    <span>{session.location}</span>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400" />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-3">
                <div className="text-center">
                  <Calendar size={16} className="text-gray-400 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-gray-900">{session.date}</p>
                  <p className="text-xs text-gray-500">{session.time}</p>
                </div>
                <div className="text-center">
                  <Zap size={16} className="text-blue-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-gray-900">{session.energy} kWh</p>
                  <p className="text-xs text-gray-500">Energy</p>
                </div>
                <div className="text-center">
                  <Clock size={16} className="text-purple-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-gray-900">{session.duration} min</p>
                  <p className="text-xs text-gray-500">Duration</p>
                </div>
                <div className="text-center">
                  <DollarSign size={16} className="text-green-500 mx-auto mb-1" />
                  <p className="text-xs font-semibold text-gray-900">${session.cost.toFixed(2)}</p>
                  <p className="text-xs text-gray-500">Cost</p>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Load More */}
        <button className="w-full mt-4 py-4 text-blue-600 font-semibold hover:text-blue-700">
          Load More Sessions
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation active="history" onNavigate={onNavigate} />
    </div>
  );
}
