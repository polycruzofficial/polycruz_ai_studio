import React, { useEffect, useState } from "react";
import { ProgressCircle } from "@tremor/react";
import NFTBrandSection from "./component/NFTBrandSection";
import NFTBrandDetailCard from "./component/NFTBrandDetailCard";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import { useParams } from "next/navigation";
import { toFixedValue } from "lib/numbers";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import HeadingTitle from "components/latest/HeadingTitle";
import { useBlockChain } from "context/BlockChainContext";

const dropdownOptions = [{ label: "Traders" }, { label: "WashTraders" }];
const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  { tabName: "90d" },
];
const UtilitySection = () => {
  const { chainId, chainCurrency } = useBlockChain();

  const [selectedValue, setSelectedValue] = useState(dropdownOptions[0]?.label); // Initialize selected value with the first option
  const [data, setData] = useState<any>([]);
  const [range, setRange] = useState<any>(filter[0]?.tabName);

  const collectionId = useParams();

  useEffect(() => {
    if (!chainId || !collectionId?.id) {
      return;
    }

    const fetchData = async () => {
      try {
        const [allTimeResponse] = await Promise.all([
          axios.get(
            `/api/unleash/collection/${chainId}/${collectionId.id}/metrics?currency=${chainCurrency}&metrics=traders&metrics=traders_buyers&metrics=traders_sellers&metrics=marketcap&metrics=washtrade_assets&metrics=washtrade_suspect_sales&metrics=washtrade_volume&metrics=washtrade_wallets&metrics=traders_change&metrics=traders_buyers_change&metrics=traders_sellers_change&metrics=marketcap_change&metrics=washtrade_assets_change&metrics=washtrade_suspect_sales_change&metrics=washtrade_volume_change&metrics=washtrade_wallets_change&time_range=${range}&include_washtrade=true`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
        ]);
        setData(allTimeResponse?.data?.metric_values);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [range]);

  const TradersCardsData = [
    {
      title: "Traders",
      value: data?.traders?.value,
      subValue: data?.traders_change?.value,
      color: "#4836FF",
      currency: "",
    },
    {
      title: "Buyers",
      value: data?.traders_buyers?.value,
      subValue: data?.traders_buyers_change?.value,
      color: "#A49BFF",
      currency: "",
    },
    {
      title: "Sellers",
      value: data?.traders_sellers?.value,
      subValue: data?.traders_sellers_change?.value,
      color: "#10DAB6",
      currency: "",
    },
    {
      title: "MarketCap",
      value: data?.marketcap?.value,
      subValue: data?.marketcap_change?.value,
      color: "#FE749B",
      currency: "USD",
    },
  ];
  const WashtradeCardsData = [
    {
      title: "Washtrade Assets",
      value: data?.washtrade_assets?.value,
      subValue: data?.washtrade_assets_change?.value,
      color: "#4836FF",
      currency: "",
    },
    {
      title: "Washtrade Suspect Sales",
      value: data?.washtrade_suspect_sales?.value,
      subValue: data?.washtrade_suspect_sales_change?.value,
      color: "#A49BFF",
      currency: "",
    },
    {
      title: "Washtrade Volume",
      value: data?.washtrade_volume?.value,
      subValue: data?.washtrade_volume_change?.value,
      color: "#10DAB6",
      currency: "",
    },
    {
      title: "Washtrade Wallets",
      value: data?.washtrade_wallets?.value,
      subValue: data?.washtrade_wallets_change?.value,
      color: "#FE749B",
      currency: "",
    },
  ];

  return (
    <>
      <section className="px-6 flex flex-col gap-5 mt-10">
        <HeadingTitle title="Market Overview" />
        <div className="dark:bg-secondary-dark bg-white rounded-xl w-full flex flex-col gap-5 p-6">
          <div className="flex justify-between items-center">
            <span className="text-lg font-medium">{selectedValue}</span>
            <div className="flex items-center gap-4">
              <Select
                defaultValue={selectedValue}
                onValueChange={setSelectedValue}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {dropdownOptions?.map((option, index) => (
                      <SelectItem value={option?.label} key={index}>
                        {option?.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
              <GraphFilter
                categories={filter}
                isLeftBorder={true}
                shouldApplyBorder={false}
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setRange(option.tabName);
                }}
                placeholder={filter[0]?.tabName}
                defaultValue={filter[0]?.tabName}
              />
            </div>
          </div>
          <div className="w-full rounded-xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-8">
            {/* Map over the data and render a detail card for each item */}
            {(selectedValue === "Traders"
              ? TradersCardsData
              : WashtradeCardsData
            ).map((item, index) => (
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
                      // value={item.subValue}
                      color={item?.color}
                      size="xl"
                      strokeWidth={17}
                      className="circleChart"
                    >
                      <div className="flex flex-col justify-center items-center">
                        {/* <div className="text-lg text-grey">{item?.title}</div> */}
                        <div className="text-[22px]  justify-center items-center font-semibold text-black dark:text-white flex flex-col">
                          <span>{+item?.subValue?.toFixed(3)}%</span>
                        </div>
                      </div>{" "}
                    </ProgressCircle>
                  </div>
                </NFTBrandDetailCard>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default UtilitySection;
