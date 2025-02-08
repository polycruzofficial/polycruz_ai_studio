import React, { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useBlockChain } from "context/BlockChainContext";
import axios from "axios";

import Ethereum from "components/Icon/crypto-icon/Ethereum";
import Polygon from "components/Icon/crypto-icon/Polygon";
import BNBChain from "components/Icon/crypto-icon/BNB_chain";
import Avalanche from "components/Icon/crypto-icon/Avalanche";

const ChainSelection = () => {
  const {
    handleChain,
    handleChainCurrency,
    handleSelectedChain,
    selectedChain,
  } = useBlockChain();

  const options = [
    {
      label: "Ethereum",
      chainId: 1,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "eth",
    },
    {
      label: "Polygon",
      chainId: 137,
      icon: (
        <Polygon
          backgroundClass="dark:bg-dark-black-light bg-light-black-light w-7 h-7"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
        />
      ),
      value: "matic",
    },
    {
      label: "Polygon zkEVM",
      chainId: 1101,
      icon: (
        <Polygon
          backgroundClass="dark:bg-dark-black-light bg-light-black-light w-7 h-7"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
        />
      ),
      value: "zkevm",
    },
    {
      label: "Base",
      chainId: 8453,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "base",
    },
    {
      label: "Avalanche",
      chainId: 43114,
      icon: (
        <Avalanche
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "avax",
    },
    {
      label: "BNB Smart Chain",
      chainId: 56,
      icon: (
        <BNBChain
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "bnb",
    },
    {
      label: "Arbitrum",
      chainId: 42161,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "arb",
    },
    {
      label: "Arbitrum Nova",
      chainId: 42170,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "arbnova",
    },
    {
      label: "Linea",
      chainId: 59144,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "linea",
    },
    {
      label: "Optimism",
      chainId: 10,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "op",
    },
    {
      label: "ApeChain",
      chainId: 16350,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "ape",
    },
    {
      label: "Astar Network",
      chainId: 592,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "astar",
    },
    {
      label: "Blast",
      chainId: 81457,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "blast",
    },
    {
      label: "Flow",
      chainId: 1,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "flow",
    },
    {
      label: "Sei Network",
      chainId: 713715,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "sei",
    },
    {
      label: "Zora Network",
      chainId: 7777777,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "zora",
    },
    {
      label: "zkSync",
      chainId: 324,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "zksync",
    },
    {
      label: "NCN Testnet",
      chainId: 303,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "ncn_testnet",
    },
    {
      label: "NCN Mainnet",
      chainId: 313,
      icon: (
        <Ethereum
          backgroundClass="dark:fill-dark-black-light fill-light-black-light"
          iconClass="fill-light-primary-light dark:fill-dark-primary-light"
          className="w-7 h-7"
        />
      ),
      value: "ncn_mainnet",
    },
  ];

  const [data, setData] = useState<any>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [response] = await Promise.all([
          axios.get("/api/unleash/blockchains", {
            params: {
              sort_by: "blockchain_name",
              offset: "0",
              limit: "30",
            },
          }),
        ]);
        setData(response?.data?.blockchains);
      } catch (error: any) {
        console.error(
          "Error fetching data:",
          error.response ? error.response.data : error.message
        );
      }
    };

    fetchData();
  }, []);

  const handleSelectChange = (value: any) => {
    const selectedOption = options.find(
      (option: any) => option.value === value
    );
    if (selectedOption) {
      handleChain(selectedOption?.chainId);
      handleChainCurrency(selectedOption?.value);
      handleSelectedChain(selectedOption?.label);
    }
  };

  return (
    <div>
      <Select onValueChange={handleSelectChange}>
        <div>
          <SelectTrigger className="p-[10px 12px 10px 9px] font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
            <SelectValue placeholder={selectedChain} />
          </SelectTrigger>
          <SelectContent className="font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
            <SelectGroup>
              {options?.map((option: any, index: number) => (
                <SelectItem value={option?.value} key={index}>
                  <span className="flex items-center gap-2">
                    {option?.icon}
                    {option?.label}
                  </span>
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </div>
      </Select>
    </div>
  );
};

export default ChainSelection;