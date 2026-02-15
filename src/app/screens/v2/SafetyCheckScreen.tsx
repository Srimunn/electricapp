import { ArrowLeft, Shield, CheckCircle2, AlertCircle, Zap, Car, Eye, Radio } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useState, useEffect } from 'react';

interface SafetyCheckScreenProps {
  onBack: () => void;
  onComplete: () => void;
}

export function SafetyCheckScreen({ onBack, onComplete }: SafetyCheckScreenProps) {
  const [checkProgress, setCheckProgress] = useState(0);
  const [completedChecks, setCompletedChecks] = useState<number[]>([]);

  const safetyChecks = [
    { id: 1, label: 'Vehicle Position Verified', icon: Car, status: 'checking' },
    { id: 2, label: 'Wireless Connection Established', icon: Radio, status: 'pending' },
    { id: 3, label: 'Battery Temperature Normal', icon: Zap, status: 'pending' },
    { id: 4, label: 'Area Surveillance Active', icon: Eye, status: 'pending' },
    { id: 5, label: 'Safety Systems Ready', icon: Shield, status: 'pending' },
  ];

  useEffect(() => {
    if (checkProgress < safetyChecks.length) {
      const timer = setTimeout(() => {
        setCompletedChecks([...completedChecks, checkProgress]);
        setCheckProgress(checkProgress + 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [checkProgress, safetyChecks.length, completedChecks]);

  const allChecksComplete = checkProgress >= safetyChecks.length;

  return (
    <div className="h-screen bg-gradient-to-b from-[#0F172A] to-[#1e293b] flex flex-col text-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 safe-area-top">
        <button onClick={onBack} className="mb-6 text-white flex items-center gap-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold mb-2">Safety Check</h1>
        <p className="text-gray-300">Verifying all systems before charging</p>
      </div>

      {/* Safety Shield Animation */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="relative mb-12">
          {/* Shield with pulsing effect */}
          <div className={`relative transition-all duration-500 ${allChecksComplete ? 'scale-110' : ''}`}>
            <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 transition-all ${
              allChecksComplete 
                ? 'bg-[#2ECC71] border-[#2ECC71] shadow-2xl shadow-[#2ECC71]/50' 
                : 'bg-white/10 border-white/20 backdrop-blur-md'
            }`}>
              {allChecksComplete ? (
                <CheckCircle2 size={64} className="text-white" strokeWidth={2.5} />
              ) : (
                <Shield size={64} className="text-white" strokeWidth={2} />
              )}
            </div>
            
            {/* Animated rings */}
            {!allChecksComplete && (
              <>
                <div className="absolute inset-0 w-32 h-32 border-4 border-[#1F6AE1] rounded-full animate-ping opacity-20"></div>
                <div className="absolute inset-0 w-32 h-32 border-4 border-[#2ECC71] rounded-full animate-pulse opacity-30"></div>
              </>
            )}
          </div>

          {/* Progress percentage */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center w-full">
            <p className="text-5xl font-bold text-white mb-1">
              {Math.round((checkProgress / safetyChecks.length) * 100)}%
            </p>
            <p className="text-gray-300 text-sm">
              {allChecksComplete ? 'All Systems Ready' : 'Checking Systems...'}
            </p>
          </div>
        </div>

        {/* Safety Checks List */}
        <div className="w-full max-w-md mt-20 space-y-3">
          {safetyChecks.map((check, index) => {
            const Icon = check.icon;
            const isCompleted = completedChecks.includes(index);
            const isChecking = checkProgress === index;
            const isPending = index > checkProgress;

            return (
              <div
                key={check.id}
                className={`flex items-center gap-4 p-4 rounded-2xl transition-all ${
                  isCompleted
                    ? 'bg-[#2ECC71]/20 border-2 border-[#2ECC71]'
                    : isChecking
                    ? 'bg-[#1F6AE1]/20 border-2 border-[#1F6AE1] animate-pulse'
                    : 'bg-white/5 border-2 border-white/10'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  isCompleted
                    ? 'bg-[#2ECC71]'
                    : isChecking
                    ? 'bg-[#1F6AE1]'
                    : 'bg-white/10'
                }`}>
                  {isCompleted ? (
                    <CheckCircle2 size={24} className="text-white" />
                  ) : isChecking ? (
                    <Icon size={24} className="text-white animate-pulse" />
                  ) : (
                    <Icon size={24} className="text-white/50" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${
                    isCompleted ? 'text-white' : isPending ? 'text-gray-400' : 'text-white'
                  }`}>
                    {check.label}
                  </p>
                  {isChecking && (
                    <p className="text-sm text-[#1F6AE1]">Verifying...</p>
                  )}
                  {isCompleted && (
                    <p className="text-sm text-[#2ECC71]">Verified ✓</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Action Button */}
      <div className="px-6 pb-8">
        <Button
          onClick={onComplete}
          disabled={!allChecksComplete}
          className={`w-full h-14 rounded-2xl font-semibold shadow-lg transition-all ${
            allChecksComplete
              ? 'bg-[#2ECC71] hover:bg-[#27AE60] text-white shadow-[#2ECC71]/30'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          {allChecksComplete ? 'Begin Charging' : 'Running Safety Checks...'}
        </Button>
      </div>
    </div>
  );
}
