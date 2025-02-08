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
    volume: (
      <>
        <p>
          Volume:{" "}
          <span style={{ color: "#fff" }}>
            <FormatEth
              amount={(+payload[0]?.value)?.toFixed()}
              maximumFractionDigits={0}
            />
          </span>
        </p>
        <p>
          Sales: <span style={{ color: "#fff" }}>{payload[1]?.value}</span>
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

const VolumeAndSales = () => {
  const [loading, setLoading] = useState(true);
  const [volumeAndSaleData, setVolumeAndSaleData] = useState([]);
  const [volumeRange, setVolumeRange] = useState(filter[0].tabName);
  const [chipData, setChipData] = useState<any>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [volumeResponse, chipResponse] = await Promise.all([
          axios.get(
            `/api/nft-go/eth/v1/market/rank/marketplaces/${volumeRange}?sort_by=volume&asc=false&offset=0&limit=10&exclude_wash_trading=false`
          ),

          axios.get(`/api/nft-go/eth/v1/market/metrics`),
        ]);
        setVolumeAndSaleData(volumeResponse?.data?.marketplaces_info || []);
        setChipData(chipResponse?.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [volumeRange]);

  const volumeAndSalesChart = volumeAndSaleData?.map((item: any) => {
    return {
      name: item?.marketplace_name,
      volume: item?.volume_eth,
      sales: item?.sale_num,
    };
  });
  const volumeChipData: chipChartData[] = [
    {
      name: "Volume",
      color: "#4836FF",
      value: chipData?.volume?.[volumeRange],
    },
    {
      name: "Sales",
      color: "#A49BFF",
      value: chipData?.sale_num?.[volumeRange],
    },
  ];

  return (
    <div className="m-5">
      <div className="p-3 md:p-6 rounded-xl border dark:border-dark-black-01 border-light-black-01 bg-white dark:bg-dark-secondary-dark">
        <span className="font-medium text-xl text-black dark:text-white">
          Volume & Sales
        </span>
        <div className="flex flex-col md:flex-row gap-3 justify-between">
          <div className="flex gap-4 my-3">
            {volumeChipData.map((item, index) => (
              <div
                className="border-r-[1px] border-black01 pr-[12px] flex flex-col gap-[2px] last:border-none"
                key={index}
              >
                <div className="flex items-center gap-[6px]">
                  <div
                    className={`h-[10px] w-[10px] rounded-full
                      bg-[${item.color}]`}
                  ></div>
                  <span className="text-grey text-[14px]">{item.name}</span>
                </div>
                <div className="flex items-end gap-1">
                  <div className="flex items-center gap-[6px]">
                    <span className=" text-[14px] font-medium text-light-white-light dark:text-white">
                      {item.name == "Volume" ? (
                        <FormatEth
                          amount={+item.value}
                          maximumFractionDigits={0}
                        />
                      ) : (
                        Number(item.value)?.toLocaleString()
                      )}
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
                  setVolumeRange(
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
            data={volumeAndSalesChart}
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
            <Tooltip content={<CustomTooltip type="volume" />} />
            <Bar yAxisId="left" dataKey="volume" barSize={30} fill="#4836FF" />
            <Bar yAxisId="right" dataKey="sales" barSize={30} fill="#A49BFF" />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default VolumeAndSales;
