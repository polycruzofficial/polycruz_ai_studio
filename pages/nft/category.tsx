import { Box, Typography, useMediaQuery } from "@mui/material";
import Layout from "components/ui/Layout";
import React, { useEffect, useMemo, useState } from "react";
import banner from "assets/images/home-banner-2.svg";
import Image from "next/image";
import CustomTables from "components/ui/tables/CustomTables";
import api from "pages/api/api";
import { optimizeImage } from "hooks/optmizeImage";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import { toFixedValue } from "lib/numbers";
import { GetDate } from "lib/date";
import ToolTip from "components/ToolTip";
import CustomRow from "components/ui/tables/CustomRow";
import Link from "next/link";
import PercentView from "components/ui/PercentView";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import Pagination from "components/ui/tables/Pagination";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import tick from "assets/icons/tick.svg";
import ChartUtility from "./components/category/ChartUtility";
import { useBlockChain } from "context/BlockChainContext";

const icon = process.env.NEXT_PUBLIC_DARK_MODE ? "/eth-dark.svg" : "/eth.svg";

type Props = {};

type TagType = {
  label: string;
  value: string;
};
const tagList = [
  {
    label: "Game",
    value: "games",
  },
  {
    label: "Metaverse",
    value: "metaverse",
  },
  {
    label: "Sports",
    value: "sports",
  },
  {
    label: "Collectible",
    value: "collectibles",
  },

  {
    label: "Music",
    value: "music",
  },
  {
    label: "Arts",
    value: "arts",
  },
  {
    label: "Photography",
    value: "photography",
  },
  {
    label: "Avatar",
    value: "avatar",
  },

  {
    label: "Utility",
    value: "utility",
  },
  {
    label: "Cards",
    value: "cards",
  },
  {
    label: "Domain Name",
    value: "domain_names",
  },
  // {
  //   label: "DeFi",
  //   value: "deFi",
  // },
  {
    label: "Others",
    value: "others",
  },
];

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
const NFTCategory = (props: Props) => {
  const { chainId, chainCurrency } = useBlockChain();

  const [range, setRange] = useState<any>(filter[0]?.tabName);
  const [tag, setTag] = useState<string>(tagList[0].value);
  const [sortBy, setSortBy] = useState<string>(cryptoSort[0].value);
  const [offset, setOffset] = useState<number>(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [allTimeResponse] = await Promise.all([
        axios.get(
          `/api/unleash/collections?currency=${chainCurrency}&blockchain=${chainId}&metrics=marketcap&metrics=sales&metrics=volume&metrics=traders&metrics=traders_buyers&metrics=traders_sellers&metrics=assets&metrics=holders&metrics=holders_diamond_hands&metrics=holders_sharks&metrics=price_avg&sort_by=${sortBy}&sort_order=desc&offset=${offset}&limit=${pageLength}&time_range=${range}&category=${tag}`,
          { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
        ),
      ]);
      setData(allTimeResponse.data.collections);
      setLoading(false);
    };

    fetchData();
  }, [tag, range, sortBy, offset, pageLimit, chainId, chainCurrency]);

  const handleTab = (item: any) => {
    setTag(() => (item ? item : tag));
  };

  const TypeButton = ({ item }: { item: TagType }) => (
    <Box
      className={`${
        tag === item.value
          ? "bg-light-purple text-white "
          : "dark:bg-light-blue bg-white dark:text-white  text-black"
      }  xl:my-1 xl:mx-1 py-2 text-center rounded cursor-pointer max-sm:w-[32%] max-xl:w-[19.4%] xl:w-[13.5%] whitespace-nowrap font-semibold`}
      onClick={() => handleTab(item.value)}
    >
      {item.label}
    </Box>
  );

  const totalPage = Math.ceil(data.total / pageLength);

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
              src={row?.metadata?.thumbnail_url}
              alt="GucciGail"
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
        // </Link>
      ),
    },
    {
      label: `Average Price`,
      value: "price_avg",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          $
          {toFixedValue(
            +row?.metric_values?.price_avg?.value
          )?.toLocaleString()}
        </span>
      ),
    },
    {
      label: `Marketcap`,
      value: "marketcap",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          $
          {toFixedValue(
            +row?.metric_values?.marketcap?.value
          )?.toLocaleString()}
        </span>
      ),
    },
    {
      label: `Volume`,
      value: "volume",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          ${toFixedValue(+row?.metric_values?.volume?.value)?.toLocaleString()}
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
      label: `Diamond Holders`,
      value: "holders_diamond_hands",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.holders_diamond_hands?.value}
        </span>
      ),
    },
    {
      label: `Sharks Holders`,
      value: "holders_sharks",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.holders_sharks?.value}
        </span>
      ),
    },
    {
      label: `Total Supply`,
      value: "nft_count",
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metadata?.nft_count}
        </span>
      ),
    },
    {
      label: `Assets`,
      value: "assets",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metric_values?.assets?.value}
        </span>
      ),
    },
    {
      label: `Created Date`,
      value: "contract_created_date",
      render: (row: any) => (
        <span className="flex items-center justify-end min-w-[120px]">
          {row?.metadata?.contract_created_date?.slice(0, 10)}
        </span>
      ),
    },
  ];

  return (
    <Layout>
      <Box className="flex gap-2  max-lg:flex-col">
        <Box className="w-full max-lg:w-full">
          <ChartUtility dataList={tagList} />
          <Box className="mx-5 gap-2 mt-2">
            <Box className="flex flex-wrap w-full max-sm:justify-left  xl:justify-center  max-xl:gap-[10px]">
              {tagList.map((item: any, index: number) => (
                <TypeButton item={item} key={index} />
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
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
    </Layout>
  );
};

export default NFTCategory;
