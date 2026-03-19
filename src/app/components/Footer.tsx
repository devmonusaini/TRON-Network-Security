import { Shield, Twitter, Github, Mail, AlertCircle } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-8 h-8 text-[#FF060A]" />
              <span className="text-2xl font-bold text-white">SecureTRON</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Advanced TRON blockchain security verification platform. Protect your TRC20 USDT with real-time scam detection and wallet analysis.
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-[#1A103D]/50 border border-white/10 flex items-center justify-center hover:border-[#00FFA3]/50 hover:bg-[#00FFA3]/10 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5 text-gray-400" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-[#1A103D]/50 border border-white/10 flex items-center justify-center hover:border-[#00FFA3]/50 hover:bg-[#00FFA3]/10 transition-all duration-300"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5 text-gray-400" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-[#1A103D]/50 border border-white/10 flex items-center justify-center hover:border-[#00FFA3]/50 hover:bg-[#00FFA3]/10 transition-all duration-300"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 text-gray-400" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-[#00FFA3] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#00FFA3] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#00FFA3] transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#00FFA3] transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-bold mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-[#00FFA3] transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#00FFA3] transition-colors">
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-[#00FFA3] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Security Disclaimer */}
        <div className="bg-[#FF3B3B]/10 border border-[#FF3B3B]/30 rounded-xl p-4 mb-8">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-[#FF3B3B] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-gray-300">
                <strong className="text-[#FF3B3B]">Security Notice:</strong> We never request private keys or access your funds. This platform is for verification purposes only. Always verify transactions independently and never share your private keys or seed phrases with anyone.
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {currentYear} SecureTRON. All rights reserved. Built for the TRON community.
          </p>
        </div>
      </div>
    </footer>
  );
}
