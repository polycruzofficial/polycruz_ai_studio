import { Box, Typography } from "@mui/material";
import AppCard from "components/AppCard";
import React, { useEffect, useMemo, useState } from "react";
import { Chart } from "react-chartjs-2";
import { format } from "date-fns";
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
import api from "pages/api/api";
import InfoToolTip from "components/InfoToolTip";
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

type Props = {
  maxTicksLimit: number;
};

const BlueChip = ({ maxTicksLimit }: Props) => {
  const [kind, setKind] = useState("ETH");
  const [range, setRange] = useState("all");
  const [data, setData] = useState<any>(undefined);
  const filter = [
    { tabName: "All Time" },
    { tabName: "24h" },
    { tabName: "7d" },
    { tabName: "30d" },
    { tabName: "3M" },
    { tabName: "1y" },
  ];
  const cryptoTabsData = [{ tabName: "ETH" }, { tabName: "USD" }];

  useEffect(() => {
    api
      .get(`/analytics/chart/blue-chip-index?kind=${kind}&range=${range}`)
      .then((response) => {
        setData(response.data);
      });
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
            if (label < 100000) {
              return `${label / 1000}k`;
            }
            return `${label / 100000}M`;
          },
        },
        position: "left" as const,
      },
      x: {
        display: false,
      },
    },
  };

  const graphData = useMemo(
    () => ({
      labels: data?.x.map((i: number) => format(new Date(i), "MMM dd")) ?? [],
      datasets: [
        {
          type: "line" as const,
          label: "Blue Chip Index",
          borderColor: "#7367f0",
          borderWidth: 2,
          pointRadius: 0,
          fill: false,
          data: data?.y ?? [],
        },
      ],
    }),
    [data]
  );

  return (
    <AppCard
      header={
        <>
          <Typography variant="h5">
            Blue Chip Index
            <InfoToolTip title="Blue Chip Index Is Calculated By Weighting The Market Cap (ETH/USD) Of Blue Chip Collections To Reflect Their Performance. Blue Chip Collections Are Reliable And Notable Collections With Good Performance Both Fundamentally And Quantitatively Selected By NFTGo." />
          </Typography>
          <Box className="flex gap-2 flex-wrap">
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
                setRange(
                  option?.tabName === "All Time" ? "all" : option?.tabName
                );
              }}
              placeholder={filter[0]?.tabName}
            />
          </Box>
        </>
      }
    >
      <Chart
        type="line"
        data={graphData}
        options={options}
        style={{ width: "100%", maxHeight: 350 }}
      />
    </AppCard>
  );
};

export default BlueChip;
