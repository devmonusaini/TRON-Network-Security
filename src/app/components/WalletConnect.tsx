import { Wallet } from "lucide-react";
import { Button } from "./ui/button";

export const WalletConnect = ({ onConnect, connectedWallet }: any) => {
  return connectedWallet ? (
    <div className="bg-green-500/10 border border-green-500/30 px-6 py-3 rounded-xl">
      Connected: {connectedWallet.slice(0, 6)}...{connectedWallet.slice(-4)}
    </div>
  ) : (
    <Button onClick={onConnect}>
      <Wallet className="w-5 h-5 mr-2" />
      Connect TronLink
    </Button>
  );
};