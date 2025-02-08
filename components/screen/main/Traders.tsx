import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
} from "recharts";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import FormatEth from "components/FormatEth";

interface chipChartData {
  name: string;
  color: string;
  value: string;
  // change: string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: { value: number }[];
  label?: string;
  type?: any;
}

const CustomTooltip: React.FC<CustomTooltipProps> = ({
  active,
  payload,
  label,
  type,
}) => {
  if (!active || !payload || !payload.length) return null;

  const tooltipContent: any = {
    trader: (
      <>
        <p>
          Trader: <span style={{ color: "#fff" }}>{payload[0]?.value}</span>
        </p>
        <p>
          Buyer: <span style={{ color: "#fff" }}>{payload[1]?.value}</span>
        </p>
        <p>
          Seller: <span style={{ color: "#fff" }}>{payload[2]?.value}</span>
        </p>
      </>
    ),
  };

  return (
    <div style={tooltipStyle}>
      <p>{label}</p>
      {tooltipContent[type]}
    </div>
  );
};

const tooltipStyle = {
  backgroundColor: "black",
  color: "white",
  padding: "8px",
  borderRadius: "8px",
  fontSize: "14px",
};

const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  { tabName: "3M" },
  { tabName: "1y" },
  { tabName: "All Time" },
];

const Traders = () => {
  const [loading, setLoading] = useState(true);
  const [traderData, setTraderData] = useState([]);
  const [traderRange, setTraderRange] = useState(filter[0].tabName);
  const [chipData, setChipData] = useState<any>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [traderResponse, chipResponse] = await Promise.all([
          axios.get(
            `/api/nft-go/eth/v1/market/rank/marketplaces/${traderRange}?sort_by=volume&asc=false&offset=0&limit=10&exclude_wash_trading=false`
          ),
          axios.get(`/api/nft-go/eth/v1/market/metrics`),
        ]);
        setTraderData(traderResponse?.data?.marketplaces_info || []);
        setChipData(chipResponse?.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [traderRange]);

  const traderChart = traderData?.map((item: any) => {
    return {
      name: item?.marketplace_name,
      traders: item?.trader_num,
      buyers: item?.buyer_num,
      sellers: item?.seller_num,
    };
  });

  const traderChipData: chipChartData[] = [
    {
      name: "Traders",
      color: "#4836FF",
      value: chipData?.trader_num?.[traderRange],
    },
    {
      name: "Buyers",
      color: "#A49BFF",
      value: chipData?.buyer_num?.[traderRange],
    },
    {
      name: "Sellers",
      color: "#7A40EB",
      value: chipData?.seller_num?.[traderRange],
    },
  ];

  return (
    <div className="m-5">
      <div className="p-3 md:p-6 rounded-xl border dark:border-dark-black-01 border-light-black-01 bg-white dark:bg-dark-secondary-dark mb-5">
        <span className="font-medium text-xl text-black dark:text-white">
          Traders
        </span>
        <div className="flex flex-col md:flex-row gap-3 justify-between">
          <div className="flex gap-4 my-3">
            {traderChipData.map((item, index) => (
              <div
                className="border-r-[1px] border-black01 pr-[12px] flex flex-col gap-[2px] last:border-none"
                key={index}
              >
                <div className="flex items-center gap-[6px]">
                  <div
                    className={`
                      h-[10px] w-[10px] rounded-full bg-[${item.color}]`}
                  ></div>
                  <span className="text-grey text-[14px]">{item.name}</span>
                </div>
                <div className="flex items-end gap-1">
                  <div className="flex items-center gap-[6px]">
                    <span className=" text-[14px] font-medium text-light-white-light dark:text-white">
                      {item.name == "Volume"
                        ? `$${Number(item.value)?.toLocaleString()}`
                        : Number(item.value)?.toLocaleString()}
                    </span>
                    {/* <EthIcon className="fill-grey w-3 h-3" /> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex gap-5 items-center">
            <div className="flex items-center gap-3 xl:gap-5 w-full justify-end sm:w-auto">
              <GraphFilter
                categories={filter}
                isLeftBorder
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setTraderRange(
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
            data={traderChart}
            margin={{
              top: 30,
              right: -10,
              left: -10,
              bottom: 0,
            }}
          >
            <CartesianGrid
              vertical={false}
              strokeDasharray="0 0"
              className="stroke-1 stroke-tremor-border dark:stroke-dark-tremor-border"
            />
            <XAxis
              axisLine={false}
              tickLine={false}
              dataKey="name"
              fontSize={12}
              className="stroke-1 stroke-tremor-border dark:stroke-dark-tremor-border"
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              yAxisId="left"
              fontSize={12}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              yAxisId="right"
              orientation="right"
              fontSize={12}
            />
            {/* <Tooltip /> */}
            <Tooltip content={<CustomTooltip type="trader" />} />
            <Bar yAxisId="left" dataKey="traders" barSize={30} fill="#4836FF" />
            <Bar yAxisId="right" dataKey="buyers" barSize={30} fill="#A49BFF" />
            <Bar
              yAxisId="right"
              dataKey="sellers"
              barSize={30}
              fill="#7A40EB"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Traders;
