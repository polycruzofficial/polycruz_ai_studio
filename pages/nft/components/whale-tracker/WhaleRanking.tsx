import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import ToolTip from "components/ToolTip";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import axios from "axios";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { BITCRUNCH_API_KEY, NFT_SCAN_API_KEY } from "hooks/constants";
import { ProgressBar } from "@tremor/react";
import TradeView from "components/ui/TradeView";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import { toFixedValue } from "lib/numbers";
import { useBlockChain } from "context/BlockChainContext";

const pageLength = 10;

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  // { tabName: "90d" },
  { tabName: "All Time" },
];
const cryptoFilter = [
  { tabName: "Buyers", value: "traders_buyers" },
  { tabName: "Sellers", value: "traders_sellers" },
];
const WhaleRanking = () => {
  const { chainId, chainCurrency } = useBlockChain();

  const [sortBy, setSortBy] = useState<string>(cryptoFilter[0].value);
  const [offset, setOffset] = useState<number>(0);
  const [data, setData] = useState<any>([]);
  const [rarity, setRarity] = useState(false);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [totalPage, setTotalPage] = useState(data?.length / pageLength);
  const [range, setRange] = useState(filter[0]?.tabName);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allTimeResponse] = await Promise.all([
          axios.get<any>(
            `/api/unleash/wallets?currency=${chainCurrency}&blockchain=${chainId}&metrics=traders&metrics=traders_buyers&metrics=traders_sellers&metrics=nft_count&metrics=collection_count&sort_by=${sortBy}&sort_order=desc&offset=0&limit=30&time_range=${range}&include_washtrade=true`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
        ]);

        setData(allTimeResponse?.data?.wallets);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [offset, sortBy, range, chainId, chainCurrency]);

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
      label: "Address",
      value: "address",
      render: (row: any) => (
        <span>
          <ToolTip
            showText={row?.metadata?.address}
            className="min-w-[120px] flex-1 flex flex-col items-start justify-center"
          >
            <p>
              {row?.metadata?.address?.slice(0, 6)}...
              {row?.metadata?.address?.slice(-6)}
            </p>
          </ToolTip>
        </span>
      ),
    },
    {
      label: "Traders",
      value: "traders",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>{toFixedValue(+row?.metric_values?.traders?.value)}</span>
        </div>
      ),
    },
    {
      label: "Buyers",
      value: "traders_buyers",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>
            {toFixedValue(+row?.metric_values?.traders_buyers?.value)}
          </span>
        </div>
      ),
    },
    {
      label: "Sellers",
      value: "traders_sellers",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>
            {toFixedValue(+row?.metric_values?.traders_sellers?.value)}
          </span>
        </div>
      ),
    },
    {
      label: "NFTs",
      value: "nft_count",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>{toFixedValue(+row?.metric_values?.nft_count?.value)}</span>
        </div>
      ),
    },
    {
      label: "Collection",
      value: "collection_count",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>
            {toFixedValue(+row?.metric_values?.collection_count?.value)}
          </span>
        </div>
      ),
    },
  ];

  return (
    <CustomTables
      columns={columns}
      offset={offset}
      list={data}
      // sortBy={sortBy}
      // setSortBy={setSortBy}
      header={
        <>
          <div className="flex justify-between">
            <Box className="flex justify-between gap-2 items-center flex-wrap ">
              <p className="text-[26px] font-semibold">Whale Top Trader</p>
            </Box>
            <Box className="flex ">
              <GraphFilter
                categories={cryptoFilter}
                // isLeftBorder={true}
                shouldApplyBorder={true}
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setSortBy(option.value);
                }}
                placeholder={filter[0]?.tabName}
              />
              <GraphFilter
                categories={filter}
                isLeftBorder={true}
                shouldApplyBorder={false}
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setRange(
                    option.tabName === "All Time" ? "all" : option.tabName
                  );
                }}
                placeholder={filter[0]?.tabName}
                defaultValue={filter[0]?.tabName}
              />
            </Box>
          </div>
        </>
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
  );
};
export default WhaleRanking;
