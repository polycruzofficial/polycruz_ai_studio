import React, { useEffect, useState } from "react";
import { ProgressCircle } from "@tremor/react";
import NFTBrandDetailCard from "pages/nft/overview/component/NFTBrandDetailCard";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import { useParams } from "next/navigation";
import { toFixedValue } from "lib/numbers";
import NFTBrandSection from "pages/nft/overview/component/NFTBrandSection";
import { useBlockChain } from "context/BlockChainContext";

interface NFTBrandSectionProps {
  dataList: any;
}

const ChartUtility = ({ dataList }: NFTBrandSectionProps) => {
  const { chainId } = useBlockChain();

  const [data, setData] = useState<any>([]);
  const collectionId = useParams();

  // const dropdownOptions = [{ label: "Traders" }, { label: "WashTraders" }];

  const dropdownOptions = [
    {
      label: "Games",
    },
    {
      label: "Metaverse",
    },
    {
      label: "Sports",
    },
    {
      label: "Collectibles",
    },

    {
      label: "Music",
    },
    {
      label: "Arts",
    },
    {
      label: "Photography",
    },
    {
      label: "Avatar",
    },

    {
      label: "Utility",
    },
    {
      label: "Cards",
    },
    {
      label: "Domain Names",
    },
    // {
    //   label: "DeFi",
    // },
    {
      label: "Others",
    },
  ];

  const [selectedValue, setSelectedValue] = useState(dropdownOptions[0].label);

  useEffect(() => {
    const fetchData = async () => {
      const [allTimeResponse] = await Promise.all([
        axios.get(
          `/api/unleash/collections/categories/metrics?blockchain=${chainId}&metrics=volume&metrics=sales&metrics=transactions&metrics=holders&sort_by=sales&sort_order=desc`,
          { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
        ),
      ]);
      setData(allTimeResponse.data?.categories);
    };

    fetchData();
  }, [selectedValue, chainId]);

  const FilteredData = data.filter(
    (item: any) =>
      item.metadata.name.toLowerCase() === selectedValue.toLowerCase()
  );

  const TradersCardsData = [
    {
      title: "Volume",
      value: FilteredData[0]?.metric_values?.volume?.value,
      subValue: 100,
      color: "#4836FF",
      currency: "USD",
    },
    {
      title: "Sales",
      value: FilteredData[0]?.metric_values?.sales?.value,
      subValue: 100,
      color: "#A49BFF",
      currency: "",
    },
    {
      title: "Transaction",
      value: FilteredData[0]?.metric_values?.transactions?.value,
      subValue: 100,
      color: "#10DAB6",
      currency: "",
    },
    {
      title: "Holders",
      value: FilteredData[0]?.metric_values?.holders?.value,
      subValue: 100,
      color: "#FE749B",
      currency: "",
    },
  ];

  return (
    <NFTBrandSection
      // title={`Traders`}
      title={selectedValue}
      sectionTitle="Collection Category Market"
      setSelectedValue={setSelectedValue}
      selectedValue={selectedValue}
      dropdownOptions={dropdownOptions}
    >
      <div className="w-full rounded-xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 gap-3 md:gap-8">
        {/* Map over the data and render a detail card for each item */}
        {TradersCardsData.map((item, index) => (
          <div key={index} className="flex gap-8 w-full flex-col sm:flex-row">
            <NFTBrandDetailCard
              // title={item.title}
              headingVersion={2}
              className="bg-light-black-light dark:bg-dark-black-light bg-opacity-100 min-h-[295px]"
            >
              <span className="text-[22px] font-semibold justify-between text-grey text-[16px] font-medium">
                {item.title}
              </span>
              <div className="flex flex-col relative h-full justify-center items-center">
                <ProgressCircle
                  value={item.subValue}
                  color={item?.color}
                  size="xl"
                  strokeWidth={15}
                  className="circleChart"
                >
                  <div className="flex flex-col justify-center items-center">
                    {/* <div className="text-lg text-grey">{item?.title}</div> */}
                    <div className="text-[16px]  justify-center items-center font-semibold text-black dark:text-white flex flex-col">
                      <span>
                        {/* {item.currency === "USD"
                          ? `$${toFixedValue(+item?.value)?.toLocaleString()}`
                          : toFixedValue(+item?.value)?.toLocaleString()} */}
                        {item.currency === "USD"
                          ? `$${(+item?.value).toLocaleString(undefined, {
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            })}`
                          : (+item?.value)?.toLocaleString(undefined, {
                              minimumFractionDigits: 0,
                              maximumFractionDigits: 0,
                            })}
                      </span>
                    </div>
                  </div>
                </ProgressCircle>
              </div>
            </NFTBrandDetailCard>
          </div>
        ))}
      </div>
    </NFTBrandSection>
  );
};

export default ChartUtility;
