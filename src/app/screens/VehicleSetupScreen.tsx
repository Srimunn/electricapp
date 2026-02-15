import { ArrowRight } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Switch } from '@/app/components/ui/switch';
import { useState } from 'react';

interface VehicleSetupScreenProps {
  onComplete: () => void;
}

export function VehicleSetupScreen({ onComplete }: VehicleSetupScreenProps) {
  const [vehicleModel, setVehicleModel] = useState('');
  const [batteryCapacity, setBatteryCapacity] = useState('');
  const [wirelessCompatible, setWirelessCompatible] = useState(true);

  return (
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col px-6 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Setup Your Vehicle</h1>
        <p className="text-gray-500">Tell us about your electric vehicle</p>
      </div>

      {/* Form */}
      <div className="flex-1 space-y-6">
        {/* Vehicle Model */}
        <div className="space-y-2">
          <Label htmlFor="vehicle-model" className="text-gray-700 font-medium">
            Vehicle Model
          </Label>
          <Select value={vehicleModel} onValueChange={setVehicleModel}>
            <SelectTrigger id="vehicle-model" className="h-14 rounded-2xl border-gray-200">
              <SelectValue placeholder="Select your vehicle model" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tesla-model-3">Tesla Model 3</SelectItem>
              <SelectItem value="tesla-model-y">Tesla Model Y</SelectItem>
              <SelectItem value="tesla-model-s">Tesla Model S</SelectItem>
              <SelectItem value="nissan-leaf">Nissan Leaf</SelectItem>
              <SelectItem value="chevy-bolt">Chevrolet Bolt EV</SelectItem>
              <SelectItem value="ford-mustang-mach-e">Ford Mustang Mach-E</SelectItem>
              <SelectItem value="hyundai-ioniq-5">Hyundai Ioniq 5</SelectItem>
              <SelectItem value="volkswagen-id4">Volkswagen ID.4</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Battery Capacity */}
        <div className="space-y-2">
          <Label htmlFor="battery-capacity" className="text-gray-700 font-medium">
            Battery Capacity (kWh)
          </Label>
          <Input
            id="battery-capacity"
            type="number"
            placeholder="e.g., 75"
            value={batteryCapacity}
            onChange={(e) => setBatteryCapacity(e.target.value)}
            className="h-14 rounded-2xl border-gray-200"
          />
        </div>

        {/* Wireless Charging Compatible */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-6 border border-blue-100">
          <div className="flex items-center justify-between">
            <div className="flex-1 pr-4">
              <Label htmlFor="wireless-compatible" className="text-gray-900 font-semibold text-base">
                Wireless Charging Compatible
              </Label>
              <p className="text-sm text-gray-600 mt-1">
                Your vehicle supports wireless charging
              </p>
            </div>
            <Switch
              id="wireless-compatible"
              checked={wirelessCompatible}
              onCheckedChange={setWirelessCompatible}
              className="data-[state=checked]:bg-blue-500"
            />
          </div>
        </div>

        {/* Info Card */}
        <div className="bg-blue-50 rounded-2xl p-4 border border-blue-100">
          <p className="text-sm text-blue-900">
            💡 <span className="font-medium">Tip:</span> Make sure your vehicle has wireless charging capability installed. Contact your dealer if you're unsure.
          </p>
        </div>
      </div>

      {/* Continue Button */}
      <div className="pt-6">
        <Button 
          onClick={onComplete}
          className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30"
        >
          Save and Continue
          <ArrowRight className="ml-2" size={20} />
        </Button>
      </div>
    </div>
  );
}
