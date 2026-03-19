import { motion } from 'motion/react';
import { Shield, Search, AlertTriangle, Activity, Zap } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'TRON Wallet Security Check',
    description: 'Comprehensive security analysis of TRON wallet addresses with real-time blockchain verification.',
    color: '#00FFA3',
  },
  {
    icon: Search,
    title: 'TXID Verification',
    description: 'Verify transaction authenticity and trace USDT transfers on the TRON network instantly.',
    color: '#FF060A',
  },
  {
    icon: AlertTriangle,
    title: 'Scam Detection Engine',
    description: 'Advanced AI-powered detection system to identify fraudulent activities and suspicious patterns.',
    color: '#FFA500',
  },
  {
    icon: Activity,
    title: 'Risk Score Analysis',
    description: 'Detailed risk assessment with actionable insights to protect your crypto assets.',
    color: '#00FFA3',
  },
  {
    icon: Zap,
    title: 'Real-time Blockchain Scan',
    description: 'Lightning-fast scanning powered by direct TRON blockchain data integration.',
    color: '#FF060A',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="px-4 py-20 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Advanced Security Features
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Protect your TRON assets with military-grade blockchain security analysis
          </p>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="relative group"
          >
            <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full transition-all duration-300 group-hover:border-white/20">
              {/* Icon */}
              <motion.div
                className="mb-6 relative"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <div 
                  className="w-16 h-16 rounded-xl flex items-center justify-center relative"
                  style={{ 
                    backgroundColor: `${feature.color}20`,
                    boxShadow: `0 0 30px ${feature.color}30`
                  }}
                >
                  <feature.icon 
                    className="w-8 h-8" 
                    style={{ color: feature.color }}
                  />
                </div>
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-bold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {feature.description}
              </p>

              {/* Glow Effect on Hover */}
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{
                  background: `radial-gradient(circle at center, ${feature.color}10, transparent)`,
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}