import { ArrowLeft, MapPin, Clock, Zap } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { useEffect, useState } from 'react';

interface ReservationScreenProps {
  onBack: () => void;
  onStartCharging: () => void;
}

export function ReservationScreen({ onBack, onStartCharging }: ReservationScreenProps) {
  const [timeRemaining, setTimeRemaining] = useState(900); // 15 minutes in seconds

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(timeRemaining / 60);
  const seconds = timeRemaining % 60;

  return (
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 safe-area-top">
        <button onClick={onBack} className="mb-6 text-gray-900">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Reservation</h1>
        <p className="text-gray-500">Your slot is reserved</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 space-y-6">
        {/* Timer Card */}
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl shadow-xl p-8 text-center">
          <div className="flex items-center justify-center gap-2 text-blue-100 mb-4">
            <Clock size={20} />
            <span className="text-sm font-medium">Time Remaining</span>
          </div>
          <div className="text-6xl font-bold text-white mb-2">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </div>
          <p className="text-blue-100 text-sm">
            Please arrive before timer expires
          </p>
        </div>

        {/* Station Preview */}
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h3 className="font-semibold text-gray-900 text-lg">Downtown Charging Hub</h3>
                <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
                  Slot 2
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin size={16} />
                <span>123 Main Street, Downtown</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
            <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-blue-600 mb-1">
                <Zap size={16} />
                <span className="font-semibold">150 kW</span>
              </div>
              <p className="text-xs text-gray-500">Power</p>
            </div>
            <div className="text-center p-3 bg-gradient-to-br from-green-50 to-green-100 rounded-xl">
              <div className="flex items-center justify-center gap-1 text-green-600 mb-1">
                <span className="font-semibold">$0.35/kWh</span>
              </div>
              <p className="text-xs text-gray-500">Rate</p>
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <h4 className="font-semibold text-blue-900 mb-2">Next Steps:</h4>
          <ol className="space-y-2 text-sm text-blue-900">
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">1</span>
              <span>Drive to the charging station</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">2</span>
              <span>Navigate to Slot 2</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="flex-shrink-0 w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-xs">3</span>
              <span>Follow parking alignment assistance</span>
            </li>
          </ol>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 space-y-3">
        <Button
          onClick={onStartCharging}
          className="w-full h-14 rounded-2xl bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-semibold shadow-lg shadow-green-500/30"
        >
          I've Arrived - Start Charging
        </Button>
        <Button
          variant="outline"
          className="w-full h-14 rounded-2xl border-2 border-red-500 text-red-600 font-semibold hover:bg-red-50"
        >
          Cancel Reservation
        </Button>
      </div>
    </div>
  );
}
