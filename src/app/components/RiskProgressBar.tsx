import { motion } from 'motion/react';

interface RiskProgressBarProps {
  value: number;
  className?: string;
}

export function RiskProgressBar({ value, className = '' }: RiskProgressBarProps) {
  const getColor = () => {
    if (value < 30) return '#00FFA3';
    if (value < 70) return '#FFA500';
    return '#FF3B3B';
  };

  return (
    <div className={`relative h-3 w-full overflow-hidden rounded-full bg-[#0B0F19] ${className}`}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className="h-full rounded-full relative"
        style={{
          background: `linear-gradient(90deg, ${getColor()}, ${getColor()}dd)`,
          boxShadow: `0 0 10px ${getColor()}80`,
        }}
      >
        <motion.div
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute inset-0 w-full"
          style={{
            background: `linear-gradient(90deg, transparent, ${getColor()}40, transparent)`,
          }}
        />
      </motion.div>
    </div>
  );
}
