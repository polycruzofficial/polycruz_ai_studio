import { useEffect, useState } from 'react';

// Define the Chain type manually
type Chain = {
  id: number;
  name: string;
  network: string;
  rpcUrls: string[];
  blockExplorers?: string[];
  testnet?: boolean; // Add testnet property
};

const chainId = process.env.NEXT_PUBLIC_CHAIN_ID;

export function findChain(id?: string): Chain | undefined {
  const allChains: Chain[] = [
    // { id: 1, name: 'Ethereum', network: 'mainnet', rpcUrls: ['https://mainnet.infura.io/v3/YOUR-PROJECT-ID'] },
    { id: 4, name: 'Rinkeby', network: 'rinkeby', rpcUrls: ['https://rinkeby.infura.io/v3/YOUR-PROJECT-ID'], testnet: true },
    // Add other chains as needed
  ];

  if (id) {
    return allChains.find((x) => x.id === +id);
  }
  return undefined;
}

export default function useEnvChain() {
  const [chain, setChain] = useState<Chain | undefined>();

  useEffect(() => {
    if (chainId) {
      setChain(findChain(chainId));
    }
  }, []);
  
  return chain;
}
