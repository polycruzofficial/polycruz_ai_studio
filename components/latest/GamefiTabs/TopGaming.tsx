import { Box, Typography } from "@mui/material";
import axios from "axios";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import { BITCRUNCH_API_KEY, NFT_SCAN_API_KEY } from "hooks/constants";
import { optimizeImage } from "hooks/optmizeImage";
import React, { useEffect, useState } from "react";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import Link from "next/link";
import FormatEth from "components/FormatEth";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import { useBlockChain } from "context/BlockChainContext";
import { negativeViewNumber } from "lib/numbers";
import { useParams } from "next/navigation";
import GraphFilter from "../HomeTabs/GraphFilter";
// import TopBar from "./topBar/TopBar";

type Props = {};

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];
4;

const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  { tabName: "90d" },
  { tabName: "All Time" },
];

const TopGaming = (props: Props) => {
  const { chainId } = useBlockChain();
  const params = useParams();
  const collectionId = params?.id;

  const [data, setData] = useState([]);
  const [offset, setOffset] = useState<number>(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [totalPage, setTotalPage] = useState(data?.length / pageLength);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState(filter[0]?.tabName);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const gamefiResponse = await axios.get(
          `/api/unleash/collections/gaming?blockchain=${chainId}&metrics=total_users&metrics=total_interactions_volume&metrics=active_users&metrics=unique_wallets&metrics=smart_contract_interactions&metrics=game_interactions&metrics=avg_earnings&metrics=avg_game_action&metrics=overall_transactions&sort_by=total_users&currency=eth&sort_order=desc&time_range=${range}&offset=0&limit=30`
        );

        setData(gamefiResponse?.data?.collections);
      } catch (error) {
        console.log("(Gamefi) Error", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [range]);

  const columns = [
    {
      label: "",
      render: (row: any, index: number) => (
        <span className="flex items-center gap-2 justify-center min-w-[30px]">
          <AddToWatchList
            height={4}
            weight={4}
            icon="star"
            contractAddress={row}
            compareTab="gamefiTab"
          />
          {offset * pageLength + index + 1}
        </span>
      ),
    },
    {
      label: "Collection",
      css: "min-w-[200px]",
      render: (row: any) => (
        <Link
          href={`/trendingCollections/item/${row?.metadata?.contract_address}`}
        >
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-3">
              <img
                src={optimizeImage(row?.metadata?.thumbnail_url, 140)}
                alt={row?.metadata?.name}
                className="w-7 h-7 rounded-full"
              />
              <span className="truncate max-w-[8.5rem]">
                {row?.metadata?.name}
              </span>
            </div>
            {row?.metadata?.name && (
              <Image height={14} width={14} src={tick} alt="img" />
            )}
          </div>
        </Link>
      ),
    },
    {
      label: `NFT Count`,
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row?.metadata?.nft_count}
        </span>
      ),
    },
    {
      label: `Total Users`,
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row?.metric_values?.total_users?.value}
        </span>
      ),
    },
    {
      label: "Total Interactions Volume",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {negativeViewNumber(
            row?.metric_values?.total_interactions_volume?.value,
            true
          )}
        </span>
      ),
    },
    {
      label: `Active Users`,
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row?.metric_values?.active_users?.value}
        </span>
      ),
    },
    {
      label: `Unique Wallets`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row?.metric_values?.unique_wallets?.value}
        </span>
      ),
    },
    {
      label: "Smart Contract Interactions",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row?.metric_values?.smart_contract_interactions?.value}
        </span>
      ),
    },
    {
      label: "Game Interactions",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row?.metric_values?.game_interactions?.value}
        </span>
      ),
    },
    {
      label: "Avg Earnings",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {negativeViewNumber(row?.metric_values?.avg_earnings?.value, true)}
        </span>
      ),
    },
    {
      label: "Avg Game Action",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row?.metric_values?.avg_game_action?.value}
        </span>
      ),
    },
    {
      label: `Overall Transactions`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row?.metric_values?.overall_transactions?.value}
        </span>
      ),
    },
  ];

  return (
    <div>
      {loading ? (
        <div className="flex items-center justify-center">loading...</div>
      ) : (
        <>
          {chainId == 900 ? (
            <div className="flex items-center justify-center">
              Data is coming soon
            </div>
          ) : (
            <>
              <CustomTables
                list={data}
                columns={columns}
                sortBy={""}
                setSortBy={() => {}}
                header={
                  <Box className="flex justify-between gap-2 items-center pb-2 flex-wrap ">
                    <p className="text-[26px] font-semibold">Top Gaming Collections</p>
                    <GraphFilter
                      categories={filter}
                      isLeftBorder={false}
                      shouldApplyBorder={true}
                      selectedTabRoundedStyle={false}
                      onTabChange={(option) => {
                        setRange(
                          option.tabName === "All Time" ? "all" : option.tabName
                        );
                      }}
                      placeholder={filter[0]?.tabName}
                      defaultValue={filter[0]?.tabName}
                    />
                  </Box>
                }
                pagination={
                  <Pagination
                    offset={offset}
                    setOffset={setOffset}
                    pageLength={pageLength}
                    setPageLength={setPageLength}
                    pageLimit={pageLimit}
                    totalPage={totalPage}
                  />
                }
              />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default TopGaming;
