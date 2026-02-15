import { ArrowLeft, MoveUp, MoveLeft, MoveRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useState, useEffect } from 'react';

interface ParkingAlignmentScreenProps {
  onBack: () => void;
  onConfirm: () => void;
}

export function ParkingAlignmentScreen({ onBack, onConfirm }: ParkingAlignmentScreenProps) {
  const [alignmentStep, setAlignmentStep] = useState(0);
  
  const instructions = [
    { text: 'Move forward 2.5 meters', icon: MoveUp, color: 'red', status: 'misaligned' },
    { text: 'Adjust left 0.4 meters', icon: MoveLeft, color: 'orange', status: 'adjusting' },
    { text: 'Perfect alignment achieved!', icon: CheckCircle2, color: 'green', status: 'aligned' },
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
  const isAligned = currentInstruction.status === 'aligned';

  return (
    <div className="h-screen bg-gradient-to-b from-[#0F172A] to-[#1e293b] flex flex-col text-white">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 safe-area-top">
        <button onClick={onBack} className="mb-6 text-white flex items-center gap-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold mb-2">Parking Alignment</h1>
        <p className="text-gray-400">Follow the 3D guidance to position your vehicle</p>
      </div>

      {/* 3D Top-Down View */}
      <div className="flex-1 px-6 flex flex-col items-center justify-center">
        {/* 3D Parking Visualization */}
        <div className="relative w-full max-w-sm aspect-square mb-8">
          {/* Parking zone with 3D effect */}
          <div className="absolute inset-0 flex items-center justify-center perspective-1000">
            {/* Wireless charging pad - glowing green rectangle */}
            <div className="relative">
              <div 
                className={`w-48 h-64 rounded-3xl border-4 transition-all duration-500 ${
                  isAligned 
                    ? 'border-[#2ECC71] bg-[#2ECC71]/20 shadow-2xl shadow-[#2ECC71]/50' 
                    : currentInstruction.status === 'adjusting'
                    ? 'border-[#FACC15] bg-[#FACC15]/10 shadow-xl shadow-[#FACC15]/30'
                    : 'border-[#EF4444] bg-[#EF4444]/10 shadow-xl shadow-[#EF4444]/30'
                }`}
                style={{
                  transform: 'rotateX(60deg)',
                  boxShadow: isAligned ? '0 0 60px rgba(46, 204, 113, 0.6)' : '0 0 30px rgba(239, 68, 68, 0.3)'
                }}
              >
                {/* Glowing center indicator */}
                <div className={`absolute inset-0 flex items-center justify-center ${
                  isAligned ? 'animate-pulse' : ''
                }`}>
                  <div className={`w-16 h-16 rounded-full ${
                    isAligned 
                      ? 'bg-[#2ECC71]' 
                      : currentInstruction.status === 'adjusting'
                      ? 'bg-[#FACC15]'
                      : 'bg-[#EF4444]'
                  } opacity-40 blur-xl`}></div>
                </div>

                {/* Grid lines on charging pad */}
                <div className="absolute inset-4 border-2 border-dashed border-white/20 rounded-2xl"></div>
              </div>

              {/* Success checkmark */}
              {isAligned && (
                <div className="absolute inset-0 flex items-center justify-center" style={{ transform: 'rotateX(60deg)' }}>
                  <CheckCircle2 size={64} className="text-[#2ECC71] animate-bounce" />
                </div>
              )}
            </div>
          </div>

          {/* 3D Car Model */}
          <div 
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000"
            style={{
              transform: alignmentStep === 0 
                ? 'translate(-50%, 30%) rotateX(60deg)' 
                : alignmentStep === 1 
                ? 'translate(-30%, -50%) rotateX(60deg)' 
                : 'translate(-50%, -50%) rotateX(60deg)',
              transformStyle: 'preserve-3d'
            }}
          >
            <svg width="140" height="200" viewBox="0 0 140 200" className="drop-shadow-2xl">
              {/* Car shadow */}
              <ellipse cx="70" cy="190" rx="50" ry="10" fill="#000" opacity="0.3" />
              
              {/* Car body - 3D perspective */}
              <g style={{ transform: 'rotateX(10deg)' }}>
                {/* Main body */}
                <path d="M 70 120 L 70 140 Q 70 145 75 145 L 100 145 Q 102 145 102 147 L 102 165 L 80 165 Q 75 165 75 160 L 75 150" 
                      fill="#1F6AE1" opacity="0.9" />
                <path d="M 210 120 L 210 140 Q 210 145 205 145 L 180 145 Q 178 145 178 147 L 178 165 L 200 165 Q 205 165 205 160 L 205 150" 
                      fill="#1F6AE1" opacity="0.9" />
                
                {/* Main cabin */}
                <rect x="80" y="90" width="120" height="60" rx="12" fill="#1F6AE1" />
                
                {/* Roof */}
                <path d="M 90 90 Q 100 70 140 70 Q 180 70 190 90" fill="#1654B8" />
                
                {/* Windows */}
                <rect x="90" y="95" width="35" height="25" rx="4" fill="#60A5FA" opacity="0.6" />
                <rect x="155" y="95" width="35" height="25" rx="4" fill="#60A5FA" opacity="0.6" />
                
                {/* Side details */}
                <rect x="35" y="120" width="70" height="3" rx="1.5" fill="#1654B8" opacity="0.5" />
                
                {/* Wheels with 3D effect */}
                <g>
                  <ellipse cx="45" cy="180" rx="14" ry="10" fill="#1F2937" />
                  <ellipse cx="45" cy="178" rx="10" ry="7" fill="#374151" />
                  <circle cx="45" cy="176" r="4" fill="#4B5563" />
                </g>
                <g>
                  <ellipse cx="95" cy="180" rx="14" ry="10" fill="#1F2937" />
                  <ellipse cx="95" cy="178" rx="10" ry="7" fill="#374151" />
                  <circle cx="95" cy="176" r="4" fill="#4B5563" />
                </g>
                
                {/* Wireless charging indicator on car bottom */}
                <rect x="55" y="165" width="30" height="10" rx="5" fill="#2ECC71" opacity="0.6">
                  {isAligned && (
                    <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
                  )}
                </rect>
              </g>

              <defs>
                <linearGradient id="carGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1F6AE1" stopOpacity="1" />
                  <stop offset="100%" stopColor="#1654B8" stopOpacity="1" />
                </linearGradient>
                <linearGradient id="roofGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#1654B8" stopOpacity="0.8" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Direction Arrows */}
          {!isAligned && (
            <div className="absolute inset-0 pointer-events-none">
              {alignmentStep === 0 && (
                <div className="absolute top-[20%] left-1/2 transform -translate-x-1/2 animate-bounce">
                  <MoveUp size={48} className="text-[#EF4444]" strokeWidth={3} />
                </div>
              )}
              {alignmentStep === 1 && (
                <div className="absolute top-1/2 left-[20%] transform -translate-y-1/2 animate-pulse">
                  <MoveLeft size={48} className="text-[#FACC15]" strokeWidth={3} />
                </div>
              )}
            </div>
          )}
        </div>

        {/* Instruction Card */}
        <div 
          className={`w-full max-w-sm rounded-3xl p-6 shadow-2xl transition-all duration-500 ${
            currentInstruction.color === 'green' 
              ? 'bg-gradient-to-br from-[#2ECC71] to-[#27AE60]' 
              : currentInstruction.color === 'orange'
              ? 'bg-gradient-to-br from-[#FACC15] to-[#EAB308]'
              : 'bg-gradient-to-br from-[#EF4444] to-[#DC2626]'
          }`}
        >
          <div className="flex items-center justify-center gap-4 text-white">
            <Icon size={32} className="flex-shrink-0" />
            <p className="text-xl font-bold text-center">
              {currentInstruction.text}
            </p>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center justify-center gap-2 mt-4 text-white/90">
            {isAligned ? (
              <CheckCircle2 size={20} />
            ) : (
              <AlertCircle size={20} />
            )}
            <span className="text-sm font-medium">
              {isAligned ? 'Ready to charge' : 'Adjusting position...'}
            </span>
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
              ? 'bg-[#2ECC71] hover:bg-[#27AE60] text-white shadow-[#2ECC71]/30'
              : 'bg-gray-600 text-gray-400 cursor-not-allowed'
          }`}
        >
          {isAligned ? 'Confirm Position & Continue' : 'Aligning Vehicle...'}
        </Button>
      </div>
    </div>
  );
}