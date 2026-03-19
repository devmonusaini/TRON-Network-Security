import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { TronLogo } from "./TronLogo";
import { Wallet, Menu, X } from "lucide-react";
import { useTron } from "../hooks/useTron";

interface NavbarProps {
  connectedWallet: string | null;
  onWalletConnect: (address: string) => void;
}

export function Navbar({ connectedWallet, onWalletConnect }: NavbarProps) {
  const { connectWallet } = useTron();
  const [isOpen, setIsOpen] = useState(false); // ✅ mobile state

  const handleConnectWallet = async () => {
    const address = await connectWallet();
    if (address) {
      onWalletConnect(address);
      setIsOpen(false); // close menu on connect
    }
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-4"
    >
      <div className="max-w-7xl mx-auto">
        <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl px-6 py-4 shadow-2xl">
          
          <div className="flex items-center justify-between">

            {/* 🔥 LOGO */}
            <div className="flex items-center gap-3">
              <motion.div
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF060A] to-[#CC0508] flex items-center justify-center p-1"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <TronLogo className="w-full h-full" />
              </motion.div>

              <div>
                <h1 className="text-xl font-bold text-white">SecureTRON</h1>
                <p className="text-xs text-gray-400">TRC20 Security</p>
              </div>
            </div>

            {/* 🔥 DESKTOP NAV */}
            <div className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-300 hover:text-[#00FFA3]">
                Features
              </a>
              <a href="#how-it-works" className="text-gray-300 hover:text-[#00FFA3]">
                How It Works
              </a>
              <a href="#about" className="text-gray-300 hover:text-[#00FFA3]">
                About
              </a>
            </div>

            {/* 🔥 DESKTOP WALLET */}
            <div className="hidden md:block">
              {connectedWallet ? (
                <div className="bg-[#00FFA3]/10 border border-[#00FFA3]/30 px-4 py-2 rounded-xl text-[#00FFA3] text-sm">
                  {connectedWallet.slice(0, 6)}...
                  {connectedWallet.slice(-4)}
                </div>
              ) : (
                <Button
                  onClick={handleConnectWallet}
                  className="bg-[#FF060A] hover:bg-[#CC0508] text-white"
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Connect TronLink
                </Button>
              )}
            </div>

            {/* 🔥 MOBILE MENU BUTTON */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>

          {/* 🔥 MOBILE MENU */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 10 }}
                exit={{ opacity: 0, y: -20 }}
                className="md:hidden mt-4 bg-[#0F0825] rounded-xl p-4 space-y-4"
              >
                <a
                  href="#features"
                  className="block text-gray-300 hover:text-[#00FFA3]"
                  onClick={() => setIsOpen(false)}
                >
                  Features
                </a>
                <a
                  href="#how-it-works"
                  className="block text-gray-300 hover:text-[#00FFA3]"
                  onClick={() => setIsOpen(false)}
                >
                  How It Works
                </a>
                <a
                  href="#about"
                  className="block text-gray-300 hover:text-[#00FFA3]"
                  onClick={() => setIsOpen(false)}
                >
                  About
                </a>

                {/* 🔥 MOBILE WALLET */}
                {connectedWallet ? (
                  <div className="bg-[#00FFA3]/10 border border-[#00FFA3]/30 px-4 py-2 rounded-xl text-[#00FFA3] text-sm text-center">
                    {connectedWallet.slice(0, 6)}...
                    {connectedWallet.slice(-4)}
                  </div>
                ) : (
                  <Button
                    onClick={handleConnectWallet}
                    className="w-full bg-[#FF060A] hover:bg-[#CC0508] text-white"
                  >
                    <Wallet className="w-4 h-4 mr-2" />
                    Connect TronLink
                  </Button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

        </div>
      </div>
    </motion.nav>
  );
}