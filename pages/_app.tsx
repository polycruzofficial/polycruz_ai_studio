import "../styles/globals.css";
import "../styles/component.scss";
import type { AppProps } from "next/app";
import { ThemeProvider } from "next-themes";
import { GlobalProvider } from "context/GlobalState";
import { CompareProvider } from "context/CompareContext";
import Providers from "./providers";
import { Analytics } from '@vercel/analytics/react'
import { CustomCartProvider } from '../components/CartContext';
import { ReservoirKitProvider, CartProvider } from '@reservoir0x/reservoir-kit-ui';
import { WagmiConfig, createConfig, http } from 'wagmi';
import { mainnet } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BlockChainProvider } from "context/BlockChainContext";

const config = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http(),
  },
});

const queryClient = new QueryClient();

export default function App({ Component, pageProps }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <WagmiConfig config={config}>
      <ReservoirKitProvider options={{
  chains: [
    {
      id: 1,
      name: 'Ethereum',
      baseApiUrl: "https://api.reservoir.tools",
      active: true, 
    },
  ],
  apiKey: "2fb57ee0-63ec-53bb-9311-5a0cc6b8bc49",
}}>
          <CartProvider>
            <Providers>
              <GlobalProvider>
                <ThemeProvider
                  attribute="class"
                  enableSystem={false}
                  defaultTheme="dark"
                >
                  <CompareProvider>
                  <BlockChainProvider>
                    <CustomCartProvider>
                      <Component {...pageProps} />
                      <Analytics />
                    </CustomCartProvider>
                  </BlockChainProvider>
                  </CompareProvider>
                </ThemeProvider>
              </GlobalProvider>
            </Providers>
          </CartProvider>
        </ReservoirKitProvider>
      </WagmiConfig>
    </QueryClientProvider>
  );
}