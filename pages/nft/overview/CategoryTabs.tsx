import React, { useEffect, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Info from "components/latest/info/Info";
import { useParams } from "next/navigation";
import axios from "axios";
import FormatEth from "components/FormatEth";
import { useBlockChain } from "context/BlockChainContext";

const category = ["ETH", "USD"];

interface DataView {
  volume: { [key: string]: number };
  floorAsk: { price: { amount: { decimal: number } } };
  floorSale: { [key: string]: number };
  tokenCount: number;
  onSaleCount: number;
  ownerCount: number;
}

interface CategoryData {
  name: string;
  value: string | number;
  symbol?: string;
}

const CategoryTabs = () => {
  const { chainId } = useBlockChain();
  const [dataView, setDataView] = useState<Partial<DataView>>({});
  const params = useParams();
  const collectionId = params?.id;

  const getBaseURL = (chainId: any) => {
    switch (chainId) {
      case 1:
        return "https://api.reservoir.tools";
      case 137:
        return "https://api-polygon.reservoir.tools";
      case 56:
        return "https://api-bsc.reservoir.tools";
      case 42161:
        return "https://api-arbitrum.reservoir.tools";
      case 42170:
        return "https://api-arbitrum-nova.reservoir.tools";
      case 43114:
        return "https://api-avalanche.reservoir.tools";
      case 8453:
        return "https://api-base.reservoir.tools";
      case 59144:
        return "https://api-linea.reservoir.tools";
      case 10:
        return "https://api-optimism.reservoir.tools";
      case 1101:
        return "https://api-polygon-zkevm.reservoir.tools";
      case 324:
        return "https://api-zksync.reservoir.tools";
      case 7777777:
        return "https://api-zora.reservoir.tools";
      case 1502:
        return "https://api-apechain.reservoir.tools";
      case 175177:
        return "https://api-astar-zkevm.reservoir.tools";
      case 81457:
        return "https://api-blast.reservoir.tools";
      case 12340001:
        return "https://api-flow.reservoir.tools";
      case 180:
        return "https://api-sei.reservoir.tools";
      default:
        return "https://api-avalanche.reservoir.tools";
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!chainId || !collectionId) {
        return;
      }

      const baseURL = getBaseURL(chainId);

      try {
        const res = await axios.get(
          `${baseURL}/collections/v7?contract=${collectionId}`
        );
        setDataView(res?.data?.collections[0]);
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };

    if (collectionId) {
      fetchData();
    }
  }, [collectionId, chainId]);

  const CategoryArr: CategoryData[] = [
    {
      name: "NFT Volume (24H)",
      value: `${dataView?.volume?.["1day"] || 0}`,
      symbol: "ethereum",
    },
    {
      name: "NFT Floor Price (24H)",
      value: `${dataView?.floorAsk?.price?.amount?.decimal || 0}`,
      symbol: "ethereum",
    },
    {
      name: "NFT Floor Sale (24H)",
      value: `${dataView?.floorSale?.["1day"] || 0}`,
      symbol: "ethereum",
    },
    {
      name: "NFT Supply (24H)",
      value: `${dataView?.tokenCount || 0}`,
    },
    {
      name: "NFT OnSale (24H)",
      value: `${dataView?.onSaleCount || 0}`,
    },
    {
      name: "NFT Owner (24H)",
      value: `${dataView?.ownerCount || 0}`,
    },
  ];

  return (
    <div className="w-full px-6 items-end flex flex-col mt-4">
      <div className="grid grid-cols-2 md:grid-cols-3 w-full gap-5">
        {CategoryArr.map((data: CategoryData, index: number) => (
          <div
            key={index}
            className="dark:bg-secondary-dark bg-white rounded-xl p-5 flex flex-col gap-2"
          >
            <div className="flex flex-col gap-[10px] items-start">
              <div className="flex flex-col gap-2">
                <div className="flex gap-2 items-center">
                  <span className="text-lg font-medium">{data?.name}</span>
                  <Info height={5} weight={5} isTooltip={true} />
                </div>
                <div className="flex gap-[6px] items-center">
                  <span className="text-xl font-semibold text-black dark:text-white">
                    {data.symbol ? (
                      <div>
                        <FormatEth
                          amount={+data?.value}
                          maximumFractionDigits={2}
                        />
                      </div>
                    ) : (
                      data?.value
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryTabs;