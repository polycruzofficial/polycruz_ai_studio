import React, { useEffect, useState } from "react";
import { ProgressBar } from "@tremor/react";
import NFTBrandSection from "./component/NFTBrandSection";
import NFTBrandDetailCard from "./component/NFTBrandDetailCard";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import { useParams } from "next/navigation";
import { toFixedValue } from "lib/numbers";
import PercentView from "components/ui/PercentView";
import { AreaChart, BarChart } from "@tremor/react";
import { useBlockChain } from "context/BlockChainContext";

interface ChartData {
  date: string;
  Running: number;
}

const IndustryTrendsSection = () => {
  const { chainId, chainCurrency } = useBlockChain();

  const [data, setData] = useState<any>([]);
  const [chartData, setChartData] = useState<any>([]);

  const collectionId = useParams();

  useEffect(() => {
    const fetchData = async () => {
      if (!chainId || !collectionId?.id) {
        return;
      }

      try {
        const [allTimeResponse] = await Promise.all([
          // const [allTimeResponse, chartDataResponse] = await Promise.all([
          axios.get(
            `/api/unleash/collection/${chainId}/${collectionId?.id}/metrics?currency=${chainCurrency}&metrics=holders_tokens_1&metrics=holders_tokens_2&metrics=holders_tokens_3_5&metrics=holders_tokens_6_9&metrics=holders_tokens_10_15&metrics=holders_tokens_16_25&metrics=holders_tokens_9plus&metrics=holders_tokens_25plus&time_range=all&include_washtrade=true&metrics=holders&metrics=holders_change`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
          // axios.get(
          //   `/api/unleash/collection/${chainId}/${collectionId?.id}/trend?currency=${chainCurrency}&metrics=holders&time_range=all&include_washtrade=true`,
          //   { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          // ),
        ]);
        setData(allTimeResponse?.data?.metric_values);
        // setChartData(chartDataResponse?.data?.data_points);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    // Ensure collectionId is defined before calling fetchData
    if (collectionId?.id) {
      fetchData();
    }
  }, [chainId, chainCurrency, collectionId]);

  const AreaChartData = chartData.slice(-10)?.map((item: any) => {
    return {
      date: item?.date.slice(5, 10),
      value: item?.values?.holders,
    };
  });

  // console.log(a);

  const cardData = [
    {
      name: "Holder 1",
      value: data?.holders_tokens_1?.value,
    },
    {
      name: "Holder 2",
      value: data?.holders_tokens_2?.value,
    },
    {
      name: "Holder 3 to 5",
      value: data?.holders_tokens_3_5?.value,
    },
    {
      name: "Holder 6 to 9",
      value: data?.holders_tokens_6_9?.value,
    },
    {
      name: "Holder 10 to 15",
      value: data?.holders_tokens_10_15?.value,
    },
    {
      name: "Holder 16 to 25",
      value: data?.holders_tokens_16_25?.value,
    },
    {
      name: "Holder 9 Plus",
      value: data?.holders_tokens_9plus?.value,
    },
    {
      name: "Holder 25 Plus",
      value: data?.holders_tokens_25plus?.value,
    },
  ];

  return (
    <section className="px-6 flex flex-col gap-5 mt-10">
      <span className="text-2xl font-semibold">Holder History</span>
      <div className="dark:bg-secondary-dark bg-white rounded-xl w-full flex flex-col gap-5 p-6">
        <div className="flex flex-col lg:flex-row gap-5">
          <div className="p-2 sm:p-8 w-full flex flex-col md:flex-row bg-light-black-light dark:bg-dark-black-light rounded-xl">
            <div className="sm:p-8 flex flex-col flex-[4] bg-light-black-light dark:bg-dark-black-light rounded-xl gap-8">
              <NFTBrandDetailCard
                headingVersion={2}
                className="dark:bg-secondary-dark bg-white min-h-[250px] "
                title="Holders"
              >
                <div className="flex flex-col h-full justify-center items-center">
                  <span className="text-[38px] font-bold text-black dark:text-white">
                    {data?.holders?.value}
                  </span>
                  <span className="text-[38px] font-bold text-black dark:text-white">
                    <PercentView value={+data?.holders_change?.value} />
                  </span>
                </div>
              </NFTBrandDetailCard>
              {/* <NFTBrandDetailCard
                headingVersion={2}
                className="dark:bg-secondary-dark bg-white min-h-[250px]"
                title="Holders Change"
              >
                <div className="flex flex-col h-full justify-center items-center">
                  <AreaChart
                    className="mt-4 h-44 stroke-primary"
                    data={AreaChartData}
                    index="date"
                    categories={["value"]}
                    colors={["primary"]}
                    yAxisWidth={40}
                    showYAxis={true}
                    showXAxis={true}
                    showGridLines={true}
                    showLegend={false}
                    showAnimation
                  />
                </div>
              </NFTBrandDetailCard> */}
            </div>
            <div className="sm:p-8 w-full flex-[4] bg-light-black-light dark:bg-dark-black-light rounded-xl gap-8">
              <NFTBrandDetailCard
                headingVersion={2}
                className="dark:bg-secondary-dark bg-white flex-[2]"
                title="Numbers of Holder"
              >
                <div className="flex flex-col h-full">
                  {/* <BarList
                  data={data}
                  className="mt-2 w-full bg-opacity-100 rounded-md"
                  color={"primary-light"}
                /> */}
                  {cardData.map((item, index) => (
                    <div
                      key={index}
                      className="text-tremor-default text-tremor-content dark:text-dark-tremor-content mt-4"
                    >
                      <div className="flex items-end justify-between">
                        <div className="flex gap-2">
                          <span>{item.name}</span>
                          <span className="font-semibold text-white dark:dext-black">
                            {item.value}
                          </span>
                        </div>
                        <span>
                          {toFixedValue(
                            (item.value / data?.holders?.value) * 100
                          )}
                          %
                        </span>
                      </div>
                      <ProgressBar
                        value={toFixedValue(
                          (item.value / data?.holders?.value) * 100
                        )}
                        // color={"primary-light"}
                        className="mt-3"
                        id="progress-bar"
                        tooltip={`${toFixedValue(item.value)}`}
                      />
                    </div>
                  ))}
                </div>
              </NFTBrandDetailCard>
            </div>
          </div>
          {/* <NFTBrandDetailCard
          title="Projection"
          subtitle={`Web3 Sports Industry \n Estimated Value`}
        >
          <div className="flex flex-col h-full justify-center items-center">
            <span className="text-[38px] font-bold text-black dark:text-white">
              $41B
            </span>
            <span className="text-grey font-medium">by 2030</span>
          </div>
        </NFTBrandDetailCard> */}
        </div>
      </div>
    </section>
    // </NFTBrandSection>
  );
};

export default IndustryTrendsSection;
