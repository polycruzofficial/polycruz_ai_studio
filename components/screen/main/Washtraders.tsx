import { Box, Typography } from "@mui/material";
import InfoToolTip from "components/InfoToolTip";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ApexOptions } from "apexcharts";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import { Doughnut } from "react-chartjs-2";
import { cn } from "lib/utils";
import { useBlockChain } from "context/BlockChainContext";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

const Chart = dynamic(() => import("react-apexcharts"), {
  ssr: false,
});

const dropdownOptions = [
  { value: "15m", label: "15m" },
  { value: "30m", label: "30m" },
  { value: "24h", label: "24h" },
  { value: "7d", label: "7d" },
  { value: "30d", label: "30d" },
  { value: "all", label: "All" },
];

const cryptoTabsData = [{ tabName: "Volume" }, { tabName: "Sale" }];

interface ChartData {
  options: ApexOptions;
  series: any[];
}

interface DataItem {
  name: string;
  value: number;
}

const Washtraders = () => {
  const { chainId, chainCurrency } = useBlockChain();
  const [range, setRange] = useState(dropdownOptions[3]?.label);
  const [rarity, setRarity] = useState(false);
  const [tradingSizeSwitch, setTradingSizeSwitch] = useState(false);
  const [traders, setTraders] = useState(false);
  const [data, setData] = useState([]);
  const [selectedValue, setSelectedValue] = useState(dropdownOptions[0]?.label);
  const [selectedCrypto, setSelectedCrypto] = useState("volume");
  const [WashtradeData, setWashtradeData] = useState([]);
  const [WashtradeSaleData, setWashtradeSaleData] = useState([]);
  const [WashtradeVolumeData, setWashtradeVolumeData] = useState([]);
  const [WashtradeTraderWalletData, setWashtradeTraderWalletData] = useState(
    []
  );

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [
          washtradeSaledataRes,
          washtradeVolumedataRes,
          washtradeWalletdataRes,
          washtradeData,
        ] = await Promise.all([
          axios.get<any>(
            `/api/unleash/marketplaces?currency=${chainCurrency}&blockchain=${chainId}&metrics=washtrade_suspect_sales&sort_by=washtrade_suspect_sales&sort_order=desc&offset=0&limit=5&time_range=${range}&include_washtrade=true`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
          axios.get<any>(
            `/api/unleash/marketplaces?currency=${chainCurrency}&blockchain=${chainId}&metrics=washtrade_volume&sort_by=washtrade_volume&sort_order=desc&offset=0&limit=5&time_range=${range}&include_washtrade=true`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
          axios.get<any>(
            `/api/unleash/marketplaces?currency=${chainCurrency}&blockchain=${chainId}&metrics=washtrade_wallets&sort_by=washtrade_wallets&sort_order=desc&offset=0&limit=5&time_range=${range}&include_washtrade=true`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
          axios.get<any>(
            `/api/unleash/marketplaces?currency=${chainCurrency}&blockchain=${chainId}&metrics=washtrade_assets&metrics=washtrade_assets_change&sort_by=washtrade_assets&sort_order=desc&offset=0&limit=5&time_range=${range}&include_washtrade=true`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
        ]);

        setWashtradeSaleData(washtradeSaledataRes?.data?.marketplaces);
        setWashtradeVolumeData(washtradeVolumedataRes?.data?.marketplaces);
        setWashtradeTraderWalletData(
          washtradeWalletdataRes?.data?.marketplaces
        );
        setWashtradeData(washtradeData?.data?.marketplaces);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [range, traders, chainId, chainCurrency]);

  const colors = ["#4E18C3", "#7A40EB", "#A565FF", "#A49BFF", "#E5E8EB"];

  const generateChart = (data: any, metric: string, label: string) => {
    return {
      labels: data?.map((item: any) => ({
        name: item?.metadata?.name,
        value: item?.metric_values?.[metric]?.value,
      })),
      datasets: [
        {
          label,
          data: data?.map((item: any) => item?.metric_values?.[metric]?.value),
          backgroundColor: colors,
          borderWidth: 0,
        },
      ],
    };
  };

  const chartA = generateChart(
    WashtradeData,
    "washtrade_assets",
    "Volume by Chain"
  );
  const chartB = generateChart(
    WashtradeSaleData,
    "washtrade_suspect_sales",
    "Suspected Sales"
  );

  const chartC = generateChart(
    WashtradeVolumeData,
    "washtrade_volume",
    "Washtrade Volume"
  );
  const chartD = generateChart(
    WashtradeTraderWalletData,
    "washtrade_wallets",
    "Trader Wallets"
  );

  const renderDoughnutChart = (chartData: any, title: string) => (
    <div className="shrink basis-0 p-5 dark:bg-dark-secondary-dark dark:border-dark-black-01 bg-white-light rounded-xl border border-light-black-01">
      <Typography variant="h5">
        {title}
        <InfoToolTip title="The Ranking Of Top 10 Marketplaces By The Number Of Traders, Buyers And Sellers Over The Selected Time Range." />
      </Typography>
      <div className="flex gap-5 pt-5 md:gap-[100px] items-center flex-col md:flex-row ">
        <div className="flex items-center">
          <Doughnut
            style={{
              height: "100%",
              width: "100%",
            }}
            options={{
              plugins: {
                legend: {
                  display: false,
                },
              },
            }}
            data={chartData}
          />
        </div>
        <div className="flex flex-col gap-[4px]">
          {chartData.labels.map((item: any, i: number) => (
            <div
              className={cn(
                " rounded-[6px] py-[4px] flex items-center gap-[3rem] justify-between h-[30px]"
              )}
              key={i}
            >
              <div className="flex gap-[4px] items-center">
                <div
                  style={{
                    backgroundColor: chartA.datasets[0].backgroundColor[i],
                  }}
                  className={cn("min-h-[10px] min-w-[10px] rounded-full  ")}
                ></div>
                <span className="text-grey text-[14px]">{item.name}</span>
              </div>
              <span>
                {(+item?.value).toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-2 pt-4 sm:p-5">
      <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-1 gap-5">
        <div className="grid grid-cols-1 xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-1 gap-5 lg:grid-cols-2">
          {renderDoughnutChart(chartA, "Washtrader Asset per Marketplace (7D)")}
          {renderDoughnutChart(
            chartB,
            "Washtrader Suspected Sale per Marketplace (7D)"
          )}
          {renderDoughnutChart(
            chartC,
            "Washtrader Volume per Marketplace (7D)"
          )}
          {renderDoughnutChart(
            chartD,
            "Washtrader Trader Wallet per Marketplace (7D)"
          )}
        </div>
      </div>
    </div>
  );
};

export default Washtraders;
