import { ArrowLeft, Zap, Battery, Clock, TrendingUp, PauseCircle, StopCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useState, useEffect } from 'react';

interface ChargingInProgressScreenProps {
  onBack: () => void;
  onComplete: () => void;
  onFault?: (faultType: string) => void;
  systemStatus?: 'normal' | 'warning' | 'critical';
}

export function ChargingInProgressScreen({ onBack, onComplete, onFault, systemStatus = 'normal' }: ChargingInProgressScreenProps) {
  const [batteryPercent, setBatteryPercent] = useState(78);
  const [energyDelivered, setEnergyDelivered] = useState(12.4);
  const [timeRemaining, setTimeRemaining] = useState(18);
  const [isPaused, setIsPaused] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<'normal' | 'warning' | 'critical'>(systemStatus);
  
  // Status chip states
  const [alignmentStatus, setAlignmentStatus] = useState<'ok' | 'not-ok'>('ok');
  const [fodStatus, setFodStatus] = useState<'ok' | 'fault'>('ok');
  const [thermalStatus, setThermalStatus] = useState<'ok' | 'high'>('ok');

  // Simulate charging progress
  useEffect(() => {
    if (!isPaused && batteryPercent < 95) {
      const interval = setInterval(() => {
        setBatteryPercent(prev => Math.min(prev + 1, 95));
        setEnergyDelivered(prev => prev + 0.42);
        setTimeRemaining(prev => Math.max(prev - 1, 0));
      }, 2000);
      return () => clearInterval(interval);
    } else if (batteryPercent >= 95) {
      // Auto-complete when reaching 95%
      setTimeout(onComplete, 1000);
    }
  }, [isPaused, batteryPercent, onComplete]);

  // Simulate a fault scenario (for demo purposes)
  useEffect(() => {
    // Uncomment to test fault scenario:
    // setTimeout(() => {
    //   setCurrentStatus('warning');
    //   setAlignmentStatus('not-ok');
    // }, 10000);
  }, []);

  const chargingPower = 150; // kW
  const circumference = 2 * Math.PI * 140; // radius = 140
  const offset = circumference - (batteryPercent / 100) * circumference;

  const getStatusConfig = () => {
    switch (currentStatus) {
      case 'warning':
        return {
          bg: 'bg-[#FACC15]',
          text: 'Alignment issue detected',
          icon: AlertTriangle
        };
      case 'critical':
        return {
          bg: 'bg-[#EF4444]',
          text: 'Charging stopped – safety fault',
          icon: AlertTriangle
        };
      default:
        return {
          bg: 'bg-[#2ECC71]',
          text: 'Charging in progress',
          icon: CheckCircle2
        };
    }
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1e293b] px-6 pt-8 pb-12 safe-area-top">
        <button onClick={onBack} className="mb-6 text-white flex items-center gap-2">
          <ArrowLeft size={24} />
        </button>
        
        {/* Status Banner */}
        <div className={`${statusConfig.bg} rounded-2xl p-4 mb-4 shadow-lg`}>
          <div className="flex items-center gap-3">
            <StatusIcon size={24} className="text-white" />
            <p className="text-white font-semibold flex-1">{statusConfig.text}</p>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Charging</h1>
            <p className="text-gray-300">Tesla Model 3</p>
          </div>
          <div className={`px-4 py-2 rounded-full ${ 
            isPaused 
              ? 'bg-[#FACC15] text-[#0F172A]' 
              : 'bg-[#2ECC71] text-white'
          } font-semibold animate-pulse`}>
            {isPaused ? 'Paused' : 'Active'}
          </div>
        </div>

        {/* Status Chips */}
        <div className="flex gap-2 mt-4">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
            alignmentStatus === 'ok' 
              ? 'bg-[#2ECC71]/20 text-[#2ECC71] border border-[#2ECC71]/30' 
              : 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30'
          }`}>
            <div className={`w-2 h-2 rounded-full ${alignmentStatus === 'ok' ? 'bg-[#2ECC71]' : 'bg-[#EF4444]'}`}></div>
            Alignment: {alignmentStatus === 'ok' ? 'OK' : 'Not OK'}
          </div>
          
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
            fodStatus === 'ok' 
              ? 'bg-[#2ECC71]/20 text-[#2ECC71] border border-[#2ECC71]/30' 
              : 'bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/30'
          }`}>
            <div className={`w-2 h-2 rounded-full ${fodStatus === 'ok' ? 'bg-[#2ECC71]' : 'bg-[#EF4444]'}`}></div>
            FOD: {fodStatus === 'ok' ? 'OK' : 'Fault'}
          </div>
          
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
            thermalStatus === 'ok' 
              ? 'bg-[#2ECC71]/20 text-[#2ECC71] border border-[#2ECC71]/30' 
              : 'bg-[#FACC15]/20 text-[#FACC15] border border-[#FACC15]/30'
          }`}>
            <div className={`w-2 h-2 rounded-full ${thermalStatus === 'ok' ? 'bg-[#2ECC71]' : 'bg-[#FACC15]'}`}></div>
            Thermal: {thermalStatus === 'ok' ? 'OK' : 'High'}
          </div>
        </div>
      </div>

      {/* Large Animated Battery Ring */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 -mt-6">
        <div className="relative w-80 h-80 mb-8">
          {/* Animated SVG Ring */}
          <svg className="transform -rotate-90 w-full h-full" viewBox="0 0 300 300">
            {/* Background circle */}
            <circle
              cx="150"
              cy="150"
              r="140"
              stroke="#E5E7EB"
              strokeWidth="20"
              fill="none"
            />
            
            {/* Progress circle with gradient */}
            <defs>
              <linearGradient id="batteryGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2ECC71" />
                <stop offset="100%" stopColor="#27AE60" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>
            
            <circle
              cx="150"
              cy="150"
              r="140"
              stroke="url(#batteryGradient)"
              strokeWidth="20"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
              filter="url(#glow)"
              style={{
                animation: isPaused ? 'none' : 'rotate 2s linear infinite'
              }}
            />
          </svg>

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Battery size={48} className="text-[#2ECC71] mb-4" />
            <p className="text-7xl font-bold text-[#0F172A] mb-2">{batteryPercent}%</p>
            <p className="text-gray-500 font-medium">State of Charge</p>
          </div>

          {/* Animated energy particles */}
          {!isPaused && (
            <>
              <div className="absolute top-10 left-1/2 w-2 h-2 bg-[#2ECC71] rounded-full animate-ping"></div>
              <div className="absolute bottom-10 left-1/4 w-2 h-2 bg-[#1F6AE1] rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
              <div className="absolute top-1/2 right-10 w-2 h-2 bg-[#2ECC71] rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
            </>
          )}
        </div>

        {/* Charging Stats Grid */}
        <div className="w-full max-w-md grid grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-4 shadow-lg text-center border border-gray-100">
            <div className="w-12 h-12 bg-[#1F6AE1]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Zap size={24} className="text-[#1F6AE1]" />
            </div>
            <p className="text-2xl font-bold text-[#0F172A]">{chargingPower}</p>
            <p className="text-xs text-gray-500">kW Power</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg text-center border border-gray-100">
            <div className="w-12 h-12 bg-[#2ECC71]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
              <TrendingUp size={24} className="text-[#2ECC71]" />
            </div>
            <p className="text-2xl font-bold text-[#0F172A]">{energyDelivered.toFixed(1)}</p>
            <p className="text-xs text-gray-500">kWh Used</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-lg text-center border border-gray-100">
            <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-2">
              <Clock size={24} className="text-gray-600" />
            </div>
            <p className="text-2xl font-bold text-[#0F172A]">{timeRemaining}</p>
            <p className="text-xs text-gray-500">min left</p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="w-full max-w-md bg-gradient-to-br from-[#1F6AE1]/10 to-[#2ECC71]/10 rounded-2xl p-5 border border-[#1F6AE1]/20">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm text-gray-600 font-medium">Estimated Cost</p>
            <p className="text-2xl font-bold text-[#0F172A]">${(energyDelivered * 0.35).toFixed(2)}</p>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600 font-medium">Session Duration</p>
            <p className="text-lg font-semibold text-[#0F172A]">{Math.floor((95 - batteryPercent) * 0.5)} min</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 space-y-3">
        <Button
          onClick={() => setIsPaused(!isPaused)}
          variant="outline"
          className="w-full h-14 rounded-2xl border-2 border-[#1F6AE1] text-[#1F6AE1] hover:bg-[#1F6AE1]/5 font-semibold"
        >
          <PauseCircle className="mr-2" size={20} />
          {isPaused ? 'Resume Charging' : 'Pause Charging'}
        </Button>
        
        <Button
          onClick={onComplete}
          variant="outline"
          className="w-full h-14 rounded-2xl border-2 border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444]/5 font-semibold"
        >
          <StopCircle className="mr-2" size={20} />
          Stop Charging
        </Button>
      </div>

      <style>{`
        @keyframes rotate {
          0% { filter: drop-shadow(0 0 8px rgba(46, 204, 113, 0.6)); }
          50% { filter: drop-shadow(0 0 16px rgba(46, 204, 113, 0.8)); }
          100% { filter: drop-shadow(0 0 8px rgba(46, 204, 113, 0.6)); }
        }
      `}</style>
    </div>
  );
}