import { ArrowLeft, Shield, CheckCircle2, XCircle, AlertTriangle, Thermometer, Radio, Eye } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useState, useEffect } from 'react';

interface SafetyCheck {
  id: string;
  label: string;
  icon: typeof Shield;
  status: 'pending' | 'checking' | 'passed' | 'failed';
  failureType?: string;
}

interface SafetyCheckScanResultScreenProps {
  onBack: () => void;
  onStartCharging: () => void;
  onTroubleshoot: (faultType: string) => void;
  simulateFailure?: boolean;
}

export function SafetyCheckScanResultScreen({ 
  onBack, 
  onStartCharging, 
  onTroubleshoot,
  simulateFailure = false 
}: SafetyCheckScanResultScreenProps) {
  const [checkProgress, setCheckProgress] = useState(0);
  const [checks, setChecks] = useState<SafetyCheck[]>([
    { id: 'fod', label: 'Foreign Object Detection (FOD)', icon: Eye, status: 'pending' },
    { id: 'thermal', label: 'Thermal Status', icon: Thermometer, status: 'pending' },
    { id: 'proximity', label: 'Proximity / Collision Check', icon: Radio, status: 'pending' },
  ]);

  useEffect(() => {
    if (checkProgress < checks.length) {
      const timer = setTimeout(() => {
        setChecks(prev => prev.map((check, index) => {
          if (index === checkProgress) {
            // Simulate a failure on the second check if simulateFailure is true
            const shouldFail = simulateFailure && index === 1;
            return {
              ...check,
              status: shouldFail ? 'failed' : 'passed',
              failureType: shouldFail ? 'over-temperature' : undefined
            };
          }
          return check;
        }));
        setCheckProgress(checkProgress + 1);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [checkProgress, checks.length, simulateFailure]);

  // Update checking status
  useEffect(() => {
    if (checkProgress < checks.length) {
      setChecks(prev => prev.map((check, index) => ({
        ...check,
        status: index === checkProgress ? 'checking' : check.status
      })));
    }
  }, [checkProgress, checks.length]);

  const allChecksComplete = checkProgress >= checks.length;
  const hasFailures = checks.some(check => check.status === 'failed');
  const failedCheck = checks.find(check => check.status === 'failed');

  return (
    <div className="h-screen bg-gradient-to-b from-[#0F172A] to-[#1e293b] flex flex-col text-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 safe-area-top">
        <button onClick={onBack} className="mb-6 text-white flex items-center gap-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold mb-2">Running Safety Checks</h1>
        <p className="text-gray-300">Verifying system readiness before charging</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* Status Icon */}
        <div className="relative mb-12">
          <div className={`relative transition-all duration-500 ${
            allChecksComplete ? 'scale-110' : ''
          }`}>
            <div className={`w-32 h-32 rounded-full flex items-center justify-center border-4 transition-all ${
              allChecksComplete && !hasFailures
                ? 'bg-[#2ECC71] border-[#2ECC71] shadow-2xl shadow-[#2ECC71]/50'
                : allChecksComplete && hasFailures
                ? 'bg-[#EF4444] border-[#EF4444] shadow-2xl shadow-[#EF4444]/50'
                : 'bg-white/10 border-white/20 backdrop-blur-md'
            }`}>
              {allChecksComplete && !hasFailures ? (
                <CheckCircle2 size={64} className="text-white" strokeWidth={2.5} />
              ) : allChecksComplete && hasFailures ? (
                <XCircle size={64} className="text-white" strokeWidth={2.5} />
              ) : (
                <Shield size={64} className="text-white animate-pulse" strokeWidth={2} />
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

          {/* Status Text */}
          <div className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 text-center w-full">
            <p className="text-5xl font-bold text-white mb-1">
              {Math.round((checkProgress / checks.length) * 100)}%
            </p>
            <p className="text-gray-300 text-sm">
              {!allChecksComplete && 'Scanning...'}
              {allChecksComplete && !hasFailures && 'All Systems Ready'}
              {allChecksComplete && hasFailures && 'Safety Check Failed'}
            </p>
          </div>
        </div>

        {/* Checks List */}
        <div className="w-full max-w-md mt-20 space-y-4">
          {checks.map((check) => {
            const Icon = check.icon;
            const isPending = check.status === 'pending';
            const isChecking = check.status === 'checking';
            const isPassed = check.status === 'passed';
            const isFailed = check.status === 'failed';

            return (
              <div
                key={check.id}
                className={`flex items-center gap-4 p-5 rounded-2xl transition-all ${
                  isPassed
                    ? 'bg-[#2ECC71]/20 border-2 border-[#2ECC71]'
                    : isFailed
                    ? 'bg-[#EF4444]/20 border-2 border-[#EF4444]'
                    : isChecking
                    ? 'bg-[#1F6AE1]/20 border-2 border-[#1F6AE1] animate-pulse'
                    : 'bg-white/5 border-2 border-white/10'
                }`}
              >
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                  isPassed
                    ? 'bg-[#2ECC71]'
                    : isFailed
                    ? 'bg-[#EF4444]'
                    : isChecking
                    ? 'bg-[#1F6AE1]'
                    : 'bg-white/10'
                }`}>
                  {isPassed && <CheckCircle2 size={28} className="text-white" />}
                  {isFailed && <XCircle size={28} className="text-white" />}
                  {(isChecking || isPending) && <Icon size={28} className={`text-white ${isChecking ? 'animate-pulse' : 'opacity-50'}`} />}
                </div>
                
                <div className="flex-1">
                  <p className={`font-semibold text-lg ${
                    isPassed || isFailed ? 'text-white' : isPending ? 'text-gray-400' : 'text-white'
                  }`}>
                    {check.label}
                  </p>
                  {isChecking && (
                    <p className="text-sm text-[#1F6AE1] mt-1">Checking...</p>
                  )}
                  {isPassed && (
                    <p className="text-sm text-[#2ECC71] mt-1 flex items-center gap-1">
                      <CheckCircle2 size={14} /> Passed
                    </p>
                  )}
                  {isFailed && (
                    <p className="text-sm text-[#EF4444] mt-1 flex items-center gap-1">
                      <XCircle size={14} /> Failed
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Warning Message for Failures */}
        {allChecksComplete && hasFailures && (
          <div className="w-full max-w-md mt-6 bg-[#EF4444]/20 border-2 border-[#EF4444] rounded-2xl p-5">
            <div className="flex items-start gap-3">
              <AlertTriangle size={24} className="text-[#EF4444] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white mb-1">Safety Issue Detected</p>
                <p className="text-sm text-gray-200">
                  One or more safety checks have failed. Please follow troubleshooting steps to resolve the issue.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 space-y-3">
        {allChecksComplete && !hasFailures && (
          <Button
            onClick={onStartCharging}
            className="w-full h-14 rounded-2xl bg-[#2ECC71] hover:bg-[#27AE60] text-white font-semibold shadow-lg shadow-[#2ECC71]/30"
          >
            Start Charging
          </Button>
        )}
        
        {allChecksComplete && hasFailures && (
          <>
            <Button
              onClick={() => onTroubleshoot(failedCheck?.failureType || 'misalignment')}
              className="w-full h-14 rounded-2xl bg-[#EF4444] hover:bg-[#DC2626] text-white font-semibold shadow-lg"
            >
              Go to Troubleshoot
            </Button>
            <Button
              onClick={onBack}
              variant="outline"
              className="w-full h-14 rounded-2xl border-2 border-white/30 text-white hover:bg-white/10 font-semibold"
            >
              Return to Parking
            </Button>
          </>
        )}
        
        {!allChecksComplete && (
          <Button
            disabled
            className="w-full h-14 rounded-2xl bg-gray-600 text-gray-400 font-semibold cursor-not-allowed"
          >
            Running Safety Checks...
          </Button>
        )}
      </div>
    </div>
  );
}
