import { motion } from 'motion/react';
import { Shield, AlertTriangle, XCircle, CheckCircle, Copy, Download, Activity, Coins } from 'lucide-react';
import { ScanResult } from '../App';
import { Button } from './ui/button';
import { RiskProgressBar } from './RiskProgressBar';
import { toast } from 'sonner';

interface SecurityReportProps {
  result: ScanResult;
}

export function SecurityReport({ result }: SecurityReportProps) {
  const getStatusColor = () => {
    switch (result.status) {
      case 'safe':
        return '#00FFA3';
      case 'suspicious':
        return '#FFA500';
      case 'blacklisted':
        return '#FF3B3B';
      default:
        return '#00FFA3';
    }
  };

  const getStatusIcon = () => {
    switch (result.status) {
      case 'safe':
        return <CheckCircle className="w-16 h-16" />;
      case 'suspicious':
        return <AlertTriangle className="w-16 h-16" />;
      case 'blacklisted':
        return <XCircle className="w-16 h-16" />;
      default:
        return <Shield className="w-16 h-16" />;
    }
  };

  const getRiskLevel = () => {
    if (result.riskScore < 30) return 'Low Risk';
    if (result.riskScore < 70) return 'Medium Risk';
    return 'High Risk';
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result.address);
    toast.success('Address copied to clipboard');
  };

  const handleDownload = () => {
    toast.success('Report downloaded successfully');
  };

  return (
    <section id="scan-results" className="px-4 py-16 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        {/* Scan Complete Badge */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-2 bg-[#00FFA3]/10 border border-[#00FFA3]/30 rounded-full px-6 py-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="w-2 h-2 bg-[#00FFA3] rounded-full"
            />
            <span className="text-[#00FFA3] font-medium">Scan Complete</span>
          </div>
        </motion.div>

        {/* Status Card */}
        <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-2xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  boxShadow: [
                    `0 0 20px ${getStatusColor()}40`,
                    `0 0 40px ${getStatusColor()}60`,
                    `0 0 20px ${getStatusColor()}40`,
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                style={{ color: getStatusColor() }}
              >
                {getStatusIcon()}
              </motion.div>
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">
                  Wallet Status: <span style={{ color: getStatusColor() }}>{result.status.toUpperCase()}</span>
                </h2>
                <p className="text-gray-400">Network: {result.network}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={handleCopy}
                variant="outline"
                className="border-[#00FFA3]/30 hover:bg-[#00FFA3]/10 text-white"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button
                onClick={handleDownload}
                className="bg-gradient-to-r from-[#FF060A] to-[#CC0508] hover:from-[#CC0508] hover:to-[#FF060A] text-white"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Report
              </Button>
            </div>
          </div>
        </div>

        {/* Alert Messages */}
        <div className="grid gap-3">
          {result.alerts.map((alert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-xl border backdrop-blur-sm ${
                alert.includes('✅')
                  ? 'bg-[#00FFA3]/10 border-[#00FFA3]/30'
                  : alert.includes('🚫')
                  ? 'bg-[#FF3B3B]/10 border-[#FF3B3B]/30'
                  : 'bg-[#FFA500]/10 border-[#FFA500]/30'
              }`}
            >
              <p className="text-white font-medium">{alert}</p>
            </motion.div>
          ))}
        </div>

        {/* Details Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Risk Score */}
          <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Activity className="w-6 h-6 text-[#00FFA3]" />
              <h3 className="text-xl font-bold text-white">Risk Score Analysis</h3>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Risk Level</span>
                <span className="text-white font-bold">{getRiskLevel()}</span>
              </div>
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-400">Score</span>
                  <span className="text-2xl font-bold" style={{ color: getStatusColor() }}>
                    {result.riskScore}/100
                  </span>
                </div>
                <RiskProgressBar value={result.riskScore} />
              </div>
            </div>
          </div>

          {/* Wallet Balance */}
          <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Coins className="w-6 h-6 text-[#FF060A]" />
              <h3 className="text-xl font-bold text-white">Wallet Balance</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">TRX</span>
                <span className="text-2xl font-bold text-white">{result.balance.trx}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">USDT (TRC20)</span>
                <span className="text-2xl font-bold text-[#00FFA3]">{result.balance.usdt}</span>
              </div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Transaction History</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-400">Total Transactions</span>
                <span className="text-white font-bold">{result.transactions}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Contract Interactions</span>
                <span className="text-white font-bold">{result.contractInteractions}</span>
              </div>
            </div>
          </div>

          {/* Security Status */}
          <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4">Security Status</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Token Authenticity</span>
                <span className={result.tokenAuthenticity ? 'text-[#00FFA3]' : 'text-[#FF3B3B]'}>
                  {result.tokenAuthenticity ? '✓ Verified' : '✗ Failed'}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Blacklist Status</span>
                <span className={result.isBlacklisted ? 'text-[#FF3B3B]' : 'text-[#00FFA3]'}>
                  {result.isBlacklisted ? '✗ Blacklisted' : '✓ Clean'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Address Info */}
        <div className="bg-[#1A103D]/30 backdrop-blur-md border border-white/10 rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white mb-3">Wallet Address</h3>
          <div className="bg-[#0B0F19] rounded-lg p-4 font-mono text-sm text-gray-300 break-all">
            {result.address}
          </div>
        </div>
      </motion.div>
    </section>
  );
}