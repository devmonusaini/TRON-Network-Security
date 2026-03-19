import { useState } from "react";
import { motion } from "motion/react";
import { Shield, Search, Wallet, AlertTriangle } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ScanResult } from "../App";
import { toast } from "sonner";
import { useTron } from "../hooks/useTron"; // ✅ IMPORT HOOK

interface HeroSectionProps {
  onScanComplete: (result: ScanResult) => void;
  onWalletConnect: (address: string) => void;
  connectedWallet: string | null;
}

export function HeroSection({
  onScanComplete,
  onWalletConnect,
  connectedWallet,
}: HeroSectionProps) {
  const [inputValue, setInputValue] = useState("");
  const [isScanning, setIsScanning] = useState(false);

  const { connectWallet, scanWallet } = useTron(); // ✅ USE HOOK

  // ✅ SCAN USING HOOK
  const handleScan = async () => {
    if (!inputValue.trim()) {
      toast.error("Please enter a TRON wallet address");
      return;
    }

    if (!inputValue.startsWith("T")) {
      toast.error("Invalid TRON address");
      return;
    }

    setIsScanning(true);

    try {
      const data = await scanWallet(inputValue);

      const result: ScanResult = {
        address: inputValue,
        network: "TRON (TRC20)",
        status: data.risk.status as any,
        riskScore: data.risk.score,
        balance: {
          trx: data.trx,
          usdt: data.usdt,
        },
        transactions: data.txs.length,
        contractInteractions: data.txs.filter(
          (tx: any) => tx.contractType !== 1
        ).length,
        tokenAuthenticity: true,
        isBlacklisted: data.risk.status === "blacklisted",
        alerts: generateAlerts(),
      };

      onScanComplete(result);
      toast.success("Scan completed successfully ✅");
    } catch (error) {
      console.error(error);
      toast.error("Failed to scan wallet");
    }

    setIsScanning(false);
  };

  // ✅ CONNECT USING HOOK (FIXED)
  const handleConnectWallet = async () => {
    const address = await connectWallet();

    if (address) {
      onWalletConnect(address);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 mt-10">
      {/* Animated Network Background */}
      <div className="absolute inset-0 overflow-hidden opacity-10 ">
        <img 
          src="https://images.unsplash.com/photo-1660836814985-8523a0d713b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwbmV0d29yayUyMGN5YmVyJTIwc2VjdXJpdHl8ZW58MXx8fHwxNzczOTA2NTc1fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Blockchain network"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Security Badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-8"
        >
          <div className="bg-gradient-to-r from-[#FF060A]/20 to-[#1A103D]/20 backdrop-blur-sm border border-[#FF060A]/30 rounded-full px-6 py-2">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#FF060A]" />
              <span className="text-sm font-semibold text-white">TRON Network Security</span>
            </div>
          </div>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-[#00FFA3] to-white bg-clip-text text-transparent"
        >
          Secure & Verify Your<br />
          <span className="text-[#FF060A]">TRON (TRC20) USDT</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
        >
          Detect scams, verify transactions, and analyze wallet safety instantly on the TRON blockchain.
        </motion.p>

        {/* Warning Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-8 bg-gradient-to-r from-[#FF3B3B]/10 to-[#FF060A]/10 border border-[#FF3B3B]/30 rounded-lg p-4 backdrop-blur-sm"
        >
          <div className="flex items-center justify-center gap-2 text-[#FF3B3B]">
            <AlertTriangle className="w-5 h-5" />
            <span className="font-medium">Never share your private keys or seed phrases with anyone</span>
          </div>
        </motion.div>

        {/* Scanner Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-8"
        >
          <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter TRON address"
                  className="pl-12 pr-4 py-6 bg-[#0B0F19] border-[#00FFA3]/20 focus:border-[#00FFA3] text-white placeholder:text-gray-500 rounded-xl"
                  disabled={isScanning}
                />
              </div>
              <Button
                onClick={handleScan}
                disabled={isScanning}
                className="bg-gradient-to-r from-[#00FFA3] to-[#00CC82] hover:from-[#00CC82] hover:to-[#00FFA3] text-black font-bold px-8 py-6 rounded-xl shadow-lg shadow-[#00FFA3]/20 transition-all duration-300"
              >
                {isScanning ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  >
                    <Shield className="w-5 h-5" />
                  </motion.div>
                ) : (
                  'Scan Now'
                )}
              </Button>
            </div>

            {/* Scanning Animation */}
            {isScanning && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6"
              >
                <div className="relative h-2 bg-[#0B0F19] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ x: '-100%' }}
                    animate={{ x: '100%' }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-[#00FFA3] to-transparent"
                  />
                </div>
                <p className="text-[#00FFA3] text-sm mt-3 font-medium">
                  Scanning TRON blockchain...
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Connect Wallet Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center gap-4"
        >
          {connectedWallet ? (
            <div className="bg-[#00FFA3]/10 border border-[#00FFA3]/30 rounded-xl px-6 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-[#00FFA3] rounded-full animate-pulse" />
                <div className="text-[#00FFA3] font-medium">
                   Connected: {connectedWallet.slice(0, 6)}...
                   {connectedWallet.slice(-4)}
                </div>
              </div>
            </div>
          ) : (
            <Button
              onClick={handleConnectWallet}
              variant="outline"
              className="border-[#FF060A]/50 hover:bg-[#FF060A]/10 hover:border-[#FF060A] text-white px-8 py-6 rounded-xl"
            >
              <Wallet className="w-5 h-5 mr-2" />
             Connect Wallet (TronLink)
            </Button>
          )}
          
          <p className="text-sm text-gray-400">
            For TRON wallets, use TronLink or compatible providers
          </p>
        </motion.div>
      </div>
    </section>
  );
}

function generateAlerts(): string[] {
  return [
    '⚠️ Suspicious transaction pattern',
    '🚫 Blacklisted wallet',
    '✅ Safe wallet',
  ];
}