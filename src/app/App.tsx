import { useState } from 'react';
import { SplashScreen } from '@/app/screens/v2/SplashScreen';
import { LoginScreen } from '@/app/screens/v2/LoginScreen';
import { VehicleSelectionScreen } from '@/app/screens/v2/VehicleSelectionScreen';
import { HomeDashboardScreen } from '@/app/screens/v2/HomeDashboardScreen';
import { MapStationScreen } from '@/app/screens/v2/MapStationScreen';
import { StationDetailsScreen } from '@/app/screens/v2/StationDetailsScreen';
import { ParkingAlignmentScreen } from '@/app/screens/v2/ParkingAlignmentScreen';
import { SafetyCheckScreen } from '@/app/screens/v2/SafetyCheckScreen';
import { SafetyCheckScanResultScreen } from '@/app/screens/v2/SafetyCheckScanResultScreen';
import { ChargingInProgressScreen } from '@/app/screens/v2/ChargingInProgressScreen';
import { ChargingCompletedScreen } from '@/app/screens/v2/ChargingCompletedScreen';
import { PaymentInvoiceScreen } from '@/app/screens/v2/PaymentInvoiceScreen';
import { ChargingHistoryScreen } from '@/app/screens/v2/ChargingHistoryScreen';
import { ProfileScreen } from '@/app/screens/v2/ProfileScreen';
import { SettingsScreen } from '@/app/screens/v2/SettingsScreen';
import { TroubleshootFaultScreen } from '@/app/screens/v2/TroubleshootFaultScreen';

type SessionEndStatus = 'completed' | 'interrupted' | 'failed';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [sessionEndStatus, setSessionEndStatus] = useState<SessionEndStatus>('completed');
  const [sessionFailureReason, setSessionFailureReason] = useState<string | undefined>();
  const [currentFaultType, setCurrentFaultType] = useState<string>('misalignment');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'splash':
        return <SplashScreen onComplete={() => setCurrentScreen('login')} />;
      
      case 'login':
        return <LoginScreen onLogin={() => setCurrentScreen('vehicle-selection')} />;
      
      case 'vehicle-selection':
        return <VehicleSelectionScreen onComplete={() => setCurrentScreen('home')} />;
      
      case 'home':
        return (
          <HomeDashboardScreen
            onFindStation={() => setCurrentScreen('map')}
            onStartCharging={() => setCurrentScreen('map')}
            onNavigate={(screen) => {
              if (screen === 'home') setCurrentScreen('home');
              if (screen === 'map') setCurrentScreen('map');
              if (screen === 'history') setCurrentScreen('history');
              if (screen === 'profile') setCurrentScreen('profile');
            }}
          />
        );
      
      case 'map':
        return (
          <MapStationScreen
            onStationSelect={() => setCurrentScreen('station-details')}
            onNavigate={(screen) => {
              if (screen === 'home') setCurrentScreen('home');
              if (screen === 'map') setCurrentScreen('map');
              if (screen === 'history') setCurrentScreen('history');
              if (screen === 'profile') setCurrentScreen('profile');
            }}
          />
        );
      
      case 'station-details':
        return (
          <StationDetailsScreen
            onBack={() => setCurrentScreen('map')}
            onNavigate={() => setCurrentScreen('parking-alignment')}
          />
        );
      
      case 'parking-alignment':
        return (
          <ParkingAlignmentScreen
            onBack={() => setCurrentScreen('station-details')}
            onConfirm={() => setCurrentScreen('safety-check-scan')}
          />
        );
      
      case 'safety-check':
        return (
          <SafetyCheckScreen
            onBack={() => setCurrentScreen('parking-alignment')}
            onComplete={() => setCurrentScreen('charging-in-progress')}
          />
        );
      
      case 'safety-check-scan':
        return (
          <SafetyCheckScanResultScreen
            onBack={() => setCurrentScreen('parking-alignment')}
            onStartCharging={() => {
              setSessionEndStatus('completed');
              setSessionFailureReason(undefined);
              setCurrentScreen('charging-in-progress');
            }}
            onTroubleshoot={(faultType) => {
              setCurrentFaultType(faultType);
              setCurrentScreen('troubleshoot');
            }}
            simulateFailure={false} // Set to true to test fault flow
          />
        );
      
      case 'troubleshoot':
        return (
          <TroubleshootFaultScreen
            faultType={currentFaultType as any}
            onBack={() => setCurrentScreen('charging-in-progress')}
            onNavigate={(screen) => {
              if (screen === 'parking-alignment') {
                setCurrentScreen('parking-alignment');
              } else if (screen === 'safety-check-scan') {
                setCurrentScreen('safety-check-scan');
              } else if (screen === 'session-summary') {
                setSessionEndStatus('interrupted');
                setSessionFailureReason(
                  currentFaultType === 'misalignment' ? 'Stopped due to misalignment' :
                  currentFaultType === 'over-temperature' ? 'Over-temperature warning' :
                  currentFaultType === 'foreign-object' ? 'Foreign object detected' :
                  'Connection lost'
                );
                setCurrentScreen('charging-completed');
              } else if (screen === 'support') {
                // Handle support navigation
                alert('Support contact would open here');
              }
            }}
          />
        );
      
      case 'charging-in-progress':
        return (
          <ChargingInProgressScreen
            onBack={() => setCurrentScreen('home')}
            onComplete={() => {
              setSessionEndStatus('completed');
              setSessionFailureReason(undefined);
              setCurrentScreen('charging-completed');
            }}
            onFault={(faultType) => {
              setCurrentFaultType(faultType);
              setCurrentScreen('troubleshoot');
            }}
          />
        );
      
      case 'charging-completed':
        return (
          <ChargingCompletedScreen
            onViewBill={() => setCurrentScreen('payment')}
            onHome={() => setCurrentScreen('home')}
            endStatus={sessionEndStatus}
            failureReason={sessionFailureReason}
          />
        );
      
      case 'payment':
        return (
          <PaymentInvoiceScreen
            onBack={() => setCurrentScreen('charging-completed')}
            onPaymentComplete={() => setCurrentScreen('home')}
          />
        );
      
      case 'history':
        return (
          <ChargingHistoryScreen
            onNavigate={(screen) => {
              if (screen === 'home') setCurrentScreen('home');
              if (screen === 'map') setCurrentScreen('map');
              if (screen === 'history') setCurrentScreen('history');
              if (screen === 'profile') setCurrentScreen('profile');
            }}
            onSessionSelect={(session) => {
              // Navigate to session summary with session details
              setSessionEndStatus(session.status);
              setSessionFailureReason(session.failureReason);
              setCurrentScreen('charging-completed');
            }}
          />
        );
      
      case 'profile':
        return (
          <ProfileScreen
            onNavigate={(screen) => {
              if (screen === 'home') setCurrentScreen('home');
              if (screen === 'map') setCurrentScreen('map');
              if (screen === 'history') setCurrentScreen('history');
              if (screen === 'profile') setCurrentScreen('profile');
            }}
            onSettings={() => setCurrentScreen('settings')}
          />
        );
      
      case 'settings':
        return (
          <SettingsScreen
            onBack={() => setCurrentScreen('profile')}
          />
        );
      
      default:
        return <SplashScreen onComplete={() => setCurrentScreen('login')} />;
    }
  };

  return (
    <div className="size-full flex items-center justify-center bg-gray-100">
      {/* Mobile Frame */}
      <div className="w-full max-w-md h-screen bg-white shadow-2xl overflow-hidden relative">
        {renderScreen()}
      </div>
    </div>
  );
}
