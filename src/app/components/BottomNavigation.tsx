import { Home, MapPin, Clock, User } from 'lucide-react';

interface BottomNavigationProps {
  active?: 'home' | 'map' | 'history' | 'profile';
  onNavigate?: (screen: string) => void;
}

export function BottomNavigation({ active = 'home', onNavigate }: BottomNavigationProps) {
  const items = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'map', icon: MapPin, label: 'Map' },
    { id: 'history', icon: Clock, label: 'History' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3 safe-area-bottom shadow-lg">
      <div className="flex justify-around items-center max-w-md mx-auto">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate?.(item.id)}
              className="flex flex-col items-center gap-1 min-w-[60px] transition-all"
            >
              <Icon
                className={`transition-all ${
                  isActive
                    ? 'text-[#2ECC71] scale-110'
                    : 'text-gray-400'
                }`}
                size={24}
              />
              <span
                className={`text-xs font-medium ${
                  isActive ? 'text-[#2ECC71]' : 'text-gray-400'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}