import { Clock, Zap, MapPin, Calendar, DollarSign, Battery, ChevronRight, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { BottomNavigation } from '@/app/components/BottomNavigation';
import { Badge } from '@/app/components/ui/badge';

type SessionStatus = 'completed' | 'interrupted' | 'failed';

interface ChargingSession {
  id: number;
  date: string;
  location: string;
  energyDelivered: number;
  duration: number;
  cost: number;
  startSOC: number;
  endSOC: number;
  status: SessionStatus;
  failureReason?: string;
}

interface ChargingHistoryScreenProps {
  onNavigate: (screen: string) => void;
  onSessionSelect?: (session: ChargingSession) => void;
}

export function ChargingHistoryScreen({ onNavigate, onSessionSelect }: ChargingHistoryScreenProps) {
  const chargingSessions: ChargingSession[] = [
    {
      id: 1,
      date: 'Today, 2:45 PM',
      location: 'Downtown Charging Hub',
      energyDelivered: 24.8,
      duration: 28,
      cost: 9.37,
      startSOC: 78,
      endSOC: 95,
      status: 'completed',
    },
    {
      id: 2,
      date: 'Yesterday, 4:20 PM',
      location: 'Central Mall Station',
      energyDelivered: 18.5,
      duration: 22,
      cost: 6.48,
      startSOC: 65,
      endSOC: 82,
      status: 'interrupted',
      failureReason: 'Stopped due to misalignment',
    },
    {
      id: 3,
      date: 'Jan 24, 11:30 AM',
      location: 'Tech Park Charging Point',
      energyDelivered: 42.5,
      duration: 45,
      cost: 15.88,
      startSOC: 45,
      endSOC: 92,
      status: 'completed',
    },
    {
      id: 4,
      date: 'Jan 23, 6:15 PM',
      location: 'Airport Fast Charge',
      energyDelivered: 12.3,
      duration: 15,
      cost: 4.31,
      startSOC: 42,
      endSOC: 58,
      status: 'failed',
      failureReason: 'Over-temperature warning',
    },
    {
      id: 5,
      date: 'Jan 22, 9:00 AM',
      location: 'Downtown Charging Hub',
      energyDelivered: 35.7,
      duration: 38,
      cost: 12.50,
      startSOC: 55,
      endSOC: 98,
      status: 'completed',
    },
  ];

  const totalStats = {
    totalSessions: 47,
    totalEnergy: 1843,
    totalCost: 628.45,
    averageSession: 39.2,
  };

  const getStatusBadge = (status: SessionStatus) => {
    switch (status) {
      case 'completed':
        return {
          icon: CheckCircle2,
          bg: 'bg-[#2ECC71]',
          text: 'Completed'
        };
      case 'interrupted':
        return {
          icon: AlertTriangle,
          bg: 'bg-[#FACC15]',
          text: 'Interrupted'
        };
      case 'failed':
        return {
          icon: XCircle,
          bg: 'bg-[#EF4444]',
          text: 'Failed'
        };
    }
  };

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1e293b] px-6 pt-12 pb-20 safe-area-top">
        <h1 className="text-3xl font-bold text-white mb-6">Charging History</h1>

        {/* Stats Summary */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <p className="text-gray-300 text-sm mb-1">Total Sessions</p>
            <p className="text-3xl font-bold text-white">{totalStats.totalSessions}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
            <p className="text-gray-300 text-sm mb-1">Total Energy</p>
            <p className="text-3xl font-bold text-white">{totalStats.totalEnergy}</p>
            <p className="text-xs text-gray-400">kWh</p>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 -mt-12 px-6 pb-24 overflow-y-auto">
        {/* Month Stats Card */}
        <div className="bg-gradient-to-br from-[#2ECC71]/10 to-[#1F6AE1]/10 rounded-3xl p-5 mb-6 border border-gray-200">
          <h3 className="font-semibold text-[#0F172A] mb-3 flex items-center gap-2">
            <Calendar size={20} className="text-[#1F6AE1]" />
            This Month Summary
          </h3>
          <div className="grid grid-cols-3 gap-3">
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0F172A]">12</p>
              <p className="text-xs text-gray-600">Sessions</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0F172A]">284</p>
              <p className="text-xs text-gray-600">kWh</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-[#0F172A]">$98</p>
              <p className="text-xs text-gray-600">Spent</p>
            </div>
          </div>
        </div>

        {/* Sessions List */}
        <div className="space-y-4">
          {chargingSessions.map((session) => {
            const statusBadge = getStatusBadge(session.status);
            const StatusIcon = statusBadge.icon;
            
            return (
              <button
                key={session.id}
                onClick={() => onSessionSelect?.(session)}
                className="w-full bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all border border-gray-100 text-left"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin size={16} className="text-[#1F6AE1]" />
                      <h3 className="font-semibold text-[#0F172A]">{session.location}</h3>
                    </div>
                    <p className="text-sm text-gray-500 flex items-center gap-1">
                      <Clock size={14} />
                      {session.date}
                    </p>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </div>

                {/* Battery Progress */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-2">
                    <Battery size={20} className="text-gray-400" />
                    <span className="text-sm font-semibold text-[#0F172A]">{session.startSOC}%</span>
                  </div>
                  <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#1F6AE1] to-[#2ECC71] rounded-full"
                      style={{ width: `${((session.endSOC - session.startSOC) / (100 - session.startSOC)) * 100}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-[#2ECC71]">{session.endSOC}%</span>
                    <Battery size={20} className="text-[#2ECC71]" />
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                  <div className="bg-[#2ECC71]/5 rounded-xl p-3 text-center border border-[#2ECC71]/20">
                    <Zap size={16} className="text-[#2ECC71] mx-auto mb-1" />
                    <p className="text-sm font-bold text-[#0F172A]">{session.energyDelivered}</p>
                    <p className="text-xs text-gray-500">kWh</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-center border border-gray-200">
                    <Clock size={16} className="text-gray-600 mx-auto mb-1" />
                    <p className="text-sm font-bold text-[#0F172A]">{session.duration}</p>
                    <p className="text-xs text-gray-500">min</p>
                  </div>
                  <div className="bg-[#1F6AE1]/5 rounded-xl p-3 text-center border border-[#1F6AE1]/20">
                    <DollarSign size={16} className="text-[#1F6AE1] mx-auto mb-1" />
                    <p className="text-sm font-bold text-[#0F172A]">${session.cost.toFixed(2)}</p>
                    <p className="text-xs text-gray-500">Cost</p>
                  </div>
                </div>

                {/* Status Badge and Failure Reason */}
                <div className="pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <div className={`${statusBadge.bg} text-white px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5`}>
                      <StatusIcon size={14} />
                      {statusBadge.text}
                    </div>
                    {session.failureReason && (
                      <p className="text-xs text-gray-500 italic">{session.failureReason}</p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Load More */}
        <button className="w-full mt-6 py-3 text-[#1F6AE1] font-semibold text-sm">
          Load More Sessions
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation active="history" onNavigate={onNavigate} />
    </div>
  );
}