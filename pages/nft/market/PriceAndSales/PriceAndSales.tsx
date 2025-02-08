import React, { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import {
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { cn } from "lib/utils";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import Switch from "components/latest/switch/Switch";
import Info from "components/latest/info/Info";

interface ChartData {
  name: string;
  LowPrice: number;
  HighPrice: number;
  AvgPrice: number;
}

const chartData: ChartData[] = [
  {
    name: "Sept 24",
    LowPrice: 0,
    HighPrice: -20,
    AvgPrice: 60,
  },
  {
    name: "Sept 25",
    LowPrice: -20,
    HighPrice: 20,
    AvgPrice: 20,
  },
  {
    name: "Sept 26",
    LowPrice: 0,
    HighPrice: -20,
    AvgPrice: 60,
  },
  {
    name: "Sept 27",
    LowPrice: 20,
    HighPrice: -60,
    AvgPrice: 100,
  },
  {
    name: "Sept 28",
    LowPrice: 60,
    HighPrice: 20,
    AvgPrice: 0,
  },
  {
    name: "Sept 29",
    LowPrice: 20,
    HighPrice: 60,
    AvgPrice: -20,
  },
  {
    name: "Sept 30",
    LowPrice: 0,
    HighPrice: 20,
    AvgPrice: -100,
  },
];

interface graphData {
  name: string;
  color: string;
  value: string;
  change: string;
}

const holderTraders: graphData[] = [
  {
    name: "High Price",
    color: "bg-primary-light",
    value: "45.49",
    change: "-46.15%",
  },
  {
    name: "Avg Price(All)",
    color: "bg-primary",
    value: "44.03",
    change: "-46.15%",
  },
  {
    name: "Low Price",
    color: "bg-light-primary-light-100",
    value: "352.27",
    change: "-46.15%",
  },
];

const PriceAndSales = () => {
  const [outliers, setOutliers] = useState(false);
  const filter = [
    { tabName: "All Time" },
    { tabName: "12mo" },
    { tabName: "3mo" },
    { tabName: "30d" },
    { tabName: "7d" },
    { tabName: "24h" },
  ];
  const [range, setRange] = useState<string>("7d");
  //   console.log("range =",range);

  // const customTicks = [100, 60, 20, 0, -20, -60, -100];

  return (
    <div className="p-3 md:p-6 rounded-xl bg-white dark:bg-dark-secondary-dark">
      <div className="flex items-center gap-2">
        <span className="font-medium text-xl text-black dark:text-white">
          Price & Sales
        </span>
        <Info iconType="questionMark" height={5} weight={5} isTooltip={true} />
      </div>
      <span className="text-xs text-grey">846.844 ETH</span>
      <div className="flex flex-col md:flex-row gap-3 justify-between">
        <div className="flex gap-4 my-3 flex-wrap">
          {holderTraders?.map((item, index) => {
            return (
              <div
                className="border-r-[1px] border-black01 pr-[12px] flex flex-col gap-[2px] last:border-none"
                key={index}
              >
                <div className="flex items-center gap-[6px]">
                  <div
                    className={cn(
                      "h-[10px] w-[10px] rounded-full",
                      item?.color
                    )}
                  ></div>
                  <span className="text-grey text-[14px]">{item?.name}</span>
                </div>
                <div className="flex items-end gap-1">
                  <div className="flex items-center gap-[6px]">
                    <span className=" text-[14px] font-medium text-light-white-light dark:text-white">
                      {item?.value}
                    </span>
                    <EthIcon className="fill-grey w-3 h-3" />
                  </div>
                  <span className="text-[10px] text-light-red dark:text-dark-red">
                    {item?.change}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-5 items-center">
          <div className="flex items-center gap-2">
            <Switch
              enabled={outliers}
              onChange={(v: any) => setOutliers((e: any) => !e)}
              disabled={false}
              icon={""}
              large={false}
            />
            <span className="text-grey text-sm">Outliers</span>
          </div>
          <div className="flex items-center gap-3 xl:gap-5 w-full justify-end sm:w-auto">
            <GraphFilter
              categories={filter}
              isLeftBorder
              selectedTabRoundedStyle={false}
              onTabChange={(option: any) => {
                setRange(
                  option?.tabName === "All Time" ? "all" : option?.tabName
                );
              }}
              placeholder={filter[0]?.tabName}
            />
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <ComposedChart
          data={chartData}
          margin={{
            top: 30,
            right: 10,
            left: -30,
            bottom: 0,
          }}
        >
          <CartesianGrid
            strokeDasharray="0 0"
            className="stroke-1 stroke-tremor-border dark:stroke-dark-tremor-border"
          />
          <XAxis
            axisLine={false}
            tickLine={false}
            dataKey="name"
            fontSize={12}
            className="stroke-1 stroke-tremor-border dark:stroke-dark-tremor-border"
          // scale="band"
          // dx={100}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            fontSize={12}
          //   ticks={customTicks}
          />
          <Tooltip />
          <Area
            dataKey="AvgPrice"
            fill="#4836FF"
            fillOpacity={1}
            stroke="#4836FF"
          />
          <Line
            dataKey="HighPrice"
            fill="#A49BFF"
            stroke="#A49BFF"
            strokeWidth={1.5}
          />
          <Line
            dataKey="LowPrice"
            fill="#D2CDFF"
            stroke="#D2CDFF"
            strokeDasharray="5 5"
            strokeWidth={1.5}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PriceAndSales;
