import { ArrowLeft, AlertTriangle, AlertCircle, XCircle, Navigation, RotateCcw, Phone, Home } from 'lucide-react';
import { Button } from '@/app/components/ui/button';

type FaultType = 'misalignment' | 'over-temperature' | 'foreign-object' | 'connection-lost';
type FaultSeverity = 'warning' | 'critical';

interface FaultConfig {
  title: string;
  description: string;
  severity: FaultSeverity;
  icon: typeof AlertTriangle;
  steps: string[];
  actions: {
    primary?: { label: string; action: string };
    secondary?: { label: string; action: string };
  };
}

const faultConfigs: Record<FaultType, FaultConfig> = {
  'misalignment': {
    title: 'Misalignment Detected',
    description: 'Your vehicle is not properly aligned with the charging pad. This prevents safe wireless charging.',
    severity: 'warning',
    icon: AlertTriangle,
    steps: [
      'Check the alignment guide on your dashboard',
      'Slowly adjust your vehicle position using the 3D camera view',
      'Wait for the green "aligned" indicator',
      'Run safety check again'
    ],
    actions: {
      primary: { label: 'Re-align Parking', action: 'parking-alignment' },
      secondary: { label: 'End Session', action: 'session-summary' }
    }
  },
  'over-temperature': {
    title: 'Over-Temperature Warning',
    description: 'The charging system has detected high temperatures. Charging has been paused for safety.',
    severity: 'critical',
    icon: AlertCircle,
    steps: [
      'Let the system cool down for 5-10 minutes',
      'Ensure your vehicle is parked in a shaded area if possible',
      'Check that cooling vents are not blocked',
      'If problem persists, contact support'
    ],
    actions: {
      primary: { label: 'Retry Safety Check', action: 'safety-check-scan' },
      secondary: { label: 'Contact Support', action: 'support' }
    }
  },
  'foreign-object': {
    title: 'Foreign Object Detected',
    description: 'A metal object has been detected between the vehicle and charging pad. Remove it immediately.',
    severity: 'critical',
    icon: XCircle,
    steps: [
      'Move your vehicle away from the charging pad',
      'Visually inspect the charging pad area',
      'Remove any metal objects (coins, tools, cans, etc.)',
      'Return to parking alignment and retry'
    ],
    actions: {
      primary: { label: 'Re-align Parking', action: 'parking-alignment' },
      secondary: { label: 'End Session', action: 'session-summary' }
    }
  },
  'connection-lost': {
    title: 'Connection Lost',
    description: 'Communication with the charging station was interrupted. This may be due to network issues.',
    severity: 'warning',
    icon: AlertTriangle,
    steps: [
      'Check your internet connection',
      'Ensure your vehicle is within range of the station',
      'Try restarting the app',
      'If issue persists, retry safety check'
    ],
    actions: {
      primary: { label: 'Retry Safety Check', action: 'safety-check-scan' },
      secondary: { label: 'End Session', action: 'session-summary' }
    }
  }
};

interface TroubleshootFaultScreenProps {
  faultType?: FaultType;
  onBack: () => void;
  onNavigate: (screen: string) => void;
}

export function TroubleshootFaultScreen({ 
  faultType = 'misalignment', 
  onBack,
  onNavigate 
}: TroubleshootFaultScreenProps) {
  const fault = faultConfigs[faultType];
  const FaultIcon = fault.icon;
  const isWarning = fault.severity === 'warning';
  const isCritical = fault.severity === 'critical';

  const bgColor = isWarning ? 'from-[#FACC15]' : 'from-[#EF4444]';
  const accentColor = isWarning ? '#FACC15' : '#EF4444';
  const textColor = isWarning ? 'text-[#FACC15]' : 'text-[#EF4444]';
  const borderColor = isWarning ? 'border-[#FACC15]' : 'border-[#EF4444]';

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header with colored background */}
      <div className={`bg-gradient-to-br ${bgColor} to-${isWarning ? '[#F59E0B]' : '[#DC2626]'} px-6 pt-8 pb-16 safe-area-top`}>
        <button onClick={onBack} className="mb-6 text-white flex items-center gap-2">
          <ArrowLeft size={24} />
        </button>
        
        {/* Fault Icon */}
        <div className="flex flex-col items-center text-center mb-4">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-4 shadow-2xl">
            <FaultIcon size={56} className={textColor} strokeWidth={2.5} />
          </div>
          <div className={`px-4 py-1.5 rounded-full ${isWarning ? 'bg-white/30' : 'bg-white/30'} backdrop-blur-sm mb-2`}>
            <p className="text-white text-sm font-semibold uppercase tracking-wide">
              {fault.severity} Fault
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 -mt-8 px-6 pb-8 overflow-y-auto">
        {/* Title Card */}
        <div className="bg-white rounded-3xl p-6 shadow-xl border border-gray-200 mb-6">
          <h1 className="text-2xl font-bold text-[#0F172A] mb-3">{fault.title}</h1>
          <p className="text-gray-600 leading-relaxed">{fault.description}</p>
        </div>

        {/* What to Do Section */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-gray-200 mb-6">
          <h2 className="text-lg font-bold text-[#0F172A] mb-4 flex items-center gap-2">
            <div className={`w-8 h-8 ${isWarning ? 'bg-[#FACC15]' : 'bg-[#EF4444]'} rounded-lg flex items-center justify-center`}>
              <span className="text-white text-sm font-bold">!</span>
            </div>
            What to do
          </h2>
          
          <div className="space-y-3">
            {fault.steps.map((step, index) => (
              <div key={index} className="flex gap-3">
                <div className={`w-7 h-7 rounded-full ${isWarning ? 'bg-[#FACC15]/20' : 'bg-[#EF4444]/20'} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                  <span className={`text-sm font-bold ${textColor}`}>{index + 1}</span>
                </div>
                <p className="text-[#0F172A] leading-relaxed flex-1">{step}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Help */}
        <div className={`bg-gradient-to-br ${isWarning ? 'from-[#FACC15]/10 to-[#F59E0B]/5' : 'from-[#EF4444]/10 to-[#DC2626]/5'} rounded-2xl p-5 border ${borderColor}/20`}>
          <p className="text-sm text-gray-600 text-center">
            Need immediate assistance?
          </p>
          <button 
            onClick={() => onNavigate('support')}
            className="w-full mt-3 flex items-center justify-center gap-2 text-[#1F6AE1] font-semibold text-sm"
          >
            <Phone size={16} />
            Contact Station Support
          </button>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 space-y-3 bg-[#F8FAFC]">
        {fault.actions.primary && (
          <Button
            onClick={() => onNavigate(fault.actions.primary!.action)}
            className={`w-full h-14 rounded-2xl font-semibold shadow-lg ${
              isWarning 
                ? 'bg-[#FACC15] hover:bg-[#F59E0B] text-[#0F172A]' 
                : 'bg-[#2ECC71] hover:bg-[#27AE60] text-white'
            }`}
          >
            {fault.actions.primary.action === 'parking-alignment' && <Navigation className="mr-2" size={20} />}
            {fault.actions.primary.action === 'safety-check-scan' && <RotateCcw className="mr-2" size={20} />}
            {fault.actions.primary.label}
          </Button>
        )}
        
        {fault.actions.secondary && (
          <Button
            onClick={() => {
              if (fault.actions.secondary!.action === 'support') {
                // Handle support action
                onNavigate('support');
              } else {
                onNavigate(fault.actions.secondary!.action);
              }
            }}
            variant="outline"
            className={`w-full h-14 rounded-2xl font-semibold border-2 ${
              fault.actions.secondary.action === 'session-summary'
                ? 'border-[#EF4444] text-[#EF4444] hover:bg-[#EF4444]/5'
                : 'border-gray-300 text-gray-700 hover:bg-gray-50'
            }`}
          >
            {fault.actions.secondary.action === 'session-summary' && <Home className="mr-2" size={20} />}
            {fault.actions.secondary.action === 'support' && <Phone className="mr-2" size={20} />}
            {fault.actions.secondary.label}
          </Button>
        )}
      </div>
    </div>
  );
}
