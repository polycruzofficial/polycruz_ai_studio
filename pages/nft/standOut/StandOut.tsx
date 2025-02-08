import { Typography } from "@mui/material";
import axios from "axios";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import Minters from "components/latest/Minters/Minters";
import Chip from "components/latest/chip/Chip";
import HolderItem, {
  HolderItemProps,
} from "components/latest/holderItem/HolderItem";
import Performer from "components/latest/performer/Performer";
import { useBlockChain } from "context/BlockChainContext";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";

const StandOut = () => {
  const { chainId } = useBlockChain();
  const [holder, setHolder] = useState([]);
  const [sale, setSale] = useState([]);
  const [listing, setListing] = useState([]);
  const [transfer, setTransfer] = useState([]);
  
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
        axios
          .get(
            `${baseURL}/collections/${collectionId}/top-traders/v1?period=7d`
          )
          .then((res) => {
            const sortedData = res?.data?.topTraders.sort(
              (a: any, b: any) => b.count - a.count
            );
            setHolder(sortedData);
          });
        axios
          .get(
            `${baseURL}/collections/activity/v6?collection=${collectionId}&types=sale`
          )
          .then((res) => {
            setSale(res?.data?.activities);
          });
        axios
          .get(
            `${baseURL}/collections/activity/v6?collection=${collectionId}&types=ask`
          )
          .then((res) => {
            setListing(res?.data?.activities);
          });
        axios
          .get(
            `${baseURL}/collections/activity/v6?collection=${collectionId}&types=transfer`
          )
          .then((res) => {
            setTransfer(res?.data?.activities);
          });
      } catch (error) {
        console.error("Error fetching data", error);
      }
    };
    
    if (collectionId) {
      fetchData();
    }
  }, [chainId, collectionId]);

  return (
    <div className="p-5">
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <section className="flex flex-col rounded-xl h-fit overflow-hidden border border-solid border-light-black-01 dark:border-dark-black-01">
          <header className="flex gap-0 justify-between px-3 py-2.5 rounded-t-xl bg-light-black-01 dark:bg-dark-black-01">
            <h2 className="grow justify-center self-start text-sm leading-5 text-black dark:text-white w-fit">
              Top Holders
            </h2>
            <div className="text-xs font-medium text-slate-500 items-center">
              <Typography>7 Days</Typography>
            </div>
          </header>
          {holder.map((performer: any, index: any) => (
            <Performer key={index} data={performer} />
          ))}
        </section>

        <section className="flex flex-col rounded-xl h-fit overflow-hidden border border-solid border-light-black-01 dark:border-dark-black-01">
          <header className="flex gap-0 justify-between px-3 py-2.5 rounded-t-xl bg-light-black-01 dark:bg-dark-black-01">
            <div className="flex flex-auto gap-1 self-start text-sm leading-5 text-black dark:text-white">
              <h2 className="flex-auto">Top Sales</h2>
            </div>
            <div className="text-xs font-medium text-slate-500 items-center">
              <Typography>7 Days</Typography>
            </div>
          </header>
          <main>
            {sale.map((holder, index) => (
              <HolderItem key={index} data={holder} />
            ))}
          </main>
        </section>

        <section className="flex flex-col rounded-xl h-fit overflow-hidden border border-solid border-light-black-01 dark:border-dark-black-01">
          <header className="flex gap-0 justify-between px-3 py-2.5 rounded-t-xl bg-light-black-01 dark:bg-dark-black-01">
            <h2 className="grow justify-center self-start text-sm leading-5 text-black dark:text-white w-fit">
              Listing
            </h2>
          </header>
          {listing.map((holder, index) => (
            <HolderItem key={index} data={holder} />
          ))}
        </section>

        <section className="flex flex-col rounded-xl h-fit overflow-hidden border border-solid border-light-black-01 dark:border-dark-black-01">
          <header className="flex gap-0 justify-between px-3 py-2.5 rounded-t-xl bg-light-black-01 dark:bg-dark-black-01">
            <h2 className="grow justify-center self-start text-sm leading-5 text-black dark:text-white w-fit">
              Transfer
            </h2>
          </header>
          {transfer.map((holder, index) => (
            <HolderItem key={index} data={holder} />
          ))}
        </section>
      </div>
    </div>
  );
};

export default StandOut;