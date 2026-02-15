import { User, ChevronRight, Car, CreditCard, Bell, LogOut, Wallet } from 'lucide-react';
import { Badge } from '@/app/components/ui/badge';
import { BottomNavigation } from '@/app/components/BottomNavigation';

interface ProfileScreenProps {
  onNavigate: (screen: string) => void;
  onSettings: () => void;
}

export function ProfileScreen({ onNavigate, onSettings }: ProfileScreenProps) {
  const menuItems = [
    { icon: User, label: 'Edit Profile', screen: 'edit-profile' },
    { icon: Car, label: 'Manage Vehicles', screen: 'vehicles' },
    { icon: CreditCard, label: 'Payment Methods', screen: 'payment-methods' },
    { icon: Bell, label: 'Subscriptions', screen: 'subscriptions' },
  ];

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header with Profile Info */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1e293b] px-6 pt-12 pb-24 safe-area-top">
        <div className="flex items-center gap-4 mb-6">
          {/* Profile Photo */}
          <div className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/30 shadow-xl">
            <User size={40} className="text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-1">Srimun</h1>
            <p className="text-gray-300 text-sm">srimun@example.com</p>
            <p className="text-gray-300 text-sm">+1 (555) 123-4567</p>
          </div>
        </div>

        {/* Wallet Balance Card */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#2ECC71] rounded-xl flex items-center justify-center shadow-lg shadow-[#2ECC71]/30">
                <Wallet size={24} className="text-white" />
              </div>
              <div>
                <p className="text-gray-300 text-sm">Wallet Balance</p>
                <p className="text-2xl font-bold text-white">$248.50</p>
              </div>
            </div>
            <button className="px-4 py-2 bg-[#2ECC71] hover:bg-[#27AE60] rounded-xl text-white text-sm font-semibold transition-colors">
              Add Funds
            </button>
          </div>
        </div>
      </div>

      {/* Vehicle Info Card */}
      <div className="flex-1 -mt-16 px-6 pb-24 overflow-y-auto">
        <div className="bg-white rounded-3xl shadow-xl p-5 mb-6 border border-gray-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-[#0F172A]">Current Vehicle</h3>
            <Badge className="bg-[#2ECC71] text-white hover:bg-[#2ECC71]">Active</Badge>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#1F6AE1] to-[#1654B8] rounded-2xl flex items-center justify-center shadow-lg shadow-[#1F6AE1]/30">
              <Car size={32} className="text-white" />
            </div>
            <div className="flex-1">
              <h4 className="font-semibold text-[#0F172A]">Tesla Model 3</h4>
              <p className="text-sm text-gray-500">Long Range • Pearl White</p>
              <p className="text-sm text-gray-500">82 kWh Battery</p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-[#2ECC71]/10 to-[#2ECC71]/20 rounded-2xl p-4 border border-[#2ECC71]/30">
            <p className="text-sm text-[#2ECC71] font-medium mb-1">Total Sessions</p>
            <p className="text-3xl font-bold text-[#0F172A]">47</p>
          </div>
          <div className="bg-gradient-to-br from-[#1F6AE1]/10 to-[#1F6AE1]/20 rounded-2xl p-4 border border-[#1F6AE1]/30">
            <p className="text-sm text-[#1F6AE1] font-medium mb-1">Energy Charged</p>
            <p className="text-3xl font-bold text-[#0F172A]">1,843</p>
            <p className="text-xs text-gray-600">kWh</p>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden mb-6">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={item.screen}
                onClick={() => item.label === 'Subscriptions' && onSettings()}
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${
                  index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className="w-12 h-12 bg-[#1F6AE1]/10 rounded-xl flex items-center justify-center">
                  <Icon size={20} className="text-[#1F6AE1]" />
                </div>
                <span className="flex-1 text-left font-medium text-[#0F172A]">{item.label}</span>
                <ChevronRight size={20} className="text-gray-400" />
              </button>
            );
          })}
        </div>

        {/* Settings & Logout */}
        <div className="space-y-3">
          <button
            onClick={onSettings}
            className="w-full flex items-center gap-4 p-4 bg-white rounded-2xl shadow-md hover:shadow-lg transition-all"
          >
            <div className="w-12 h-12 bg-[#1F6AE1]/10 rounded-xl flex items-center justify-center">
              <Bell size={20} className="text-[#1F6AE1]" />
            </div>
            <span className="flex-1 text-left font-medium text-[#0F172A]">Settings</span>
            <ChevronRight size={20} className="text-gray-400" />
          </button>

          <button className="w-full flex items-center gap-4 p-4 bg-[#EF4444]/5 rounded-2xl border-2 border-[#EF4444]/20 hover:bg-[#EF4444]/10 transition-colors">
            <div className="w-12 h-12 bg-[#EF4444]/10 rounded-xl flex items-center justify-center">
              <LogOut size={20} className="text-[#EF4444]" />
            </div>
            <span className="flex-1 text-left font-medium text-[#EF4444]">Logout</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNavigation active="profile" onNavigate={onNavigate} />
    </div>
  );
}