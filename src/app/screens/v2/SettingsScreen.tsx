import { ArrowLeft, Bell, Battery, Globe, HelpCircle, Shield } from 'lucide-react';
import { Switch } from '@/app/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Slider } from '@/app/components/ui/slider';
import { Label } from '@/app/components/ui/label';
import { useState } from 'react';

interface SettingsScreenProps {
  onBack: () => void;
}

export function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [chargingComplete, setChargingComplete] = useState(true);
  const [targetSOC, setTargetSOC] = useState([80]);
  const [language, setLanguage] = useState('en');

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1e293b] px-6 pt-8 pb-16 safe-area-top">
        <button onClick={onBack} className="mb-6 text-white flex items-center gap-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
        <p className="text-gray-300">Manage your charging preferences</p>
      </div>

      {/* Content */}
      <div className="flex-1 -mt-8 px-6 pb-6 overflow-y-auto">
        {/* Notifications Section */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#1F6AE1]/10 rounded-xl flex items-center justify-center">
              <Bell size={20} className="text-[#1F6AE1]" />
            </div>
            <h2 className="text-lg font-semibold text-[#0F172A]">Notification Preferences</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex-1">
                <Label htmlFor="push" className="text-[#0F172A] font-medium">Push Notifications</Label>
                <p className="text-sm text-gray-500">Receive alerts on your device</p>
              </div>
              <Switch
                id="push"
                checked={pushNotifications}
                onCheckedChange={setPushNotifications}
                className="data-[state=checked]:bg-[#2ECC71]"
              />
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex-1">
                <Label htmlFor="email" className="text-[#0F172A] font-medium">Email Notifications</Label>
                <p className="text-sm text-gray-500">Get updates via email</p>
              </div>
              <Switch
                id="email"
                checked={emailNotifications}
                onCheckedChange={setEmailNotifications}
                className="data-[state=checked]:bg-[#2ECC71]"
              />
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <Label htmlFor="complete" className="text-[#0F172A] font-medium">Charging Complete Alert</Label>
                <p className="text-sm text-gray-500">Notify when charging is done</p>
              </div>
              <Switch
                id="complete"
                checked={chargingComplete}
                onCheckedChange={setChargingComplete}
                className="data-[state=checked]:bg-[#2ECC71]"
              />
            </div>
          </div>
        </div>

        {/* Charging Preferences */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#2ECC71]/10 rounded-xl flex items-center justify-center">
              <Battery size={20} className="text-[#2ECC71]" />
            </div>
            <h2 className="text-lg font-semibold text-[#0F172A]">Charging Preferences</h2>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <Label className="text-[#0F172A] font-medium">Target State of Charge (SOC)</Label>
                <span className="text-2xl font-bold text-[#2ECC71]">{targetSOC[0]}%</span>
              </div>
              <Slider
                value={targetSOC}
                onValueChange={setTargetSOC}
                max={100}
                min={50}
                step={5}
                className="mb-2"
              />
              <p className="text-sm text-gray-500">
                Automatically stop charging when battery reaches this level
              </p>
            </div>

            <div className="bg-[#1F6AE1]/5 rounded-2xl p-4 border border-[#1F6AE1]/20">
              <div className="flex items-start gap-3">
                <Shield size={20} className="text-[#1F6AE1] mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-medium text-[#0F172A] mb-1">Battery Health Protection</h4>
                  <p className="text-sm text-gray-600">
                    Charging to 80% extends battery lifespan. We recommend not exceeding 90% for daily use.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Language & Region */}
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-[#1F6AE1]/10 rounded-xl flex items-center justify-center">
              <Globe size={20} className="text-[#1F6AE1]" />
            </div>
            <h2 className="text-lg font-semibold text-[#0F172A]">Language & Region</h2>
          </div>

          <div>
            <Label className="text-[#0F172A] font-medium mb-2 block">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="h-12 rounded-xl border-gray-200">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Español</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
                <SelectItem value="de">Deutsch</SelectItem>
                <SelectItem value="ja">日本語</SelectItem>
                <SelectItem value="zh">中文</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Help & Support */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-6">
          <button className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors">
            <div className="w-12 h-12 bg-[#FACC15]/10 rounded-xl flex items-center justify-center">
              <HelpCircle size={20} className="text-[#FACC15]" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-medium text-[#0F172A]">Help & Support</h3>
              <p className="text-sm text-gray-500">FAQs, tutorials, and contact support</p>
            </div>
          </button>
        </div>

        {/* App Info */}
        <div className="text-center py-6">
          <p className="text-sm text-gray-500 mb-1">Autonomous Wireless EV Charging</p>
          <p className="text-sm text-gray-400">Version 2.1.0</p>
        </div>
      </div>
    </div>
  );
}