import Image from "next/image";
import infoIcon from "public/icons/card/info.svg";
import Layout from "components/ui/Layout";
import BlueChipIndex from "./market/BlueChipIndex/BlueChipIndex";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import arrowIcon from "public/icons/header/arrow.svg";
import MarketCapAndVolume from "components/latest/charts/nft/MarketCapAndVolume";
import HoldersAndTraders from "components/latest/charts/nft/HoldersAndTraders";
import CategoryMarketCap from "components/latest/charts/nft/CategoryMarketCap";
import TopCollections from "components/latest/charts/nft/TopCollections";
import ShareByChain from "components/latest/charts/nft/ShareByChain";
import HeadingTitle from "components/latest/HeadingTitle";
import { useEffect, useState } from "react";
import GaugeChart from "components/latest/charts/nft/GaugeChart";
import Info from "components/latest/info/Info";
import Barometer from "components/screen/nft/Barometer";
import BarometerChart from "./market/BarometerChart/BarometerChart";
import DatabarChart from "./market/DataBarChart/DatabarChart";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import TopBar from "./MarketMood/TopBar";
import VolumeAndSales from "components/latest/charts/nft/VolumeAndSales";
import { useTitleNo } from "hooks/getTitleNo";
import NFTBrandSection from "./overview/component/NFTBrandSection";
import NFTBrandDetailCard from "./overview/component/NFTBrandDetailCard";
import { ProgressCircle } from "@tremor/react";
import { toFixedValue } from "lib/numbers";
import { useBlockChain } from "context/BlockChainContext";
import MarketCap from "./market/MarketCap/MarketCap";
import { PieChart, Pie, Cell, Label } from "recharts";
import { BarChart } from "@tremor/react";
import FearAndGreed from "components/latest/marketmood/FearAndGreed";

interface DataItem {
  title: string;
  value: string;
  subValue?: string;
}
interface DropdownOption {
  label: string;
}

const dropdownOptions: DropdownOption[] = [
  { label: "5m" },
  { label: "30m" },
  { label: "1hr" },
  { label: "6hr" },
  { label: "24hr" },
  { label: "7d" },
  { label: "30d" },
];
const cardFilter = [
  { label: "15m" },
  { label: "30m" },
  { label: "24h" },
  { label: "7d" },
  { label: "30d" },
  { label: "90d" },
];

interface chipChartData {
  name: string;
  color: string;
  value: string;
  // change: string;
}

const MarketMood = () => {
  const { chainId, chainCurrency } = useBlockChain();

  const [selectedValue, setSelectedValue] = useState(dropdownOptions[0]?.label);
  const [data, setData] = useState<any>([]);
  const [rarity, setRarity] = useState(false);
  const [range, setRange] = useState("24h");
  const [selectedCrypto, setSelectedCrypto] = useState("eth");
  const [cardData, setCardData] = useState<any>([]);
  const [cardRange, setCardRange] = useState(cardFilter[0].label);
  const [marketcapAndVolume, setMarketcapAndVolume] = useState<any>([]);
  const [marketRange, setMarketRange] = useState("7d");
  const [trader, setTrader] = useState<any>([]);
  const [traderRange, setTraderRange] = useState("7d");
  const [topCollectionData, setTopCollectionData] = useState<any>([]);
  const [topCollectionRange, setTopCollectionRange] = useState("24h");
  const [categoryMarketCapData, setCategoryMarketCapData] = useState<any>([]);
  const [categoryMarketCapFilter, setCategoryMarketCapFilter] =
    useState("volume");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allTimeResponse] = await Promise.all([
          axios.get<any>(
            `/api/unleash/market/metrics?metrics=traders_buyers%2Ctraders_sellers%2Ctransactions%2Ctransfers&time_range=${range}&currency=${selectedCrypto}&blockchain=${chainId}&include_washtrade=true`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
        ]);

        setData(allTimeResponse?.data?.metric_values);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [range, selectedCrypto, chainId]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allTimeResponse] = await Promise.all([
          axios.get<any>(
            `/api/unleash/market/metrics?currency=${chainCurrency}&blockchain=${chainId}&metrics=marketcap_change&metrics=sales_change&metrics=volume_change&metrics=holders_change&metrics=traders_change&metrics=traders_buyers_change&metrics=traders_sellers_change&metrics=transactions_change&metrics=marketcap&metrics=sales&metrics=volume&metrics=holders&metrics=traders&metrics=traders_buyers&metrics=traders_sellers&metrics=transactions&time_range=${cardRange}&include_washtrade=true`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
        ]);

        setCardData(allTimeResponse?.data?.metric_values);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [cardRange, chainId, chainCurrency]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const marketcapAndVolumeResponse = await axios.get(
          `/api/unleash/market/trend?currency=${chainCurrency}&blockchain=${chainId}&metrics=volume&metrics=sales&time_range=${marketRange}&include_washtrade=true`
        );

        setMarketcapAndVolume(marketcapAndVolumeResponse?.data);
      } catch (error) {
        console.log("Error :", error);
      }
    };

    fetchData();
  }, [marketRange, chainId, chainCurrency]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const traderResponse = await axios.get(
          `/api/unleash/market/trend?currency=${chainCurrency}&blockchain=${chainId}&metrics=traders&metrics=traders_buyers&metrics=traders_sellers&time_range=${traderRange}&include_washtrade=true`
        );

        setTrader(traderResponse?.data);
      } catch (error) {
        console.log("Error :", error);
      }
    };

    fetchData();
  }, [traderRange, chainId, chainCurrency]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const topCollectionResponse = await axios.get(
          `/api/unleash/collections?currency=${chainCurrency}&blockchain=${chainId}&metrics=sales&sort_by=sales&limit=10&time_range=${topCollectionRange}`
        );

        setTopCollectionData(topCollectionResponse?.data);
      } catch (error) {
        console.log("Error :", error);
      }
    };

    fetchData();
  }, [topCollectionRange, chainId, chainCurrency]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const topCollectionResponse = await axios.get(
          `/api/unleash/collections/categories/metrics?blockchain=${chainId}&metrics=sales&metrics=volume&sort_by=${categoryMarketCapFilter}&limit=10`
        );

        setCategoryMarketCapData(topCollectionResponse?.data);
      } catch (error) {
        console.log("Error :", error);
      }
    };

    fetchData();
  }, [chainId, chainCurrency, categoryMarketCapFilter]);

  const TradersCardsData = [
    {
      title: "MarketCap",
      value: cardData?.marketcap?.value,
      subValue: cardData?.marketcap_change?.value,
      color: "#4836FF",
      currency: "USD",
    },
    {
      title: "Sales",
      value: cardData?.sales?.value,
      subValue: cardData?.sales_change?.value,
      color: "#A49BFF",
      currency: "",
    },
    {
      title: "Volume",
      value: cardData?.volume?.value,
      subValue: cardData?.volume_change?.value,
      color: "#10DAB6",
      currency: "USD",
    },
    {
      title: "Holder",
      value: cardData?.holders?.value,
      subValue: cardData?.holders_change?.value,
      color: "#FE749B",
      currency: "",
    },
    {
      title: "Traders",
      value: cardData?.traders?.value,
      subValue: cardData?.traders_change?.value,
      color: "#10DAB6",
      currency: "",
    },
    {
      title: "Buyers",
      value: cardData?.traders_buyers?.value,
      subValue: cardData?.traders_buyers_change?.value,
      color: "#FE749B",
      currency: "",
    },
    {
      title: "Sellers",
      value: cardData?.traders_sellers?.value,
      subValue: cardData?.traders_sellers_change?.value,
      color: "#A49BFF",
      currency: "",
    },
    {
      title: "Transaction",
      value: cardData?.transactions?.value,
      subValue: cardData?.transactions_change?.value,
      color: "#4836FF",
      currency: "",
    },
  ];

  const marketAndVolume: chipChartData[] = [
    {
      name: "Sales",
      color: "#FFC155",
      value: marketcapAndVolume?.metrics?.sales?.value,
    },
    {
      name: "Volume",
      color: "#4836FF",
      value: marketcapAndVolume?.metrics?.volume?.value,
    },
  ];
  const traderChipData: chipChartData[] = [
    {
      name: "Traders",
      color: "#4836FF",
      value: trader?.metrics?.traders?.value,
    },
    {
      name: "Buyers",
      color: "#A49BFF",
      value: trader?.metrics?.traders_buyers?.value,
    },
    {
      name: "Sellers",
      color: "#7A40EB",
      value: trader?.metrics?.traders_sellers?.value,
    },
  ];

  const marketAndVolumeChart = marketcapAndVolume?.data_points?.map(
    (item: any) => {
      return {
        date: item?.date.slice(5, 10),
        sales: item?.values?.sales,
        volume: item?.values?.volume,
      };
    }
  );
  const traderChart = trader?.data_points?.map((item: any) => {
    return {
      date: item?.date.slice(5, 10),
      traders: item?.values?.traders,
      buyers: item?.values?.traders_buyers,
      sellers: item?.values?.traders_sellers,
    };
  });
  const topCollectionChart = topCollectionData?.collections?.map(
    (item: any) => {
      return {
        name: item?.metadata?.name?.slice(0, 5),
        sales: item?.metric_values?.sales?.value,
      };
    }
  );

  const topCollectionChipData: chipChartData[] = [
    {
      name: "Sales",
      color: "#4836FF",
      value: topCollectionData?.metric_ranges?.sales?.total,
    },
  ];
  const categoryMarketCapChart = categoryMarketCapData?.categories?.map(
    (item: any) => {
      return {
        name: item?.metadata?.name,
        volume: item?.metric_values?.volume?.value,
        sales: item?.metric_values?.sales?.value,
      };
    }
  );

  return (
    <Layout>
      <div className="w-full flex flex-col">
        <div className="p-3 sm:p-5 self-stretch flex-col justify-center gap-5 flex">
          <div className="flex flex-col gap-1">
            <span className="dark:text-white text-[26px] font-semibold">
              Market Mood
            </span>
          </div>

          {/* BaroMeter 
          <Barometer />*/}

          <div>
            <FearAndGreed />
          </div>

          {/* Data bar Charts */}
          <div className="flex w-full flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-medium dark:text-white">
                  Barometer
                </span>
                <Info height={5} weight={5} isTooltip={true} />
              </div>
              <div className="flex items-center">
                <TopBar
                  rarity={rarity}
                  setRarity={setRarity}
                  range={range}
                  setRange={setRange}
                  setSelectedCrypto={setSelectedCrypto}
                  selectedCrypto={selectedCrypto}
                />
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4 w-full ">
              <div className="md:w-[50%] rounded-md flex flex-col gap-4 p-4 text-grey min-h-[150px] bg-white dark:bg-dark-secondary-dark">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-base text-black dark:text-grey">
                    Traders(24H)
                  </span>
                  <Info height={4} weight={4} isTooltip={true} />
                </div>
                <DatabarChart
                  minValue={data?.traders_buyers?.value}
                  maxValue={data?.traders_sellers?.value}
                  nameA="Buyers"
                  nameB="Sellers"
                />
              </div>
              <div className="md:w-[50%] rounded-md flex flex-col gap-4 p-4 text-grey min-h-[150px] bg-white dark:bg-dark-secondary-dark">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-base text-black dark:text-grey">
                    30D Transactions & Transfers
                  </span>
                  <Info height={4} weight={4} isTooltip={true} />
                </div>
                <DatabarChart
                  minValue={data?.transactions?.value}
                  maxValue={data?.transfers?.value}
                  nameA="Transactions"
                  nameB="Transfers"
                />
              </div>
            </div>
          </div>
        </div>

        <>
          <NFTBrandSection
            // title={`Traders`}
            title={selectedValue}
            sectionTitle="Collection Market Data"
            setSelectedValue={setCardRange}
            selectedValue={cardRange}
            dropdownOptions={cardFilter}
          >
            <div className="w-full rounded-xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-8">
              {/* Map over the data and render a detail card for each item */}
              {TradersCardsData.map((item, index) => (
                <div
                  key={index}
                  className="flex gap-8 w-full flex-col sm:flex-row"
                >
                  <NFTBrandDetailCard
                    title={item.title}
                    headingVersion={2}
                    className="bg-light-black-light dark:bg-dark-black-light bg-opacity-100 min-h-[295px]"
                  >
                    <span className="text-[22px] font-semibold text-black dark:text-white">
                      {item.currency === "USD"
                        ? `$${toFixedValue(+item?.value)?.toLocaleString()}`
                        : toFixedValue(+item?.value)?.toLocaleString()}
                    </span>
                    <div className="flex flex-col relative h-full justify-center items-center">
                      <ProgressCircle
                        value={100}
                        color={item?.color}
                        size="xl"
                        strokeWidth={17}
                        className="circleChart"
                      >
                        <div className="flex flex-col justify-center items-center">
                          {/* <div className="text-lg text-grey">{item?.title}</div> */}
                          <div className="text-[22px]  justify-center items-center font-semibold text-black dark:text-white flex flex-col">
                            <span>{toFixedValue(+item?.subValue)}%</span>
                          </div>
                        </div>{" "}
                      </ProgressCircle>
                    </div>
                  </NFTBrandDetailCard>
                </div>
              ))}
            </div>
          </NFTBrandSection>
        </>

        <div className="p-3 sm:p-5 gap-5 flex flex-col">
          {/* <BlueChipIndex /> */}
          {/* <VolumeAndSales /> */}
          {/* <MarketCapAndVolume maxTicksLimit={maxTicksLimit} /> */}
          <MarketCap
            chipValue={marketAndVolume}
            chartData={marketAndVolumeChart}
            setRange={setMarketRange}
          />
          <HoldersAndTraders
            chipValue={traderChipData}
            chartData={traderChart}
            setRange={setTraderRange}
          />
          <div className="flex flex-col xl:flex-row justify-center gap-5">
            <CategoryMarketCap
              chartData={categoryMarketCapChart}
              setRange={setCategoryMarketCapFilter}
            />
            <TopCollections
              chipValue={topCollectionChipData}
              chartData={topCollectionChart}
              setRange={setTopCollectionRange}
            />
          </div>
          {/* <HeadingTitle title={"Share by Chain"}>
            <p className="mt-2 text-sm font-normal text-grey">
              Lorem ipsum dolor sit amet consectetur.
            </p>
          </HeadingTitle>
          <ShareByChain /> */}
        </div>
      </div>
    </Layout>
  );
};

export default MarketMood;
