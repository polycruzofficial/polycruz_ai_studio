import React, { useState, useEffect } from "react";
import { useActiveAccount, useWalletBalance } from "thirdweb/react";
import { createThirdwebClient } from "thirdweb";
import { mainnet } from "thirdweb/chains";

const client = createThirdwebClient({ clientId: "3b47f260a93a698fb80a3e323e10c240" });

const coinImages: { [key: string]: string } = {
  ETH: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
  DAI: "https://cryptologos.cc/logos/multi-collateral-dai-dai-logo.png",
  USDC: "https://cryptologos.cc/logos/usd-coin-usdc-logo.png",
  USDT: "https://cryptologos.cc/logos/tether-usdt-logo.png",
  WBTC: "https://cryptologos.cc/logos/wrapped-bitcoin-wbtc-logo.png",
  WETH: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
  FDUSD: "https://cryptologos.cc/logos/first-digital-usd-fdusd-logo.png",
  TON: "https://cryptologos.cc/logos/ton-crystal-ton-logo.png",
  PEPE: "https://cryptologos.cc/logos/pepe-pepe-logo.png",
  FET: "https://cryptologos.cc/logos/fetch-ai-fet-logo.png",
  FLOKI: "https://cryptologos.cc/logos/floki-inu-floki-logo.png",
  LINK: "https://cryptologos.cc/logos/chainlink-link-logo.png",
  SHIB: "https://cryptologos.cc/logos/shiba-inu-shib-logo.png",
  PEOPLE: "https://cryptologos.cc/logos/constitutiondao-people-logo.png",
  NEAR: "https://cryptologos.cc/logos/near-protocol-near-logo.png",
  WLD: "https://cryptologos.cc/logos/worldcoin-wld-logo.png",
  MATIC: "https://cryptologos.cc/logos/polygon-matic-logo.png",
  ARB: "https://cryptologos.cc/logos/arbitrum-arb-logo.png",
  FTM: "https://cryptologos.cc/logos/fantom-ftm-logo.png",
  AAVE: "https://cryptologos.cc/logos/aave-aave-logo.png",
  BONK: "https://cryptologos.cc/logos/bonk-bonk-logo.png",
  CRV: "https://cryptologos.cc/logos/curve-dao-token-crv-logo.png",
  UNI: "https://cryptologos.cc/logos/uniswap-uni-logo.png",
  FTN: "https://cryptologos.cc/logos/fasttoken-ftn-logo.png",
  RARE: "https://cryptologos.cc/logos/superrare-rare-logo.png",
  ETHFI: "https://cryptologos.cc/logos/ether-fi-ethfi-logo.png",
  MNEE: "https://cryptologos.cc/logos/mnee-usd-stablecoin-mnee-logo.png",
  ARKM: "https://cryptologos.cc/logos/arkham-arkm-logo.png",
  ONDO: "https://cryptologos.cc/logos/ondo-ondo-logo.png"
};

const SwapTokens: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const activeAccount = useActiveAccount();
  const [swapAmount, setSwapAmount] = useState<string>("0");
  const [fromToken, setFromToken] = useState<string>("");
  const [toToken, setToToken] = useState<string>("ETH");
  const [balance, setBalance] = useState<number>(0);
  const [error, setError] = useState<string>("");
  const [isSwapping, setIsSwapping] = useState<boolean>(false);

  const { data, isLoading, isError } = useWalletBalance({
    chain: mainnet,
    address: activeAccount?.address,
    client,
    tokenAddress: fromToken || undefined,
  });

  useEffect(() => {
    if (data && !isError && !isLoading) {
      setBalance(Number(data.displayValue));
    }
  }, [data, isError, isLoading]);

  const handleSwap = () => {
    if (!activeAccount?.address) {
      setError("Please connect your wallet.");
      return;
    }

    if (parseFloat(swapAmount) > balance) {
      setError("Insufficient balance.");
      return;
    }

    setIsSwapping(true);
    setTimeout(() => {
      setIsSwapping(false);
      setError("");
      alert(`Swapped ${swapAmount} from ${fromToken || "Native Token"} to ${toToken}!`);
      setSwapAmount("0");
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSwapAmount(e.target.value);
  };

  const handleFocus = () => {
    if (swapAmount === "0") setSwapAmount("");
  };

  const handleBlur = () => {
    if (swapAmount === "") setSwapAmount("0");
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center">
      <div className="bg-gray-900 p-8 rounded-lg shadow-2xl w-96">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">Swap Tokens</h2>
        <label className="block mb-2 text-gray-300">From Token:</label>
        <select
          value={fromToken}
          onChange={(e) => setFromToken(e.target.value)}
          className="block w-full mb-4 p-2 border border-gray-700 rounded bg-gray-800 text-gray-300 flex items-center"
        >
          {Object.keys(coinImages).map((coin) => (
            <option key={coin} value={coin}>
              <img src={coinImages[coin]} alt={`${coin} logo`} className="inline-block w-6 h-6 mr-2" />
              {coin}
            </option>
          ))}
        </select>
        <label className="block mb-2 text-gray-300">To Token:</label>
        <select
          value={toToken}
          onChange={(e) => setToToken(e.target.value)}
          className="block w-full mb-4 p-2 border border-gray-700 rounded bg-gray-800 text-gray-300 flex items-center"
        >
          {Object.keys(coinImages).map((coin) => (
            <option key={coin} value={coin}>
              <img src={coinImages[coin]} alt={`${coin} logo`} className="inline-block w-6 h-6 mr-2" />
              {coin}
            </option>
          ))}
        </select>
        <label className="block mb-2 text-gray-300">Amount to Swap:</label>
        <input
          type="number"
          value={swapAmount}
          onChange={handleInputChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          className="block w-full mb-4 p-2 border border-gray-700 rounded bg-gray-800 text-gray-300"
        />
        {error && <p className="text-red-500 mb-4">{error}</p>}
        <button
          onClick={handleSwap}
          disabled={isSwapping}
          className={`w-full py-2 rounded transition-all duration-300 font-semibold ${
            isSwapping
              ? "bg-gray-600 text-gray-400 cursor-not-allowed"
              : "bg-blue-600 text-white hover:bg-blue-700"
          }`}
        >
          {isSwapping ? "Swapping..." : "Swap Tokens"}
        </button>
        <button
          onClick={onClose}
          className="w-full mt-4 bg-gray-700 text-white py-2 rounded hover:bg-gray-600 transition-all duration-300"
        >
          Close
        </button>
      </div>
    </div>
  );
};

export default SwapTokens;
