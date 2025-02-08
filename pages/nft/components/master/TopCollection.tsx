import { Box, Typography } from "@mui/material";
import axios from "axios";
import ToolTip from "components/ToolTip";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import { BITCRUNCH_API_KEY, NFT_SCAN_API_KEY } from "hooks/constants";
import { optimizeImage } from "hooks/optmizeImage";
import React, { useEffect, useState } from "react";
import Switch from "components/latest/switch/Switch";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import Link from "next/link";
import FormatEth from "components/FormatEth";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import PercentView from "components/ui/PercentView";
import FormatWEth from "components/FormatWEth";
import { convertToTimestamp } from "lib/date";
import { useBlockChain } from "context/BlockChainContext";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// import TopBar from "./topBar/TopBar";

type Props = {};

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const sortTab = [
  // { label: "Filter", value: "all" },
  { label: "24h", value: "1DayVolume" },
  { label: "7d", value: "7DayVolume" },
  { label: "30d", value: "30DayVolume" },
  { label: "All Time", value: "allTimeVolume" },
];

const TopCollection = (props: Props) => {
  const { chainId } = useBlockChain();

  const [data, setData] = useState([]);
  const [trend, setTrend] = useState(false);
  const [offset, setOffset] = useState<number>(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [totalPage, setTotalPage] = useState(data?.length / pageLength);
  const [loading, setLoading] = useState(true);
  const [range, setRange] = useState<any>(sortTab[0]?.value);

  useEffect(() => {
    let baseURL;
    if (chainId == 1) {
      baseURL = "https://api.reservoir.tools";
    } else if (chainId == 137) {
      baseURL = "https://api-polygon.reservoir.tools";
    } else if (chainId == 56) {
      baseURL = "https://api-bsc.reservoir.tools";
    } else {
      baseURL = "https://api-avalanche.reservoir.tools";
    }
    axios
      .get(`${baseURL}/collections/v7?sortBy=${range}`, {
        headers: { "X-API-KEY": BITCRUNCH_API_KEY },
      })
      .then((res: any) => {
        setData(res.data.collections);
        setLoading(false);
      });
  }, [trend, chainId, range]);

  const handleSelectChange = (value: any) => {
    const selectedOption = sortTab.find(
      (option: any) => option.value === value
    );

    setRange(selectedOption?.value);
  };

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
      value: "name",
      css: "min-w-[200px]",
      render: (row: any) => (
        <Link href={`/trendingCollections/item/${row?.id}`}>
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-3">
              <img
                src={optimizeImage(row?.image, 140)}
                alt="GucciGail"
                className="w-7 h-7 rounded-full"
              />
              <span className="truncate max-w-[8.5rem]">{row?.name}</span>
            </div>
            {row?.name && <Image height={14} width={14} src={tick} alt="img" />}
          </div>
        </Link>
      ),
    },
    {
      label: `Floor Price`,
      value: "floor_price",
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <span>
          {row?.floorAsk?.price?.currency?.symbol === "ETH" ? (
            <ToolTip
              list
              showText={[`$${row?.floorAsk?.price?.amount?.usd}`]}
              className="min-w-[160px] flex-1 flex flex-col items-end justify-center"
            >
              <FormatEth
                amount={row?.floorAsk?.price?.amount?.decimal}
                maximumFractionDigits={2}
              />
            </ToolTip>
          ) : (
            <ToolTip
              list
              showText={[`$${row?.floorAsk?.price?.amount?.usd}`]}
              className="min-w-[160px] flex-1 flex flex-col items-end justify-center"
            >
              <FormatWEth
                amount={row?.floorAsk?.price?.amount?.decimal}
                maximumFractionDigits={2}
              />
            </ToolTip>
          )}
        </span>
      ),
    },
    {
      value: "top_bid",
      label: "Top Bid Price",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.topBid?.price?.amount?.decimal}</Typography>
        </div>
      ),
    },
    {
      label: `Floor Sale`,
      value: "floor_sale",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <FormatEth
            amount={row?.floorSale?.["1day"]}
            maximumFractionDigits={2}
          />
        </div>
      ),
    },
    {
      value: `floor_sale_change`,
      label: `Floor Sale Change`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[160px] flex-1 flex flex-col items-end justify-center">
          <FormatEth
            amount={row?.floorSaleChange?.["1day"]?.toFixed(2)}
            maximumFractionDigits={2}
          />
        </div>
      ),
    },
    {
      value: "sales_count",
      label: "Sales Count",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <FormatEth amount={row?.onSaleCount} maximumFractionDigits={2} />
        </div>
      ),
    },
    {
      value: "volume",
      label: "Volume",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <FormatEth
            amount={row?.volume?.["1day"]?.toFixed(2)}
            maximumFractionDigits={2}
          />
        </div>
      ),
    },
    {
      value: "volume_change",
      label: "Volume Change(24h)",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[160px] flex-1 flex flex-col items-end justify-center">
          <PercentView value={row?.volumeChange?.["1day"]} />
        </div>
      ),
    },
    {
      value: "volume_change",
      label: "Volume Change(7d)",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[160px] flex-1 flex flex-col items-end justify-center">
          <PercentView value={row?.volumeChange?.["7day"]} />
        </div>
      ),
    },
    {
      value: `total_supply`,
      label: `Total Supply`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.tokenCount}</Typography>
        </div>
      ),
    },
    {
      value: `rank`,
      label: `Rarity Rank`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.rank?.["1day"]}</Typography>
        </div>
      ),
    },
    {
      value: "collection_added",
      label: "Collection Added",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <Typography>{convertToTimestamp(row?.contractDeployedAt)}</Typography>
        </div>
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
                    <p className="text-[26px] font-semibold">Top Collections</p>
                    <div className="flex items-center gap-2">
                      <div className="hidden md:flex items-center gap-2">
                        <Select onValueChange={handleSelectChange}>
                          <div>
                            <SelectTrigger className="p-[10px 12px 10px 9px] font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
                              <SelectValue placeholder={sortTab[0].label} />
                            </SelectTrigger>
                            <SelectContent className="font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
                              <SelectGroup>
                                {sortTab?.map((option: any, index: number) => (
                                  <SelectItem value={option?.value} key={index}>
                                    <span className="flex items-center gap-2">
                                      {option?.label}
                                    </span>
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </div>
                        </Select>
                      </div>
                    </div>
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

export default TopCollection;
