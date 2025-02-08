import { Box, Typography } from "@mui/material";
import AppCard from "components/AppCard";
import api from "pages/api/api";
import React, { useEffect, useMemo, useState } from "react";
import { format } from "date-fns";
import PriceTag from "components/ui/PriceTag";
import FormatEth from "components/FormatEth";
import { Chart } from "react-chartjs-2";
import {
  BarController,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
} from "chart.js";
import { getApiUrl } from "lib/date";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";

ChartJS.register(
  LinearScale,
  CategoryScale,
  BarElement,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
  LineController,
  BarController
);

type Props = { maxTicksLimit: number };

const MarketCap = ({ maxTicksLimit }: Props) => {
  const [kind, setKind] = useState("ETH");
  const [range, setRange] = useState("24h");
  const [marketCapData, setMarketCapData] = useState<any>(undefined);
  const [volumeData, setVolumeData] = useState<any>(undefined);
  const filter = [
    { tabName: "24h" },
    { tabName: "7d" },
    { tabName: "30d" },
    { tabName: "3M" },
    { tabName: "1y" },

  ];
  const cryptoTabsData = [{ tabName: "ETH" }, { tabName: "USD" }];

  useEffect(() => {
    api
      .get(`/market/chart/marketcap?${getApiUrl(range)}&unit=${kind}`)
      .then(setMarketCapData);
    api
      .get(`/market/chart/volume?${getApiUrl(range)}&unit=${kind}`)
      .then(setVolumeData);
  }, [kind, range]);

  const options = {
    responsive: true,
    scales: {
      xAxes: {
        ticks: {
          display: true,
          maxRotation: 0,
          minRotation: 0,
          autoSkip: true,
          maxTicksLimit,
        },
      },
      y: {
        type: "linear" as const,
        display: true,
        ticks: {
          callback: (label: any) => {
            if (label < 1000) {
              return `${label / 1000}k`;
            }
            return `${label / 100000}M`;
          },
          beginAtZero: false,
        },
        position: "left" as const,
      },
      y1: {
        type: "linear" as const,
        display: true,
        ticks: {
          callback: (label: any) => {
            if (label > 10000) {
              return `${label / 10000}k`;
            }
            return `${label}`;
          },
          beginAtZero: false,
        },
        position: "right" as const,
        grid: {
          drawOnChartArea: false,
        },
      },
      x: {
        display: false,
      },
    },
  };

  const graphData = useMemo(() => {
    let datasets = [];

    if (marketCapData?.y) {
      datasets.push({
        type: "line" as const,
        label: "Market Cap",
        borderColor: "#CD75EE",
        borderWidth: 1,
        pointRadius: 2,
        yAxisID: "y",
        data: marketCapData?.y ?? [],
      });
    }
    if (volumeData?.y && marketCapData?.x) {
      const data = marketCapData.x.map(
        (v: number) => volumeData.y[volumeData.x.indexOf(v)] ?? null
      );
      datasets.push({
        type: "bar" as const,
        label: "Volume",
        pointRadius: 10,
        yAxisID: "y1",
        backgroundColor: "#7367f0",
        data,
      });
    }
    return {
      labels:
        marketCapData?.x.map((i: number) =>
          format(new Date(i * 1000), "MMM dd")
        ) ?? [],
      datasets,
    };
  }, [marketCapData, volumeData]);

  return (
    <AppCard
      header={
        <>
          <Typography variant="h5">Market Cap & Volume</Typography>
          <Box className="flex gap-2  flex-wrap  items-center">
            <GraphFilter
              categories={cryptoTabsData}
              shouldApplyBorder
              selectedTabRoundedStyle={false}
              onTabChange={(option: any) => {
                setKind(option.tabName);
              }}
              placeholder={cryptoTabsData[0]?.tabName}
            />
            <GraphFilter
              categories={filter}
              isLeftBorder
              selectedTabRoundedStyle={false}
              onTabChange={(option: any) => {
                setRange(option?.tabName);
              }}
              placeholder={filter[0]?.tabName}
            />
          </Box>
        </>
      }
    >
      <Chart
        type="bar"
        data={graphData}
        options={options}
        style={{ width: "100%", maxHeight: 350 }}
      />
    </AppCard>
  );
};

export default MarketCap;
