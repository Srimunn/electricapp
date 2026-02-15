import { ArrowLeft, Zap, Battery, Clock, Pause, Square } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useState, useEffect } from 'react';

interface ChargingInProgressScreenProps {
  onBack: () => void;
  onComplete: () => void;
}

export function ChargingInProgressScreen({ onBack, onComplete }: ChargingInProgressScreenProps) {
  const [batteryPercent, setBatteryPercent] = useState(45);
  const [energyDelivered, setEnergyDelivered] = useState(23.5);
  const [timeRemaining, setTimeRemaining] = useState(18); // minutes
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!isPaused && batteryPercent < 100) {
      const interval = setInterval(() => {
        setBatteryPercent(prev => Math.min(prev + 1, 100));
        setEnergyDelivered(prev => prev + 0.5);
        setTimeRemaining(prev => Math.max(prev - 1, 0));
      }, 2000);

      return () => clearInterval(interval);
    } else if (batteryPercent >= 100) {
      setTimeout(onComplete, 1000);
    }
  }, [isPaused, batteryPercent, onComplete]);

  return (
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 safe-area-top">
        <button onClick={onBack} className="mb-6 text-gray-900">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Charging</h1>
        <p className="text-gray-500">Wireless charging in progress</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 flex flex-col items-center">
        {/* Large Battery Indicator */}
        <div className="relative w-64 h-64 mb-8">
          <svg className="w-64 h-64 transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="128"
              cy="128"
              r="112"
              stroke="#E5E7EB"
              strokeWidth="16"
              fill="none"
            />
            {/* Progress circle */}
            <circle
              cx="128"
              cy="128"
              r="112"
              stroke="url(#charging-gradient)"
              strokeWidth="16"
              fill="none"
              strokeDasharray={`${2 * Math.PI * 112}`}
              strokeDashoffset={`${2 * Math.PI * 112 * (1 - batteryPercent / 100)}`}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
            <defs>
              <linearGradient id="charging-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Center content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Battery size={48} className="text-blue-500 mb-2" />
            <span className="text-5xl font-bold text-gray-900">{batteryPercent}%</span>
            <span className="text-sm text-gray-500 mt-1">Battery Level</span>
          </div>

          {/* Animated charging indicator */}
          {!isPaused && (
            <div className="absolute top-4 right-4">
              <Zap size={32} className="text-green-500 animate-pulse" fill="#10B981" />
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="w-full max-w-md grid grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 text-center border border-blue-200">
            <Zap size={24} className="text-blue-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">150</p>
            <p className="text-xs text-gray-600">kW Power</p>
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 text-center border border-purple-200">
            <Battery size={24} className="text-purple-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{energyDelivered.toFixed(1)}</p>
            <p className="text-xs text-gray-600">kWh Delivered</p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 text-center border border-green-200">
            <Clock size={24} className="text-green-600 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">{timeRemaining}</p>
            <p className="text-xs text-gray-600">min Left</p>
          </div>
        </div>

        {/* Session Info */}
        <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6 border border-gray-100 mb-6">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Station</span>
              <span className="font-semibold text-gray-900">Downtown Hub - Slot 2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Rate</span>
              <span className="font-semibold text-gray-900">$0.35/kWh</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
              <span className="text-gray-600">Current Cost</span>
              <span className="font-semibold text-blue-600 text-lg">
                ${(energyDelivered * 0.35).toFixed(2)}
              </span>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        {isPaused ? (
          <div className="bg-orange-100 text-orange-800 px-6 py-3 rounded-full font-semibold mb-6">
            ⏸ Charging Paused
          </div>
        ) : (
          <div className="bg-green-100 text-green-800 px-6 py-3 rounded-full font-semibold mb-6 animate-pulse">
            ⚡ Actively Charging
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 grid grid-cols-2 gap-4">
        <Button
          onClick={() => setIsPaused(!isPaused)}
          variant="outline"
          className="h-14 rounded-2xl border-2 border-orange-500 text-orange-600 font-semibold hover:bg-orange-50"
        >
          <Pause className="mr-2" size={20} />
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
        <Button
          onClick={onComplete}
          className="h-14 rounded-2xl bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold shadow-lg shadow-red-500/30"
        >
          <Square className="mr-2" size={20} />
          Stop
        </Button>
      </div>
    </div>
  );
}
