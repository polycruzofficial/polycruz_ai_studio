import { Box, Typography } from "@mui/material";
import AppCard from "components/AppCard";
import React, { useEffect, useMemo, useState } from "react";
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
import { format } from "date-fns";
import { Chart } from "react-chartjs-2";
import api from "pages/api/api";
import PriceTag from "components/ui/PriceTag";
import FormatEth from "components/FormatEth";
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

const toolTips = {
  holder:
    "The total number of unique NFT holders across all collections listed on NFTGo.",
  traders:
    "The total number of unique addresses that bought or sold at least one NFT from any of the collections listed on NFTGo over the selected time range. Suspected wash trades are filtered.",
  buyers:
    "The number of unique addresses bought at least one NFT over the selected time range. Suspected wash trades are filtered.",
  sellers:
    "The number of unique addresses sold at least one NFT over the selected time range. Suspected wash trades are filtered.",
};

const HolderTrader = ({ maxTicksLimit }: Props) => {
  const [range, setRange] = useState("all");
  const [data, setData] = useState<any>(undefined);

  useEffect(() => {
    api
      .get(`/analyse/overview/holder-trader?range=${range}`)
      .then((response) => {
        setData(response.data);
      });
  }, [range]);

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
            if (label < 100000) {
              return `${label / 1000}k`;
            }
            return `${label / 100000}M`;
          },
        },
        position: "left" as const,
      },
      y1: {
        type: "linear" as const,
        display: true,
        ticks: {
          callback: (label: any) => {
            if (label < 100000) {
              return `${label / 1000}k`;
            }
            return `${label / 100000}M`;
          },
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

  const graphData = useMemo(
    () => ({
      labels:
        data?.buyers.values.x.map((i: number) =>
          format(new Date(i), "MMM dd")
        ) ?? [],
      datasets: [
        {
          type: "bar" as const,
          label: "Buyers",
          pointRadius: 3,
          yAxisID: "y",
          backgroundColor: "#79d5ff",
          data: data?.buyers.values.y ?? [],
        },
        {
          type: "bar" as const,
          label: "Sellers",
          pointRadius: 3,
          yAxisID: "y",
          backgroundColor: "#D790F0",
          data: data?.sellers.values.y ?? [],
        },
        {
          type: "line" as const,
          label: "Traders",
          borderColor: "#D0BF6C",
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
          yAxisID: "y",
          data: data?.traders.values.y ?? [],
        },
        {
          type: "line" as const,
          label: "Holders",
          borderColor: "#7367f0",
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
          yAxisID: "y1",
          data: data?.holders.values.y ?? [],
        },
      ],
    }),
    [data]
  );

  const total = useMemo(
    () => ({
      buyers: data?.buyers.meta.value ?? 0,
      buyersDelta: (data?.buyers.meta.delta * 100).toFixed(2),
      sellers: data?.sellers.meta.value ?? 0,
      sellersDelta: (data?.sellers.meta.delta * 100).toFixed(2),
      traders: data?.traders.meta.value ?? 0,
      tradersDelta: (data?.traders.meta.delta * 100).toFixed(2),
      holders: data?.holders.meta.value ?? 0,
      holdersDelta: (data?.holders.meta.delta * 100).toFixed(2),
    }),
    [data]
  );

    const filter = [
      { tabName: "All Time" },
      { tabName: "1y" },
      { tabName: "3M" },
      { tabName: "30d" },
      { tabName: "7d" },
      { tabName: "24h" },
    ];
  return (
    <AppCard
      header={
        <>
          <Typography variant="h5">Holders & Traders</Typography>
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
        </>
      }
    >
      <Box className="flex items-center mt-2 px-9 max-lg:flex-col">
        <Box className="flex justify-center gap-3 px-4">
          <PriceTag
            title="Holders"
            price={
              <FormatEth amount={total.holders} maximumFractionDigits={2} />
            }
            delta={total.holdersDelta}
            color="#7367f0"
            hideIfEmpty
            description={toolTips.holder}
          />
          <PriceTag
            title="Traders"
            price={
              <FormatEth amount={total.traders} maximumFractionDigits={2} />
            }
            delta={total.tradersDelta}
            color="#D0BF6C"
            hideIfEmpty
            description={toolTips.traders}
          />
        </Box>
        <Box className="flex justify-center gap-3 px-4 max-sm:mt-2">
          <PriceTag
            title={`Buyers(${range.toLocaleUpperCase()})`}
            price={
              <FormatEth amount={total.buyers} maximumFractionDigits={2} />
            }
            delta={total.buyersDelta}
            color="#79d5ff"
            hideIfEmpty
            description={toolTips.buyers}
          />
          <PriceTag
            title={`Sellers(${range.toLocaleUpperCase()})`}
            price={
              <FormatEth amount={total.sellers} maximumFractionDigits={2} />
            }
            delta={total.sellersDelta}
            color="#D790F0"
            hideIfEmpty
            description={toolTips.sellers}
          />
        </Box>
      </Box>
      <Chart
        type="bar"
        data={graphData}
        options={options}
        style={{ width: "100%", maxHeight: 350 }}
      />
    </AppCard>
  );
};

export default HolderTrader;
