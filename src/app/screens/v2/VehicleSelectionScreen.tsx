import { ArrowRight, Battery, Zap, Check } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { useState } from 'react';

interface VehicleSelectionScreenProps {
  onComplete: () => void;
}

export function VehicleSelectionScreen({ onComplete }: VehicleSelectionScreenProps) {
  const [selectedVehicle, setSelectedVehicle] = useState<number | null>(null);

  const vehicles = [
    {
      id: 1,
      brand: 'Tesla',
      model: 'Model 3 Long Range',
      batteryCapacity: 82,
      range: 358,
      image: 'https://images.unsplash.com/photo-1719772692993-933047b8ea4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXNsYSUyMGVsZWN0cmljJTIwY2FyfGVufDF8fHx8MTc2OTE1NzE3NXww&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'Pearl White',
      wirelessCompatible: true,
    },
    {
      id: 2,
      brand: 'Tesla',
      model: 'Model Y Performance',
      batteryCapacity: 75,
      range: 303,
      image: 'https://images.unsplash.com/photo-1768391960871-df1112e37275?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBlbGVjdHJpYyUyMHZlaGljbGV8ZW58MXx8fHwxNzY5MTYyMDU3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'Midnight Silver',
      wirelessCompatible: true,
    },
    {
      id: 3,
      brand: 'Porsche',
      model: 'Taycan 4S',
      batteryCapacity: 93.4,
      range: 287,
      image: 'https://images.unsplash.com/photo-1707341596730-e07fb4a08f3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBlbGVjdHJpYyUyMGNhcnxlbnwxfHx8fDE3NjkxNzM3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      color: 'Jet Black',
      wirelessCompatible: true,
    },
  ];

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col px-6 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#0F172A] mb-2">Select Your Vehicle</h1>
        <p className="text-gray-500">Choose the vehicle you want to charge</p>
      </div>

      {/* Vehicle Cards */}
      <div className="flex-1 space-y-4 overflow-y-auto pb-4">
        {vehicles.map((vehicle) => {
          const isSelected = selectedVehicle === vehicle.id;
          
          return (
            <button
              key={vehicle.id}
              onClick={() => setSelectedVehicle(vehicle.id)}
              className={`w-full rounded-3xl overflow-hidden transition-all ${
                isSelected
                  ? 'ring-4 ring-[#2ECC71] shadow-2xl shadow-[#2ECC71]/20'
                  : 'shadow-lg hover:shadow-xl'
              }`}
            >
              {/* Vehicle Image */}
              <div className="relative h-48 bg-gradient-to-br from-gray-900 to-gray-700 overflow-hidden">
                <ImageWithFallback
                  src={vehicle.image}
                  alt={`${vehicle.brand} ${vehicle.model}`}
                  className="w-full h-full object-cover opacity-90"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                
                {/* Wireless Compatible Badge */}
                {vehicle.wirelessCompatible && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-[#2ECC71] hover:bg-[#2ECC71] text-white">
                      <Zap size={14} className="mr-1" fill="white" />
                      Wireless Ready
                    </Badge>
                  </div>
                )}

                {/* Selected Indicator */}
                {isSelected && (
                  <div className="absolute top-4 left-4 w-8 h-8 bg-[#2ECC71] rounded-full flex items-center justify-center shadow-lg">
                    <Check size={20} className="text-white" strokeWidth={3} />
                  </div>
                )}

                {/* Vehicle Info Overlay */}
                <div className="absolute bottom-4 left-4 text-left">
                  <p className="text-white/80 text-sm font-medium">{vehicle.brand}</p>
                  <h3 className="text-white text-xl font-bold">{vehicle.model}</h3>
                  <p className="text-white/70 text-sm">{vehicle.color}</p>
                </div>
              </div>

              {/* Vehicle Stats */}
              <div className={`bg-white p-4 transition-colors ${
                isSelected ? 'bg-[#2ECC71]/5' : ''
              }`}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1F6AE1]/10 rounded-xl flex items-center justify-center">
                      <Battery size={20} className="text-[#1F6AE1]" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500">Battery</p>
                      <p className="font-semibold text-[#0F172A]">{vehicle.batteryCapacity} kWh</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#2ECC71]/10 rounded-xl flex items-center justify-center">
                      <Zap size={20} className="text-[#2ECC71]" />
                    </div>
                    <div className="text-left">
                      <p className="text-xs text-gray-500">Range</p>
                      <p className="font-semibold text-[#0F172A]">{vehicle.range} miles</p>
                    </div>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Continue Button */}
      <div className="pt-6">
        <Button 
          onClick={onComplete}
          disabled={selectedVehicle === null}
          className={`w-full h-14 rounded-2xl font-semibold shadow-lg transition-all ${
            selectedVehicle !== null
              ? 'bg-[#2ECC71] hover:bg-[#27AE60] text-white shadow-[#2ECC71]/30'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed shadow-none'
          }`}
        >
          Continue with Selected Vehicle
          <ArrowRight className="ml-2" size={20} />
        </Button>
      </div>
    </div>
  );
}