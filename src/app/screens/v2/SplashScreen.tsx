import { Zap } from 'lucide-react';
import { useEffect } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="h-screen bg-gradient-to-br from-[#1F6AE1] via-[#2ECC71] to-[#2ECC71] flex flex-col items-center justify-center px-6">
      <div className="flex flex-col items-center gap-6 animate-fade-in">
        {/* App Logo */}
        <div className="relative">
          <div className="w-32 h-32 bg-white/95 backdrop-blur-md rounded-3xl flex items-center justify-center shadow-2xl border border-white/30">
            <Zap size={72} className="text-[#2ECC71]" strokeWidth={2.5} />
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 w-32 h-32 bg-[#2ECC71]/40 rounded-3xl blur-2xl -z-10"></div>
        </div>

        {/* Title */}
        <div className="text-center space-y-3 mt-4">
          <h1 className="text-4xl font-bold text-white tracking-tight leading-tight">
            Autonomous Wireless<br />EV Charging
          </h1>
          <p className="text-xl text-white/95 font-light">
            Park and charge automatically
          </p>
        </div>

        {/* Loading indicator */}
        <div className="mt-12 flex gap-2">
          <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2.5 h-2.5 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
}