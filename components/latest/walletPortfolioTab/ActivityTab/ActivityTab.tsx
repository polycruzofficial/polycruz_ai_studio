import React, { useState, useEffect } from "react";
import TopBar from "./topBar/TopBar";
import { useAccount } from "wagmi";
import axios from "axios";
import { useBlockChain } from "context/BlockChainContext";
import { GetDate } from "lib/date";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { optimizeImage } from "hooks/optmizeImage";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import ToolTip from "components/ToolTip";
import FormatEth from "components/FormatEth";
import CustomTables from "components/ui/tables/CustomTables";
import { negativeViewNumber } from "lib/numbers";

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const ActivityTab: React.FC = () => {
  const { address, isConnected } = useAccount();
  const { chainId } = useBlockChain();

  const [data, setData] = useState([]);
  const [offset, setOffset] = useState(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));

  const getReservoirApiUrl = (chainId: any) => {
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
      try {
        const apiUrl = getReservoirApiUrl(chainId);
        const response = await axios.get(
          `${apiUrl}/users/activity/v6?users=${address}&excludeSpam=true&excludeNsfw=true&sortBy=eventTimestamp&includeMetadata=true`
        );
        setData(response.data.activities || []);
      } catch (error) {
        console.error("Error fetching Ethereum NFTs:", error);
      }
    };

    fetchData();
  }, []);

  const columns = [
    {
      label: "",
      render: (row: any, index: number) => (
        <span className="flex items-center gap-2 justify-center min-w-[30px]">
          <AddToWatchList height={4} weight={4} />
          {offset * pageLength + index + 1}
        </span>
      ),
    },
    {
      label: "Collection Name",
      value: "name",
      css: "min-w-[180px]",
      render: (row: any) => (
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-3">
            <img
              src={optimizeImage(row?.collection?.collectionImage, 140)}
              alt={row?.collection?.collectionName}
              className="w-7 h-7 rounded-full"
            />
            <span className="truncate max-w-[8.5rem]">
              {row?.collection?.collectionName}
            </span>
            {row?.collection?.collectionName && (
              <Image height={14} width={14} src={tick} alt="img" />
            )}
          </div>
        </div>
      ),
    },
    {
      value: `type`,
      label: `Type`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex gap-1.5 items-end justify-end">
          {row?.order?.source?.icon && (
            <img
              src={optimizeImage(row?.order?.source?.icon, 140)}
              alt={row?.order?.source?.name}
              className="w-7 h-7 rounded-full"
            />
          )}
          <span>{row?.type}</span>
        </div>
      ),
    },
    {
      label: "Token Id",
      value: "name",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex gap-1.5 items-end justify-end">
          <span className="truncate max-w-[8.5rem]">
            # {row?.token?.tokenId}
          </span>
        </div>
      ),
    },
    {
      label: "Price (ETH)",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex gap-1.5 items-end justify-end">
          <ToolTip showText={row?.price?.amount?.decimal}>
            <FormatEth
              amount={row?.price?.amount?.decimal}
              maximumFractionDigits={4}
            />
          </ToolTip>
        </div>
      ),
    },
    {
      label: "Price (USD)",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex gap-1.5 items-end justify-end">
          <span>{negativeViewNumber(row?.price?.amount?.usd || 0, true)}</span>
        </div>
      ),
    },
    {
      value: `fromAddress`,
      label: `From`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <span>
            {row?.fromAddress?.slice(0, 4)}...
            {row?.fromAddress?.slice(-4)}
          </span>
        </div>
      ),
    },
    {
      value: `toAddress`,
      label: `To`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <span>{row?.toAddress ? row?.toAddress?.slice(0, 8) : "-"}</span>
        </div>
      ),
    },
    {
      label: `Rarity Score`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <span>{row?.token?.tokenRarityScore || "-"}</span>
        </div>
      ),
    },
    {
      label: `Rarity Rank`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <span>{row?.token?.tokenRarityRank || "-"}</span>
        </div>
      ),
    },
    {
      value: `timestamp`,
      label: `Time`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <span>{GetDate(new Date(row?.timestamp).getTime())}</span>
        </div>
      ),
    },
  ];

  return (
    <div>
      {/* <TopBar /> */}
      {data.length > 0 ? (
        <CustomTables list={data} columns={columns} offset={offset} />
      ) : (
        ""
      )}
    </div>
  );
};

export default ActivityTab;
