import { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorks } from './components/HowItWorks';
import { SecurityReport } from './components/SecurityReport';
import { TrustSection } from './components/TrustSection';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { LoadingScreen } from './components/LoadingScreen';
import { Toaster } from './components/ui/sonner';
import { ThemeProvider } from 'next-themes';

export interface ScanResult {
  address: string;
  network: string;
  status: 'safe' | 'suspicious' | 'blacklisted';
  riskScore: number;
  balance: {
    trx: string;
    usdt: string;
  };
  transactions: number;
  contractInteractions: number;
  tokenAuthenticity: boolean;
  isBlacklisted: boolean;
  alerts: string[];
}

export default function App() {
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [connectedWallet, setConnectedWallet] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <AnimatePresence>
        {isLoading && <LoadingScreen />}
      </AnimatePresence>

      <div className="min-h-screen bg-background relative overflow-hidden">
        {/* Background Effects */}
        <div className="fixed inset-0 pointer-events-none dark:block hidden">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#FF060A] opacity-10 blur-[150px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#1A103D] opacity-20 blur-[120px] rounded-full" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#00FFA3] opacity-5 blur-[100px] rounded-full" />
        </div>

        {/* Navbar */}
        <Navbar />

        {/* Content */}
        <div className="relative z-10">
          <HeroSection 
            onScanComplete={setScanResult}
            onWalletConnect={setConnectedWallet}
            connectedWallet={connectedWallet}
          />
          
          {scanResult && <SecurityReport result={scanResult} />}
          
          <FeaturesSection />
          <HowItWorks />
          <TrustSection />
          <Footer />
        </div>
      </div>
      <Toaster />
      <ScrollToTop />
    </ThemeProvider>
  );
}