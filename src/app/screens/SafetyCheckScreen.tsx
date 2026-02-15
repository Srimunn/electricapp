import { ArrowLeft, Shield, AlertTriangle, Thermometer, Radio, CheckCircle2 } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Progress } from '@/app/components/ui/progress';
import { useState, useEffect } from 'react';

interface SafetyCheckScreenProps {
  onBack: () => void;
  onProceed: () => void;
}

export function SafetyCheckScreen({ onBack, onProceed }: SafetyCheckScreenProps) {
  const [progress, setProgress] = useState(0);
  const [currentCheck, setCurrentCheck] = useState(0);

  const checks = [
    { 
      id: 1, 
      name: 'Foreign Object Detection', 
      icon: AlertTriangle, 
      status: 'checking',
      description: 'Scanning charging area...'
    },
    { 
      id: 2, 
      name: 'Thermal Status', 
      icon: Thermometer, 
      status: 'checking',
      description: 'Monitoring temperature...'
    },
    { 
      id: 3, 
      name: 'Proximity Sensors', 
      icon: Radio, 
      status: 'checking',
      description: 'Verifying alignment...'
    },
  ];

  const [checkStatuses, setCheckStatuses] = useState(checks);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const checkInterval = setInterval(() => {
      if (currentCheck < checks.length) {
        setCheckStatuses(prev => 
          prev.map((check, index) => 
            index === currentCheck 
              ? { ...check, status: 'ok', description: 'Check passed ✓' }
              : check
          )
        );
        setCurrentCheck(prev => prev + 1);
      }
    }, 2000);

    return () => clearInterval(checkInterval);
  }, [currentCheck, checks.length]);

  const allChecksComplete = currentCheck >= checks.length;

  return (
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 safe-area-top">
        <button onClick={onBack} className="mb-6 text-gray-900">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Safety Check</h1>
        <p className="text-gray-500">Verifying charging safety systems</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 space-y-6">
        {/* Progress Circle */}
        <div className="flex items-center justify-center py-8">
          <div className="relative w-48 h-48">
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#E5E7EB"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="url(#gradient)"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 88}`}
                strokeDashoffset={`${2 * Math.PI * 88 * (1 - progress / 100)}`}
                strokeLinecap="round"
                className="transition-all duration-300"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <Shield size={48} className={`mb-2 ${allChecksComplete ? 'text-green-500' : 'text-blue-500'}`} />
              <span className="text-3xl font-bold text-gray-900">{Math.round(progress)}%</span>
              <span className="text-sm text-gray-500">
                {allChecksComplete ? 'Complete' : 'Scanning...'}
              </span>
            </div>
          </div>
        </div>

        {/* Check List */}
        <div className="space-y-3">
          {checkStatuses.map((check, index) => {
            const Icon = check.icon;
            const isComplete = check.status === 'ok';
            const isActive = index === currentCheck && !isComplete;

            return (
              <div
                key={check.id}
                className={`rounded-2xl p-4 border-2 transition-all ${
                  isComplete
                    ? 'bg-green-50 border-green-200'
                    : isActive
                    ? 'bg-blue-50 border-blue-200 animate-pulse'
                    : 'bg-white border-gray-200'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    isComplete
                      ? 'bg-green-500'
                      : isActive
                      ? 'bg-blue-500'
                      : 'bg-gray-200'
                  }`}>
                    {isComplete ? (
                      <CheckCircle2 size={24} className="text-white" />
                    ) : (
                      <Icon size={24} className={isActive ? 'text-white' : 'text-gray-400'} />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold ${
                      isComplete ? 'text-green-900' : isActive ? 'text-blue-900' : 'text-gray-900'
                    }`}>
                      {check.name}
                    </h3>
                    <p className={`text-sm ${
                      isComplete ? 'text-green-600' : isActive ? 'text-blue-600' : 'text-gray-500'
                    }`}>
                      {check.description}
                    </p>
                  </div>
                  {isComplete && (
                    <span className="text-green-600 font-semibold">OK</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Box */}
        {allChecksComplete && (
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-4 text-white">
            <div className="flex items-start gap-3">
              <CheckCircle2 size={24} className="flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold mb-1">All Systems Ready</h4>
                <p className="text-sm text-green-100">
                  All safety checks have passed. Your vehicle is ready to begin wireless charging.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Proceed Button */}
      <div className="px-6 pb-8">
        <Button
          onClick={onProceed}
          disabled={!allChecksComplete}
          className={`w-full h-14 rounded-2xl font-semibold shadow-lg transition-all ${
            allChecksComplete
              ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-green-500/30'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {allChecksComplete ? 'Proceed to Charging' : 'Running Safety Checks...'}
        </Button>
      </div>
    </div>
  );
}
