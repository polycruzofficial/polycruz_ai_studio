import React, { createContext, useState, useContext } from "react";

const BlockChainContext = createContext<BlockChainContextType | null>(null);

interface BlockChainProviderProps {
  children: React.ReactNode;
}

interface BlockChainContextType {
  chainId: any;
  chainCurrency: any;
  selectedChain: any;
  chainIcon: any;
  handleChain: (chainId: any) => void;
  handleChainCurrency: (currency: any) => void;
  handleSelectedChain: (selectedChain: any) => void;
  handleChainIcon: (chainIcon: any) => void;
}

export const BlockChainProvider: React.FC<BlockChainProviderProps> = ({
  children,
}) => {
  const [chainId, setChainId] = useState<any>(1);
  const [chainCurrency, setChainCurrency] = useState<any>("eth");
  const [selectedChain, setSelectedChain] = useState<any>("Ethereum");
  const [chainIcon, setChainIcon] = useState<any>("");

  const handleChain = (chainId: any) => {
    setChainId(chainId);
  };
  const handleChainCurrency = (currency: any) => {
    setChainCurrency(currency);
  };
  const handleSelectedChain = (selectedChain: any) => {
    setSelectedChain(selectedChain);
  };
  const handleChainIcon = (chainIcon: any) => {
    setChainIcon(chainIcon);
  };

  return (
    <BlockChainContext.Provider
      value={{
        chainId,
        chainCurrency,
        selectedChain,
        chainIcon,
        handleChain,
        handleChainCurrency,
        handleSelectedChain,
        handleChainIcon
      }}
    >
      {children}
    </BlockChainContext.Provider>
  );
};

export const useBlockChain = () => {
  const context = useContext(BlockChainContext);
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
};
