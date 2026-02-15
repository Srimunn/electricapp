import { ArrowLeft, MoveUp, MoveLeft, CheckCircle2 } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useState, useEffect } from 'react';

interface ParkingAlignmentScreenProps {
  onBack: () => void;
  onConfirm: () => void;
}

export function ParkingAlignmentScreen({ onBack, onConfirm }: ParkingAlignmentScreenProps) {
  const [alignmentStep, setAlignmentStep] = useState(0);
  
  const instructions = [
    { text: 'Move forward 2 meters', icon: MoveUp, color: 'orange' },
    { text: 'Adjust left 0.3 meters', icon: MoveLeft, color: 'blue' },
    { text: 'Perfect alignment! Stop here', icon: CheckCircle2, color: 'green' },
  ];

  useEffect(() => {
    if (alignmentStep < instructions.length - 1) {
      const timer = setTimeout(() => {
        setAlignmentStep(alignmentStep + 1);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [alignmentStep, instructions.length]);

  const currentInstruction = instructions[alignmentStep];
  const Icon = currentInstruction.icon;
  const isAligned = alignmentStep === instructions.length - 1;

  return (
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 safe-area-top">
        <button onClick={onBack} className="mb-6 text-gray-900">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Parking Alignment</h1>
        <p className="text-gray-500">Follow the instructions to align your vehicle</p>
      </div>

      {/* Parking Visualization */}
      <div className="flex-1 px-6 flex flex-col items-center justify-center">
        {/* Top-down view */}
        <div className="relative w-full max-w-sm aspect-square mb-8">
          {/* Parking zone */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div 
              className={`w-40 h-56 rounded-3xl border-4 border-dashed transition-all duration-500 ${
                isAligned 
                  ? 'border-green-500 bg-green-50' 
                  : 'border-blue-300 bg-blue-50'
              }`}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                {isAligned && (
                  <CheckCircle2 size={48} className="text-green-500 animate-pulse" />
                )}
              </div>
            </div>
          </div>

          {/* Car illustration */}
          <div 
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000"
            style={{
              transform: alignmentStep === 0 
                ? 'translate(-50%, 20%)' 
                : alignmentStep === 1 
                ? 'translate(-30%, -50%)' 
                : 'translate(-50%, -50%)'
            }}
          >
            <svg width="120" height="180" viewBox="0 0 120 180" className="drop-shadow-xl">
              {/* Car body */}
              <rect x="20" y="40" width="80" height="120" rx="16" fill="#3B82F6" />
              <rect x="30" y="50" width="25" height="20" rx="4" fill="#1E40AF" opacity="0.7" />
              <rect x="65" y="50" width="25" height="20" rx="4" fill="#1E40AF" opacity="0.7" />
              
              {/* Windshield */}
              <rect x="30" y="90" width="60" height="30" rx="6" fill="#60A5FA" opacity="0.5" />
              
              {/* Wheels */}
              <circle cx="35" cy="160" r="10" fill="#1F2937" />
              <circle cx="85" cy="160" r="10" fill="#1F2937" />
              <circle cx="35" cy="35" r="10" fill="#1F2937" />
              <circle cx="85" cy="35" r="10" fill="#1F2937" />
              
              {/* Wireless charging indicator on car */}
              <circle cx="60" cy="140" r="12" fill="#10B981" opacity="0.3" />
              <circle cx="60" cy="140" r="6" fill="#10B981" className={isAligned ? 'animate-ping' : ''} />
            </svg>
          </div>

          {/* Wireless charging pad on ground */}
          <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-6 bg-gradient-to-r from-green-400 to-green-500 rounded-full opacity-80">
            {isAligned && (
              <div className="absolute inset-0 bg-green-400 rounded-full animate-ping opacity-50"></div>
            )}
          </div>
        </div>

        {/* Instruction Card */}
        <div 
          className={`w-full max-w-sm rounded-3xl p-6 shadow-xl transition-all duration-500 ${
            currentInstruction.color === 'green' 
              ? 'bg-gradient-to-br from-green-500 to-green-600' 
              : currentInstruction.color === 'blue'
              ? 'bg-gradient-to-br from-blue-500 to-blue-600'
              : 'bg-gradient-to-br from-orange-500 to-orange-600'
          }`}
        >
          <div className="flex items-center justify-center gap-4 text-white">
            <Icon size={32} className="flex-shrink-0" />
            <p className="text-xl font-semibold text-center">
              {currentInstruction.text}
            </p>
          </div>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mt-4">
            {instructions.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all ${
                  index === alignmentStep 
                    ? 'w-8 bg-white' 
                    : 'w-2 bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Confirm Button */}
      <div className="px-6 pb-8">
        <Button
          onClick={onConfirm}
          disabled={!isAligned}
          className={`w-full h-14 rounded-2xl font-semibold shadow-lg transition-all ${
            isAligned
              ? 'bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white shadow-green-500/30'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isAligned ? 'Confirm Position' : 'Aligning...'}
        </Button>
      </div>
    </div>
  );
}
