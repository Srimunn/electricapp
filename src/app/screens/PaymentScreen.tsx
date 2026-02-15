import { ArrowLeft, CreditCard, Smartphone, Wallet, Download, CheckCircle2 } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { Badge } from '@/app/components/ui/badge';
import { useState } from 'react';

interface PaymentScreenProps {
  onBack: () => void;
  onPaymentComplete: () => void;
}

export function PaymentScreen({ onBack, onPaymentComplete }: PaymentScreenProps) {
  const [selectedPayment, setSelectedPayment] = useState('card');
  const [isPaying, setIsPaying] = useState(false);

  const paymentMethods = [
    { id: 'card', name: 'Credit Card', icon: CreditCard, details: '**** **** **** 4242' },
    { id: 'apple', name: 'Apple Pay', icon: Smartphone, details: 'iPhone 12 Pro' },
    { id: 'google', name: 'Google Pay', icon: Wallet, details: 'Primary Account' },
  ];

  const handlePayment = () => {
    setIsPaying(true);
    setTimeout(() => {
      onPaymentComplete();
    }, 2000);
  };

  return (
    <div className="h-screen bg-gradient-to-b from-gray-50 to-white flex flex-col">
      {/* Header */}
      <div className="px-6 pt-8 pb-6 safe-area-top">
        <button onClick={onBack} className="mb-6 text-gray-900">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Payment</h1>
        <p className="text-gray-500">Complete your charging session payment</p>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 space-y-6">
        {/* Cost Breakdown */}
        <div className="bg-white rounded-3xl shadow-lg p-6 border border-gray-100">
          <h2 className="font-semibold text-gray-900 mb-4">Cost Breakdown</h2>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Energy (42 kWh × $0.35)</span>
              <span className="font-semibold text-gray-900">$14.70</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Service Fee</span>
              <span className="font-semibold text-gray-900">$0.00</span>
            </div>
            <div className="flex justify-between items-center text-green-600">
              <span>First-time User Discount</span>
              <span className="font-semibold">-$0.00</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t border-gray-200">
              <span className="text-gray-900 font-semibold text-lg">Total Amount</span>
              <span className="text-blue-600 font-bold text-2xl">$14.70</span>
            </div>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div>
          <h2 className="font-semibold text-gray-900 mb-3">Payment Method</h2>
          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              const isSelected = selectedPayment === method.id;

              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`w-full rounded-2xl p-4 border-2 transition-all ${
                    isSelected
                      ? 'bg-blue-50 border-blue-500'
                      : 'bg-white border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-blue-500' : 'bg-gray-100'
                    }`}>
                      <Icon size={24} className={isSelected ? 'text-white' : 'text-gray-600'} />
                    </div>
                    <div className="flex-1 text-left">
                      <h3 className="font-semibold text-gray-900">{method.name}</h3>
                      <p className="text-sm text-gray-500">{method.details}</p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 size={24} className="text-blue-500" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Add New Payment Method */}
        <button className="w-full rounded-2xl p-4 border-2 border-dashed border-gray-300 hover:border-blue-400 hover:bg-blue-50 transition-all">
          <span className="text-blue-600 font-semibold">+ Add New Payment Method</span>
        </button>

        {/* Security Badge */}
        <div className="bg-gray-50 rounded-2xl p-4 border border-gray-200">
          <div className="flex items-center gap-3">
            <div className="text-2xl">🔒</div>
            <div>
              <p className="text-sm text-gray-700">
                Your payment is secured with end-to-end encryption
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-6 pb-8 space-y-3">
        <Button
          onClick={handlePayment}
          disabled={isPaying}
          className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30"
        >
          {isPaying ? (
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Processing...
            </div>
          ) : (
            <>Pay Now - $14.70</>
          )}
        </Button>
        <Button
          variant="outline"
          className="w-full h-14 rounded-2xl border-2 border-gray-300 text-gray-700 font-semibold hover:bg-gray-50"
        >
          <Download className="mr-2" size={20} />
          Download Invoice
        </Button>
      </div>
    </div>
  );
}
