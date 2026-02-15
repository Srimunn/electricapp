import { ArrowLeft, CreditCard, Smartphone, Wallet, Download, Check, Zap, Clock, DollarSign } from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import { useState } from 'react';
import { Badge } from '@/app/components/ui/badge';

interface PaymentInvoiceScreenProps {
  onBack: () => void;
  onPaymentComplete: () => void;
}

export function PaymentInvoiceScreen({ onBack, onPaymentComplete }: PaymentInvoiceScreenProps) {
  const [selectedPayment, setSelectedPayment] = useState<'wallet' | 'upi' | 'card'>('wallet');
  const [isPaying, setIsPaying] = useState(false);

  const invoiceData = {
    sessionId: 'CS-2026-0126-4782',
    date: 'January 26, 2026',
    time: '3:13 PM',
    location: 'Downtown Charging Hub',
    vehicle: 'Tesla Model 3',
    energyUsed: 24.8,
    duration: 28,
    pricePerKwh: 0.35,
    subtotal: 8.68,
    tax: 0.69,
    total: 9.37,
  };

  const paymentMethods = [
    {
      id: 'wallet' as const,
      name: 'EV Wallet',
      icon: Wallet,
      detail: 'Balance: $248.50',
      recommended: true,
    },
    {
      id: 'upi' as const,
      name: 'UPI Payment',
      icon: Smartphone,
      detail: 'Google Pay, PhonePe, Paytm',
      recommended: false,
    },
    {
      id: 'card' as const,
      name: 'Credit/Debit Card',
      icon: CreditCard,
      detail: 'Visa, Mastercard, Amex',
      recommended: false,
    },
  ];

  const handlePayment = () => {
    setIsPaying(true);
    setTimeout(() => {
      onPaymentComplete();
    }, 2000);
  };

  return (
    <div className="h-screen bg-[#F8FAFC] flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#0F172A] to-[#1e293b] px-6 pt-8 pb-16 safe-area-top">
        <button onClick={onBack} className="mb-6 text-white flex items-center gap-2">
          <ArrowLeft size={24} />
        </button>
        <h1 className="text-3xl font-bold text-white mb-2">Payment & Invoice</h1>
        <p className="text-gray-300">Session #{invoiceData.sessionId}</p>
      </div>

      {/* Content */}
      <div className="flex-1 -mt-8 px-6 pb-6 overflow-y-auto">
        {/* Invoice Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-[#0F172A]">Invoice Details</h2>
            <Badge className="bg-[#2ECC71] text-white hover:bg-[#2ECC71]">Completed</Badge>
          </div>

          {/* Session Info */}
          <div className="bg-gradient-to-br from-[#1F6AE1]/5 to-[#2ECC71]/5 rounded-2xl p-5 mb-6 border border-gray-200">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500 mb-1">Date</p>
                <p className="font-semibold text-[#0F172A]">{invoiceData.date}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">Time</p>
                <p className="font-semibold text-[#0F172A]">{invoiceData.time}</p>
              </div>
            </div>
            <div className="mb-4">
              <p className="text-xs text-gray-500 mb-1">Location</p>
              <p className="font-semibold text-[#0F172A]">{invoiceData.location}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Vehicle</p>
              <p className="font-semibold text-[#0F172A]">{invoiceData.vehicle}</p>
            </div>
          </div>

          {/* Charging Details */}
          <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#2ECC71]/10 rounded-xl flex items-center justify-center">
                  <Zap size={20} className="text-[#2ECC71]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0F172A]">Energy Delivered</p>
                  <p className="text-xs text-gray-500">{invoiceData.energyUsed} kWh × ${invoiceData.pricePerKwh}</p>
                </div>
              </div>
              <p className="font-bold text-[#0F172A]">${invoiceData.subtotal.toFixed(2)}</p>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Clock size={20} className="text-gray-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#0F172A]">Duration</p>
                  <p className="text-xs text-gray-500">{invoiceData.duration} minutes</p>
                </div>
              </div>
              <p className="font-bold text-[#0F172A]">Included</p>
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="space-y-3 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <p className="text-gray-600">Subtotal</p>
              <p className="font-semibold text-[#0F172A]">${invoiceData.subtotal.toFixed(2)}</p>
            </div>
            <div className="flex items-center justify-between text-sm">
              <p className="text-gray-600">Tax (8%)</p>
              <p className="font-semibold text-[#0F172A]">${invoiceData.tax.toFixed(2)}</p>
            </div>
          </div>

          {/* Total Amount */}
          <div className="bg-gradient-to-br from-[#1F6AE1]/10 to-[#1F6AE1]/20 rounded-2xl p-5 border border-[#1F6AE1]/30">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-[#1F6AE1] rounded-xl flex items-center justify-center shadow-lg">
                  <DollarSign size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Amount</p>
                  <p className="text-4xl font-bold text-[#0F172A]">${invoiceData.total.toFixed(2)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method Selection */}
        <div className="bg-white rounded-3xl shadow-xl p-6 mb-6 border border-gray-100">
          <h2 className="text-lg font-bold text-[#0F172A] mb-4">Select Payment Method</h2>
          
          <div className="space-y-3">
            {paymentMethods.map((method) => {
              const Icon = method.icon;
              const isSelected = selectedPayment === method.id;
              
              return (
                <button
                  key={method.id}
                  onClick={() => setSelectedPayment(method.id)}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all ${
                    isSelected
                      ? 'bg-[#2ECC71]/10 border-2 border-[#2ECC71] shadow-md'
                      : 'bg-gray-50 border-2 border-transparent hover:border-gray-200'
                  }`}
                >
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                    isSelected ? 'bg-[#2ECC71]' : 'bg-white'
                  }`}>
                    <Icon size={24} className={isSelected ? 'text-white' : 'text-gray-600'} />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-semibold text-[#0F172A]">{method.name}</p>
                      {method.recommended && (
                        <Badge className="bg-[#1F6AE1] text-white text-xs hover:bg-[#1F6AE1]">
                          Recommended
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{method.detail}</p>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 bg-[#2ECC71] rounded-full flex items-center justify-center">
                      <Check size={16} className="text-white" strokeWidth={3} />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pb-6">
          <Button
            onClick={handlePayment}
            disabled={isPaying}
            className={`w-full h-14 rounded-2xl font-semibold shadow-lg transition-all ${
              isPaying
                ? 'bg-[#FACC15] text-[#0F172A]'
                : 'bg-[#2ECC71] hover:bg-[#27AE60] text-white shadow-[#2ECC71]/30'
            }`}
          >
            {isPaying ? (
              <>
                <div className="w-5 h-5 border-3 border-[#0F172A] border-t-transparent rounded-full animate-spin mr-2"></div>
                Processing Payment...
              </>
            ) : (
              <>
                <DollarSign className="mr-2" size={20} />
                Pay ${invoiceData.total.toFixed(2)} Now
              </>
            )}
          </Button>

          <Button
            variant="outline"
            className="w-full h-12 rounded-2xl border-2 border-[#1F6AE1] text-[#1F6AE1] hover:bg-[#1F6AE1]/5 font-semibold"
          >
            <Download className="mr-2" size={18} />
            Download Invoice
          </Button>
        </div>
      </div>
    </div>
  );
}
