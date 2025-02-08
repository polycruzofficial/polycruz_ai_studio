import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider, createConfig, http } from 'wagmi';
import { mainnet, polygon, avalanche, sepolia } from 'wagmi/chains';
import { ThirdwebProvider } from "thirdweb/react";
import { ReservoirKitProvider } from '@reservoir0x/reservoir-kit-ui';

const config = createConfig({
  chains: [mainnet, polygon, avalanche, sepolia],
  transports: {
    [mainnet.id]: http('https://eth-mainnet.g.alchemy.com/v2/4A2WpCxQfru0K4Y3i7d1ip7GO9_wU_xX'),
    [polygon.id]: http('https://polygon-mainnet.g.alchemy.com/v2/YOUR_ALCHEMY_KEY'),
    [avalanche.id]: http('https://api.avax.network/ext/bc/C/rpc'),
    [sepolia.id]: http('https://eth-sepolia.g.alchemy.com/v2/4A2WpCxQfru0K4Y3i7d1ip7GO9_wU_xX'),
  },
});

const queryClient = new QueryClient();

export default function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false);
  React.useEffect(() => setMounted(true), []);

  return (
    <ThirdwebProvider>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <ReservoirKitProvider
            options={{
              chains: [
                {
                  id: 1,
                  name: 'Ethereum',
                  baseApiUrl: 'https://api.reservoir.tools',
                  active: true,
                },
                {
                  id: 137,
                  name: 'Polygon',
                  baseApiUrl: 'https://api-polygon.reservoir.tools',
                  active: true,
                },
                {
                  id: 8453,
                  name: 'Base',
                  baseApiUrl: 'https://api-base.reservoir.tools/',
                  active: true,
                },
                {
                  id: 43114,
                  name: 'Avalanche',
                  baseApiUrl: 'https://api-avalanche.reservoir.tools',
                  active: true,
                },
                {
                  id: 11155111,
                  name: 'Sepolia',
                  baseApiUrl: 'https://api-sepolia.reservoir.tools',
                  active: true,
                },
              ],
              apiKey: '2fb57ee0-63ec-53bb-9311-5a0cc6b8bc49',
            }}
          >
            {mounted && children}
          </ReservoirKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </ThirdwebProvider>
  );
}