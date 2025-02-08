import React, { useEffect, useState } from "react";

import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import Pagination from "components/ui/tables/Pagination";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import tick from "assets/icons/tick.svg";
import Image from "next/image";
import CustomTables from "components/ui/tables/CustomTables";
import { useBlockChain } from "context/BlockChainContext";
import { optimizeImage } from "hooks/optmizeImage";
import { toFixedValue } from "lib/numbers";
import { useAccount } from "wagmi";

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  { tabName: "90d" },
  { tabName: "All Time" },
];
const cryptoSort = [
  { tabName: "Volume", value: "volume" },
  { tabName: "Sales", value: "sales" },
];

const PortFolioTab = () => {
  const { chainId, chainCurrency } = useBlockChain();
  const { address, isConnected } = useAccount();

  const [range, setRange] = useState<any>(filter[0]?.tabName);
  const [sortBy, setSortBy] = useState<string>(cryptoSort[0].value);
  const [offset, setOffset] = useState<number>(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [allTimeResponse] = await Promise.all([
        axios.get(
          `/api/unleash/wallet/${address}/nfts?currency=${chainCurrency}&blockchain=${chainId}&metrics=holders&metrics=price&metrics=price_ceiling&metrics=sales&metrics=traders&metrics=transactions&metrics=transfers&metrics=traders_buyers&metrics=traders_sellers&metrics=volume&metrics=washtrade_volume&sort_by=${sortBy}&sort_order=desc&offset=${offset}&limit=${pageLength}&time_range=${range}`,
          { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
        ),
      ]);

      console.log(allTimeResponse);
      setData(allTimeResponse?.data?.nfts);
      setLoading(false);
    };

    fetchData();
  }, [range, sortBy, offset, pageLimit, chainId, chainCurrency]);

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
      label: "Collection",
      // value: "name",
      css: "min-w-[200px]",
      render: (row: any) => (
        // <Link href={`/trendingCollections/item/${row?.id}`}>
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-3">
            <img
              src={optimizeImage(row?.metadata?.thumbnail_url, 140)}
              alt="GucciGail"
              className="w-7 h-7 rounded-full"
            />
            <span className="truncate max-w-[8.5rem]">
              {row?.metadata?.collection_name}
            </span>
          </div>
          {row?.metadata?.collection_name && (
            <Image height={14} width={14} src={tick} alt="img" />
          )}
        </div>
        // </Link>
      ),
    },
    {
      label: `Token Id`,
      value: "token_id",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          #{row?.metadata?.token_id}
        </span>
      ),
    },
    {
      label: `Volume`,
      value: "volume",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          ${row?.metric_values?.volume?.value}
          {/* ${toFixedValue(+row?.metric_values?.volume?.value)?.toLocaleString()} */}
        </span>
      ),
    },
    {
      label: `Sales`,
      value: "sales",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[80px]">
          {row?.metric_values?.sales?.value}
        </span>
      ),
    },
    {
      label: `Traders`,
      value: "traders",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[80px]">
          {row?.metric_values?.traders?.value}
        </span>
      ),
    },
    {
      label: `Traders Buyers`,
      value: "traders_buyers",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.traders_buyers?.value}
        </span>
      ),
    },
    {
      label: `Traders Sellers`,
      value: "traders_sellers",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.traders_sellers?.value}
        </span>
      ),
    },
    {
      label: `Holders`,
      value: "holders",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.holders?.value}
        </span>
      ),
    },
    {
      label: `Transactions`,
      value: "transactions",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.transactions?.value}
        </span>
      ),
    },
    {
      label: `Transfers`,
      value: "transfers",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.transfers?.value}
        </span>
      ),
    },
    {
      label: `Washtrade Volume`,
      value: "washtrade_volume",
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.washtrade_volume?.value}
        </span>
      ),
    },
    {
      label: `Price Ceiling`,
      value: "price_ceiling",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.price_ceiling?.value}
        </span>
      ),
    },
  ];

  const totalPage = Math.ceil(data.total / pageLength);

  return (
    <div>
      {loading ? (
        <div className="flex items-center justify-center">loading...</div>
      ) : (
        <>
          <div className="mt-4 flex flex-row justify-end w-full">
            <GraphFilter
              categories={cryptoSort}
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
          </div>
          <CustomTables
            list={data}
            columns={columns}
            sortBy={""}
            setSortBy={() => {}}
            // header={
            //   <Box className="flex justify-between gap-2 items-center pb-2 flex-wrap ">
            //     <p className="text-[26px] font-semibold">Top Collections</p>
            //     <div className="flex items-center gap-2">
            //       <div className="hidden md:flex items-center gap-2">
            //         <span className="text-grey text-sm">24Hr Trends </span>
            //       </div>
            //       <Switch
            //         enabled={trend}
            //         onChange={(v: any) => setTrend((e: any) => !e)}
            //         disabled={false}
            //         icon={""}
            //         large={false}
            //       />
            //     </div>
            //   </Box>
            // }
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
    </div>
  );
};

export default PortFolioTab;
