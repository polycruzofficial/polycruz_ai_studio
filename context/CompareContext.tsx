import React, { createContext, useState, useContext } from "react";

const CompareContext = createContext<CompareContextType | null>(null);

interface CompareProviderProps {
  children: React.ReactNode;
}

interface CompareContextType {
  watchList: string[];
  gamefiList: string[];
  addToCompareList: (contractAddress: string) => void;
  gamefiAddToCompareList: (contractAddress: string) => void;
  removeToCompareList: (contractAddress: string) => void;
  gamefiRemoveToCompareList: (contractAddress: string) => void;
}

export const CompareProvider: React.FC<CompareProviderProps> = ({
  children,
}) => {
  const [watchList, setWatchList] = useState<string[]>([]);
  const [gamefiList, setGamefiList] = useState<string[]>([]);

  const addToCompareList = (contractAddress: string) => {
    setWatchList((prevWatchList) => [...prevWatchList, contractAddress]);
  };
  const removeToCompareList = (contractAddress: string) => {
    const data = watchList?.filter((e) => e !== contractAddress);
    setWatchList(data);
  };
  const gamefiAddToCompareList = (contractAddress: string) => {
    setGamefiList((prevWatchList) => [...prevWatchList, contractAddress]);
  };
  const gamefiRemoveToCompareList = (contractAddress: any) => {
    const data = gamefiList?.filter((e) => e !== contractAddress);
    setGamefiList(data);
  };

  return (
    <CompareContext.Provider
      value={{
        watchList,
        gamefiList,
        addToCompareList,
        removeToCompareList,
        gamefiAddToCompareList,
        gamefiRemoveToCompareList,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
};

export const useCompare = () => {
  const context = useContext(CompareContext);
  if (!context) {
    throw new Error("useCompare must be used within a CompareProvider");
  }
  return context;
};
