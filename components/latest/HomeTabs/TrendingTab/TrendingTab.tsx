import FormatEth from "components/FormatEth";
import ToolTip from "components/ToolTip";
import LinkBtn from "components/latest/linkBtn/LinkBtn";
import PercentView from "components/ui/PercentView";
import CustomTables from "components/ui/tables/CustomTables";
import { optimizeImage } from "hooks/optmizeImage";
import api from "pages/api/api";
import { useEffect, useState } from "react";
import TopBar from "./topBar/TopBar";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { CheckBadgeIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import Pagination from "components/ui/tables/Pagination";
import axios from "axios";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import { Typography } from "@mui/material";
import { useBlockChain } from "context/BlockChainContext";
import { negativeViewNumber } from "lib/numbers";

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const TrendingTab = () => {
  const { chainId } = useBlockChain();

  const [tableData, setTableData] = useState<any>([]);
  const [offset, setOffset] = useState(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [asc, setAsc] = useState(true);
  const [range, setRange] = useState("24h");
  const [sortBy, setSortBy] = useState<any>("");
  const [rarity, setRarity] = useState(false);
  const [selectedCrypto, setSelectedCrypto] = useState("volume");
  const [loading, setLoading] = useState(true);
  const [minValue, setMinValue] = useState("");
  const [maxValue, setMaxValue] = useState("");
  const [isFiltered, setIsFiltered] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      let baseURL;

      switch (chainId) {
        case 1:
          baseURL = "https://api.reservoir.tools";
          break;
        case 137:
          baseURL = "https://api-polygon.reservoir.tools";
          break;
        case 56:
          baseURL = "https://api-bsc.reservoir.tools";
          break;
        case 42161:
          baseURL = "https://api-arbitrum.reservoir.tools";
          break;
        case 42170:
          baseURL = "https://api-arbitrum-nova.reservoir.tools";
          break;
        case 43114:
          baseURL = "https://api-avalanche.reservoir.tools";
          break;
        case 8453:
          baseURL = "https://api-base.reservoir.tools";
          break;
        case 59144:
          baseURL = "https://api-linea.reservoir.tools";
          break;
        case 10:
          baseURL = "https://api-optimism.reservoir.tools";
          break;
        case 1101:
          baseURL = "https://api-polygon-zkevm.reservoir.tools";
          break;
        case 324:
          baseURL = "https://api-zksync.reservoir.tools";
          break;
        case 7777777:
          baseURL = "https://api-zora.reservoir.tools";
          break;
        case 1502:
          baseURL = "https://api-apechain.reservoir.tools";
          break;
        case 175177:
          baseURL = "https://api-astar-zkevm.reservoir.tools";
          break;
        case 81457:
          baseURL = "https://api-blast.reservoir.tools";
          break;
        case 12340001:
          baseURL = "https://api-flow.reservoir.tools";
          break;
        case 180:
          baseURL = "https://api-sei.reservoir.tools";
          break;
        default:
          baseURL = "https://api-avalanche.reservoir.tools";
      }

      try {
        const res = await axios.get(
          `${baseURL}/collections/trending/v1?period=${range}&sortBy=${selectedCrypto}`
        );

        let collections = res?.data?.collections || [];

        if (minValue !== "" && maxValue !== "") {
          collections = collections.filter(
            (item: any) =>
              item?.floorAsk?.price?.amount?.decimal >= parseFloat(minValue) &&
              item?.floorAsk?.price?.amount?.decimal <= parseFloat(maxValue)
          );
        }

        setTableData(collections);
      } catch (error) {
        console.error("Error fetching data", error);
      } finally {
        setLoading(false);
      }
    };

    setLoading(true);
    fetchData();
  }, [chainId, range, rarity, offset, selectedCrypto, isFiltered, pageLimit]);

  const columnsData = [
    {
      label: "",
      render: (row: any, index: number) => (
        <span className="flex items-center gap-2 justify-center min-w-[30px]">
          <AddToWatchList
            height={4}
            weight={4}
            icon="star"
            contractAddress={row}
            compareTab="homeTab"
          />
          {offset * pageLength + index + 1}
        </span>
      ),
    },
    {
      label: "Collection",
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
      value: "",
      label: `Floor Price(${range.toUpperCase()})`,
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <span>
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
        </span>
      ),
    },
    {
      label: `Top Bid(${range.toUpperCase()})`,
      value: "",
      render: (row: any) => (
        <span className="">
          <ToolTip
            showText={[`$${row?.topBid?.price?.amount?.usd}`]}
            list
            className="min-w-[120px] flex-1 flex flex-col items-end justify-center"
          >
            <FormatEth
              amount={row?.topBid?.price?.amount?.decimal}
              maximumFractionDigits={2}
            />
          </ToolTip>
        </span>
      ),
    },
    {
      value: `volume`,
      label: `Volume(${range.toUpperCase()})`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>{negativeViewNumber(row?.volume, false)}</Typography>
        </div>
      ),
    },
    {
      value: ``,
      label: `Volume (1 Day)`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <PercentView value={row["volumeChange"]["1day"]} />
        </div>
      ),
    },
    {
      value: ``,
      label: `Volume (7 Day)`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <PercentView value={row["volumeChange"]["7day"]} />
        </div>
      ),
    },
    {
      value: "",
      label: "Collection Volume (1 day)",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row["collectionVolume"]["1day"]?.toFixed(2)}</Typography>
        </div>
      ),
    },
    {
      value: "",
      label: "Collection Volume (7 day)",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row["collectionVolume"]["7day"]?.toFixed(2)}</Typography>
        </div>
      ),
    },
    {
      value: "ownerCount",
      label: "Owners",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>
            {row["ownerCount"]?.toFixed(2).replace(".00", "")}
          </Typography>
        </div>
      ),
    },
    {
      value: "tokenCount",
      label: "Supply",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>
            {negativeViewNumber(row["tokenCount"], false)}
          </Typography>
        </div>
      ),
    },
  ];

  const totalPage = Math.ceil(tableData.total / pageLength);

  return (
    <div className="p-2 pt-4 sm:p-5">
      <p className="text-[26px] font-semibold">Top Trending Collections</p>
      {loading ? (
        <div className="flex items-center justify-center">loading...</div>
      ) : (
        <>
          {chainId == 900 ? (
            <div className="flex items-center justify-center">
              Data is coming soon
            </div>
          ) : (
            <CustomTables
              isAsc={asc}
              sortBy={sortBy}
              setAsc={setAsc}
              setSortBy={setSortBy}
              list={tableData}
              columns={columnsData}
              offset={offset}
              pageLength={pageLength}
              header={
                <TopBar
                  rarity={rarity}
                  setRarity={setRarity}
                  range={range}
                  setRange={setRange}
                  setSelectedCrypto={setSelectedCrypto}
                  selectedCrypto={selectedCrypto}
                  minValue={minValue}
                  setMinValue={setMinValue}
                  maxValue={maxValue}
                  setMaxValue={setMaxValue}
                  setIsFiltered={setIsFiltered}
                />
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
          )}
        </>
      )}
    </div>
  );
};

export default TrendingTab;
