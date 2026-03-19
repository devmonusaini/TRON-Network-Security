import { motion } from 'motion/react';
import { FileText, Database, Shield, FileCheck } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Enter Wallet Address / TXID',
    description: 'Input your TRON wallet address or transaction hash to begin the security analysis.',
  },
  {
    number: '02',
    icon: Database,
    title: 'System Scans TRON Blockchain',
    description: 'Our advanced engine scans the entire TRON blockchain for transaction history and patterns.',
  },
  {
    number: '03',
    icon: Shield,
    title: 'Security Engine Analyzes Behavior',
    description: 'AI-powered algorithms detect suspicious activities, scams, and security threats.',
  },
  {
    number: '04',
    icon: FileCheck,
    title: 'Instant Report Generated',
    description: 'Receive a comprehensive security report with actionable insights and risk assessment.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="px-4 py-20 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Security scanning made simple in four easy steps
          </p>
        </motion.div>
      </div>

      <div className="relative">
        {/* Connection Line */}
        <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-[#00FFA3]/0 via-[#00FFA3]/50 to-[#00FFA3]/0 transform -translate-y-1/2" />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative"
            >
              <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-8 h-full hover:border-[#00FFA3]/30 transition-all duration-300">
                {/* Step Number */}
                <div className="text-6xl font-bold text-[#00FFA3]/20 mb-4">
                  {step.number}
                </div>

                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="mb-6"
                >
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#00FFA3]/20 to-[#FF060A]/20 border border-[#00FFA3]/30 flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-[#00FFA3]" />
                  </div>
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {step.description}
                </p>

                {/* Arrow for larger screens */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-[#00FFA3]"
                    >
                      →
                    </motion.div>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}