import { motion } from 'motion/react';
import { CheckCircle, Shield, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';

export function TrustSection() {
  const [walletsScanned, setWalletsScanned] = useState(500000);

  useEffect(() => {
    const interval = setInterval(() => {
      setWalletsScanned(prev => prev + Math.floor(Math.random() * 5));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="px-4 py-20 max-w-7xl mx-auto">
      <div className="relative">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#00FFA3]/5 via-[#FF060A]/5 to-[#1A103D]/5 rounded-3xl blur-3xl" />

        <div className="relative bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-3xl p-12">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Trusted by the TRON Community
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Industry-leading security verification powered by real-time blockchain data
              </p>
            </motion.div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-[#00FFA3] mb-2">
                {walletsScanned.toLocaleString()}+
              </div>
              <div className="text-gray-400">Wallets Scanned</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-[#FF060A] mb-2">
                99.9%
              </div>
              <div className="text-gray-400">Accuracy Rate</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-5xl font-bold text-[#00FFA3] mb-2">
                &lt;3s
              </div>
              <div className="text-gray-400">Average Scan Time</div>
            </motion.div>
          </div>

          {/* Trust Badges */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                title: 'TRON Blockchain Verified Data',
                description: 'Direct integration with TRON network for accurate real-time data',
                color: '#00FFA3',
              },
              {
                icon: Zap,
                title: 'Real-time TRC20 Scanning',
                description: 'Instant verification of USDT transactions and wallet security',
                color: '#FF060A',
              },
              {
                icon: CheckCircle,
                title: 'Advanced Anti-Scam Detection',
                description: 'AI-powered pattern recognition to identify fraudulent activities',
                color: '#00FFA3',
              },
            ].map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-[#0B0F19]/50 border border-white/5 rounded-xl p-6 hover:border-white/10 transition-all duration-300"
              >
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="mb-4"
                >
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{ 
                      backgroundColor: `${badge.color}20`,
                      boxShadow: `0 0 20px ${badge.color}30`
                    }}
                  >
                    <badge.icon 
                      className="w-6 h-6" 
                      style={{ color: badge.color }}
                    />
                  </div>
                </motion.div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {badge.title}
                </h3>
                <p className="text-sm text-gray-400">
                  {badge.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}