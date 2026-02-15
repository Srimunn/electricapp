import { CheckCircle2, Battery, Zap, Clock, DollarSign, ArrowRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

interface ChargingCompletedScreenProps {
  onProceedToPayment: () => void;
}

export function ChargingCompletedScreen({ onProceedToPayment }: ChargingCompletedScreenProps) {
  return (
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Success Header */}
      <div className="bg-gradient-to-br from-green-500 to-green-600 px-6 pt-16 pb-24 safe-area-top text-center">
        <div className="flex justify-center mb-6">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle2 size={64} className="text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2">Charging Complete!</h1>
        <p className="text-green-100">Your vehicle is fully charged</p>
      </div>

      {/* Content Card */}
      <div className="flex-1 -mt-16 px-6">
        <div className="bg-white rounded-3xl shadow-2xl p-6 mb-6">
          {/* Summary Title */}
          <h2 className="text-xl font-bold text-gray-900 mb-6">Session Summary</h2>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4 border border-blue-200">
              <div className="flex items-center gap-2 text-blue-600 mb-2">
                <Battery size={20} />
                <span className="text-sm font-medium">Final Battery</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">100%</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-4 border border-purple-200">
              <div className="flex items-center gap-2 text-purple-600 mb-2">
                <Zap size={20} />
                <span className="text-sm font-medium">Energy Added</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">42 kWh</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4 border border-green-200">
              <div className="flex items-center gap-2 text-green-600 mb-2">
                <Clock size={20} />
                <span className="text-sm font-medium">Duration</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">28 min</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4 border border-orange-200">
              <div className="flex items-center gap-2 text-orange-600 mb-2">
                <DollarSign size={20} />
                <span className="text-sm font-medium">Total Cost</span>
              </div>
              <p className="text-3xl font-bold text-gray-900">$14.70</p>
            </div>
          </div>

          {/* Session Details */}
          <div className="space-y-3 pt-6 border-t border-gray-100">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Station</span>
              <span className="font-semibold text-gray-900">Downtown Hub - Slot 2</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Date & Time</span>
              <span className="font-semibold text-gray-900">Jan 24, 2026 • 2:45 PM</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Charging Power</span>
              <span className="font-semibold text-gray-900">150 kW</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Rate</span>
              <span className="font-semibold text-gray-900">$0.35/kWh</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-100">
              <span className="text-gray-900 font-semibold">Amount Due</span>
              <span className="text-blue-600 font-bold text-xl">$14.70</span>
            </div>
          </div>

          {/* Environmental Impact */}
          <div className="mt-6 bg-green-50 rounded-2xl p-4 border border-green-100">
            <div className="flex items-start gap-3">
              <div className="text-2xl">🌱</div>
              <div className="flex-1">
                <h4 className="font-semibold text-green-900 mb-1">Environmental Impact</h4>
                <p className="text-sm text-green-700">
                  You saved approximately 8.4 kg of CO₂ emissions by using wireless charging with renewable energy.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pb-8">
          <Button
            onClick={onProceedToPayment}
            className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30"
          >
            Proceed to Payment
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>
    </div>
  );
}
