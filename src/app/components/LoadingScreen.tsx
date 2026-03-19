import { motion } from 'motion/react';
import { Shield } from 'lucide-react';

export function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#0B0F19] flex items-center justify-center"
    >
      <div className="text-center">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 360],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="mb-6 inline-block"
        >
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#FF060A] to-[#00FFA3] flex items-center justify-center shadow-lg shadow-[#00FFA3]/50">
            <Shield className="w-10 h-10 text-white" />
          </div>
        </motion.div>
        
        <motion.h2
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-2xl font-bold text-white mb-2"
        >
          SecureTRON
        </motion.h2>
        
        <p className="text-gray-400">Initializing security scanner...</p>
      </div>
    </motion.div>
  );
}
