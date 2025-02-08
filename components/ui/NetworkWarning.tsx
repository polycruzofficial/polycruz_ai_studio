import useEnvChain from "hooks/useEnvChain";
import React from "react";
import { useChainId, useConfig, useSwitchChain } from "wagmi";

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;

function NetworkWarning() {
  const activeChainId = useChainId();
  const config = useConfig();
  const chain = useEnvChain();
  const { switchChain } = useSwitchChain();

  const targetChainId = chainId ? +chainId : undefined;
  const chainName = `${chain?.name} ${chain?.testnet ? "Testnet" : ""}`;

  if (targetChainId && activeChainId !== targetChainId) {
    return (
      <div className="flex w-screen items-center justify-center gap-2 bg-warning p-4 text-black">
        <span>You are connected to the wrong network.</span>
        <button
          onClick={() => {
            if (switchChain) {
              switchChain({ chainId: targetChainId });
            }
          }}
          className="btn-primary-outline gap-1 rounded-full border-transparent bg-gray-100 normal-case focus:ring-0 dark:border-neutral-600 dark:bg-neutral-900 dark:ring-primary-900 dark:focus:ring-4"
        >
          <span>Switch to</span>
          <strong>{targetChainId === 1 ? "Ethereum Mainnet" : chainName}</strong>
        </button>
      </div>
    );
  }
  return null;
}

export default NetworkWarning;
