import { toast } from "sonner";

const USDT_CONTRACT = "TXLAQ63Xg1NAzckPwKHvzw7CSEmLMEqcdj";

// ✅ Wait until TronLink injects tronWeb
const waitForTronWeb = (): Promise<any> => {
  return new Promise((resolve, reject) => {
    let attempts = 0;

    const check = () => {
      if (window.tronWeb && window.tronWeb.defaultAddress?.base58) {
        resolve(window.tronWeb);
      } else {
        attempts++;
        if (attempts > 10) {
          reject("TronLink not detected");
        } else {
          setTimeout(check, 500);
        }
      }
    };

    check();
  });
};

export const useTron = () => {

  // ✅ FIXED CONNECT WALLET
  const connectWallet = async () => {
    try {
      const tronWeb = await waitForTronWeb();

      const address = tronWeb.defaultAddress.base58;

      if (!address) {
        toast.error("Please unlock TronLink wallet");
        return null;
      }

      toast.success("TronLink connected ✅");
      return address;

    } catch (error) {
      console.error(error);
      toast.error("Install or open TronLink wallet");
      return null;
    }
  };

  // ✅ SAFE TRX BALANCE
  const getTrxBalance = async (address: string) => {
    try {
      if (!window.tronWeb?.trx) throw new Error();

      const balance = await window.tronWeb.trx.getBalance(address);
      return window.tronWeb.fromSun(balance);
    } catch {
      return "0";
    }
  };

  // ✅ SAFE USDT BALANCE
  const getUsdtBalance = async (address: string) => {
    try {
      if (!window.tronWeb?.contract) throw new Error();

      const contract = await window.tronWeb.contract().at(USDT_CONTRACT);
      const balance = await contract.balanceOf(address).call();

      return (Number(balance) / 1e6).toFixed(2);
    } catch {
      return "0";
    }
  };

  // ✅ SAFE TRANSACTIONS FETCH
  const getTransactions = async (address: string) => {
    try {
      const res = await fetch(
        `https://apilist.tronscan.org/api/transaction?address=${address}&limit=10`
      );

      const data = await res.json();
      return data?.data || [];
    } catch {
      return [];
    }
  };

  // ✅ IMPROVED RISK DETECTION
  const detectRisk = (txs: any[]) => {
    if (!txs?.length) return { status: "safe", score: 0 };

    let risk = 0;

    if (txs.length > 100) risk += 20;
    if (txs.some((tx) => tx.contractType === 31)) risk += 30;
    if (txs.some((tx) => tx.confirmed === false)) risk += 20;

    if (risk > 60) return { status: "blacklisted", score: risk };
    if (risk > 30) return { status: "suspicious", score: risk };

    return { status: "safe", score: risk };
  };

  // ✅ MAIN SCAN FUNCTION
  const scanWallet = async (address: string) => {
    try {
      const [trx, usdt, txs] = await Promise.all([
        getTrxBalance(address),
        getUsdtBalance(address),
        getTransactions(address),
      ]);

      const risk = detectRisk(txs);

      return { trx, usdt, txs, risk };

    } catch (error) {
      console.error(error);
      return {
        trx: "0",
        usdt: "0",
        txs: [],
        risk: { status: "safe", score: 0 },
      };
    }
  };

  return { connectWallet, scanWallet };
};