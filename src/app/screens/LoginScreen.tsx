import { ArrowRight, Mail, Phone } from 'lucide-react';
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
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col px-6 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
        <p className="text-gray-500">Sign in to continue charging</p>
      </div>

      {/* Illustration */}
      <div className="flex-1 flex items-center justify-center mb-8">
        <div className="relative w-64 h-64">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-green-400 rounded-3xl opacity-20"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 200 200" className="w-48 h-48">
              {/* Car illustration */}
              <rect x="40" y="100" width="120" height="60" rx="8" fill="#3B82F6" opacity="0.8" />
              <rect x="50" y="110" width="30" height="20" rx="4" fill="#1E40AF" />
              <rect x="120" y="110" width="30" height="20" rx="4" fill="#1E40AF" />
              <circle cx="70" cy="165" r="12" fill="#1F2937" />
              <circle cx="130" cy="165" r="12" fill="#1F2937" />
              
              {/* Wireless charging waves */}
              <path d="M 70 80 Q 100 60 130 80" stroke="#10B981" strokeWidth="3" fill="none" strokeDasharray="5,5" opacity="0.6">
                <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
              </path>
              <path d="M 60 70 Q 100 40 140 70" stroke="#10B981" strokeWidth="3" fill="none" strokeDasharray="5,5" opacity="0.4">
                <animate attributeName="stroke-dashoffset" from="0" to="10" dur="1s" repeatCount="indefinite" />
              </path>
              
              {/* Charging pad */}
              <rect x="70" y="180" width="60" height="8" rx="4" fill="#10B981" opacity="0.8" />
            </svg>
          </div>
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
              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="tel"
                placeholder="Enter phone number"
                value={phoneEmail}
                onChange={(e) => setPhoneEmail(e.target.value)}
                className="pl-11 h-14 rounded-2xl border-gray-200"
              />
            </div>
          </TabsContent>
          
          <TabsContent value="email" className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="email"
                placeholder="Enter email address"
                value={phoneEmail}
                onChange={(e) => setPhoneEmail(e.target.value)}
                className="pl-11 h-14 rounded-2xl border-gray-200"
              />
            </div>
          </TabsContent>
        </Tabs>

        <Button 
          onClick={onLogin}
          className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30"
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
