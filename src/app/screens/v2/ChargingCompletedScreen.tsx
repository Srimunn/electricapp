import { CheckCircle2, Zap, Battery, Clock, DollarSign, ArrowRight, Download, XCircle, AlertTriangle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useEffect, useState } from 'react';

type SessionEndStatus = 'completed' | 'interrupted' | 'failed';

interface ChargingCompletedScreenProps {
  onViewBill: () => void;
  onHome: () => void;
  endStatus?: SessionEndStatus;
  failureReason?: string;
}

export function ChargingCompletedScreen({ 
  onViewBill, 
  onHome, 
  endStatus = 'completed',
  failureReason 
}: ChargingCompletedScreenProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowSuccess(true), 300);
  }, []);

  const sessionData = {
    finalSOC: endStatus === 'completed' ? 95 : 82,
    energyDelivered: endStatus === 'completed' ? 24.8 : 18.5,
    duration: endStatus === 'completed' ? 28 : 22,
    cost: endStatus === 'completed' ? 8.68 : 6.48,
    startTime: '2:45 PM',
    endTime: '3:13 PM',
    location: 'Downtown Charging Hub',
  };

  const getStatusConfig = () => {
    switch (endStatus) {
      case 'completed':
        return {
          bg: 'from-[#2ECC71] via-[#2ECC71] to-[#27AE60]',
          icon: CheckCircle2,
          title: 'Charging Complete!',
          subtitle: 'Your vehicle is ready to go',
          badgeBg: 'bg-[#2ECC71]',
          badgeText: 'Completed'
        };
      case 'interrupted':
        return {
          bg: 'from-[#FACC15] via-[#FACC15] to-[#F59E0B]',
          icon: AlertTriangle,
          title: 'Charging Interrupted',
          subtitle: 'Session ended early',
          badgeBg: 'bg-[#FACC15]',
          badgeText: 'Interrupted'
        };
      case 'failed':
        return {
          bg: 'from-[#EF4444] via-[#EF4444] to-[#DC2626]',
          icon: XCircle,
          title: 'Charging Failed',
          subtitle: 'Session could not be completed',
          badgeBg: 'bg-[#EF4444]',
          badgeText: 'Failed'
        };
    }
  };

  const statusConfig = getStatusConfig();
  const StatusIcon = statusConfig.icon;

  return (
    <div className={`h-screen bg-gradient-to-br ${statusConfig.bg} flex flex-col text-white overflow-hidden`}>
      {/* Success Animation */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Animated Success Icon */}
        <div className={`relative mb-8 transition-all duration-1000 ${
          showSuccess ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
        }`}>
          <div className="relative">
            {/* Main success circle */}
            <div className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-2xl">
              <StatusIcon size={96} className={`${
                endStatus === 'completed' ? 'text-[#2ECC71]' :
                endStatus === 'interrupted' ? 'text-[#FACC15]' :
                'text-[#EF4444]'
              }`} strokeWidth={2.5} />
            </div>
            
            {/* Animated rings */}
            <div className="absolute inset-0 w-40 h-40 border-4 border-white rounded-full animate-ping opacity-20"></div>
            <div className="absolute -inset-4 w-48 h-48 border-4 border-white/30 rounded-full animate-pulse"></div>
          </div>

          {/* Confetti particles - only for completed */}
          {endStatus === 'completed' && (
            <>
              <div className="absolute -top-10 -left-10 w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="absolute -top-5 -right-8 w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="absolute -bottom-8 -left-5 w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              <div className="absolute -bottom-10 -right-10 w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '450ms' }}></div>
            </>
          )}
        </div>

        {/* Success Message */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-3">{statusConfig.title}</h1>
          <p className="text-xl text-white/90">{statusConfig.subtitle}</p>
        </div>

        {/* Session Summary Card */}
        <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-2xl">
          {/* End Status Badge */}
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#0F172A]">Session Summary</h2>
            <div className={`${statusConfig.badgeBg} text-white px-4 py-1.5 rounded-full text-sm font-semibold`}>
              {statusConfig.badgeText}
            </div>
          </div>
          
          {/* Failure Reason - only show if not completed */}
          {endStatus !== 'completed' && failureReason && (
            <div className={`${
              endStatus === 'interrupted' ? 'bg-[#FACC15]/10 border-[#FACC15]/30' : 'bg-[#EF4444]/10 border-[#EF4444]/30'
            } border rounded-2xl p-4 mb-6`}>
              <p className="text-sm font-semibold text-[#0F172A] mb-1">Reason for stop</p>
              <p className="text-sm text-gray-600">{failureReason}</p>
            </div>
          )}

          {/* Final Battery Status */}
          <div className="bg-gradient-to-br from-[#2ECC71]/20 to-[#2ECC71]/10 rounded-2xl p-5 mb-6 border border-[#2ECC71]/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 bg-[#2ECC71] rounded-xl flex items-center justify-center shadow-lg shadow-[#2ECC71]/30">
                  <Battery size={28} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Final Battery Level</p>
                  <p className="text-3xl font-bold text-[#0F172A]">{sessionData.finalSOC}%</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Charged</p>
                <p className="text-2xl font-bold text-[#2ECC71]">+17%</p>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-gray-50 rounded-2xl p-4 text-center">
              <div className="w-12 h-12 bg-[#1F6AE1]/10 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Zap size={24} className="text-[#1F6AE1]" />
              </div>
              <p className="text-2xl font-bold text-[#0F172A]">{sessionData.energyDelivered}</p>
              <p className="text-xs text-gray-500">kWh Delivered</p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-4 text-center">
              <div className="w-12 h-12 bg-gray-200 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Clock size={24} className="text-gray-600" />
              </div>
              <p className="text-2xl font-bold text-[#0F172A]">{sessionData.duration}</p>
              <p className="text-xs text-gray-500">minutes</p>
            </div>
          </div>

          {/* Session Details */}
          <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">Location</p>
              <p className="text-sm font-semibold text-[#0F172A]">{sessionData.location}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">Start Time</p>
              <p className="text-sm font-semibold text-[#0F172A]">{sessionData.startTime}</p>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">End Time</p>
              <p className="text-sm font-semibold text-[#0F172A]">{sessionData.endTime}</p>
            </div>
          </div>

          {/* Total Cost */}
          <div className="bg-gradient-to-br from-[#1F6AE1]/10 to-[#1F6AE1]/5 rounded-2xl p-5 border border-[#1F6AE1]/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#1F6AE1] rounded-xl flex items-center justify-center shadow-lg">
                  <DollarSign size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Total Amount</p>
                  <p className="text-3xl font-bold text-[#0F172A]">${sessionData.cost.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 space-y-3">
        <Button
          onClick={onViewBill}
          className="w-full h-14 rounded-2xl bg-white text-[#2ECC71] hover:bg-gray-100 font-semibold shadow-lg"
        >
          View Bill & Pay
          <ArrowRight className="ml-2" size={20} />
        </Button>
        
        <Button
          onClick={onHome}
          variant="outline"
          className="w-full h-14 rounded-2xl border-2 border-white text-white hover:bg-white/10 font-semibold"
        >
          Return to Home
        </Button>
      </div>
    </div>
  );
}