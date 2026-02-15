import { ArrowRight, Mail, Phone, Zap } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/app/components/ui/tabs';
import { useState } from 'react';

interface LoginScreenProps {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const [phoneEmail, setPhoneEmail] = useState('');

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col px-6 py-8">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#2ECC71] to-[#1F6AE1] rounded-2xl mb-4 shadow-lg">
          <Zap size={32} className="text-white" />
        </div>
        <h1 className="text-3xl font-bold text-[#0F172A] mb-2">Welcome</h1>
        <p className="text-gray-500">Sign in to start charging</p>
      </div>

      {/* Wireless Charging Illustration */}
      <div className="flex-1 flex items-center justify-center mb-6">
        <div className="relative w-full max-w-xs h-64">
          <svg viewBox="0 0 280 220" className="w-full h-full">
            {/* Ground/Platform */}
            <rect x="40" y="180" width="200" height="4" rx="2" fill="#E5E7EB" />
            
            {/* Wireless Charging Pad */}
            <rect x="90" y="170" width="100" height="12" rx="6" fill="#2ECC71" opacity="0.8" />
            <circle cx="140" cy="176" r="3" fill="#2ECC71" className="animate-pulse" />
            
            {/* Wireless waves */}
            <g opacity="0.6">
              <path d="M 100 160 Q 140 140 180 160" stroke="#2ECC71" strokeWidth="3" fill="none" strokeDasharray="5,5">
                <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
              </path>
              <path d="M 90 150 Q 140 120 190 150" stroke="#2ECC71" strokeWidth="3" fill="none" strokeDasharray="5,5">
                <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1.2s" repeatCount="indefinite" />
              </path>
              <path d="M 80 140 Q 140 100 200 140" stroke="#2ECC71" strokeWidth="2" fill="none" strokeDasharray="5,5" opacity="0.4">
                <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1.5s" repeatCount="indefinite" />
              </path>
            </g>
            
            {/* Car body - Modern EV silhouette */}
            <g>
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
                <animate attributeName="opacity" values="0.6;1;0.6" dur="1s" repeatCount="indefinite" />
              </rect>
            </g>
          </svg>
        </div>
      </div>

      {/* Login Form */}
      <div className="space-y-4">
        <Tabs defaultValue="phone" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="phone">Phone</TabsTrigger>
            <TabsTrigger value="email">Email</TabsTrigger>
          </TabsList>
          
          <TabsContent value="phone" className="space-y-4">
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="tel"
                placeholder="Enter phone number"
                value={phoneEmail}
                onChange={(e) => setPhoneEmail(e.target.value)}
                className="pl-12 h-14 rounded-2xl border-gray-200 bg-white"
              />
            </div>
          </TabsContent>
          
          <TabsContent value="email" className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="email"
                placeholder="Enter email address"
                value={phoneEmail}
                onChange={(e) => setPhoneEmail(e.target.value)}
                className="pl-12 h-14 rounded-2xl border-gray-200 bg-white"
              />
            </div>
          </TabsContent>
        </Tabs>

        <Button 
          onClick={onLogin}
          className="w-full h-14 rounded-2xl bg-[#2ECC71] hover:bg-[#27AE60] text-white font-semibold shadow-lg shadow-[#2ECC71]/30"
        >
          Send OTP
          <ArrowRight className="ml-2" size={20} />
        </Button>

        <p className="text-center text-sm text-gray-500 mt-4">
          By continuing, you agree to our Terms & Privacy Policy
        </p>
      </div>
    </div>
  );
}