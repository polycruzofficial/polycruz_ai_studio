import { Box, Typography } from "@mui/material";
import {
  ArcElement,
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
import AppCard from "components/AppCard";
import InfoToolTip from "components/InfoToolTip";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import AppDropDown from "components/ui/AppDropDown";
import api from "pages/api/api";
import { useEffect, useMemo, useState } from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart } from "react-chartjs-2";

ChartJS.register(
  LinearScale,
  CategoryScale,
  BarElement,
  PointElement,
  LineElement,
  Legend,
  Tooltip,
  LineController,
  BarController,
  ArcElement
);

type Props = {};

const pageList = [
  { value: "24h", label: "24H" },
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
  { value: "3M", label: "3M" },
  { value: "1y", label: "1Y" },
  { value: "all", label: "All" },
];

export const pieOptions = {
  indexAxis: "y" as const,
  elements: {
    bar: {
      borderWidth: 2,
    },
  },

  responsive: true,
  plugins: {
    tooltips: {
      callbacks: {
        title: function (tooltipItem: any, data: any) {
          return `${tooltipItem}%`;
        },
        label: function (tooltipItem: any, data: any) {
          return `${tooltipItem}%`;
        },
        afterLabel: function (tooltipItem: any, data: any) {
          var percent = tooltipItem;

          return "(" + percent + "%)";
        },
      },
    },
    legend: {
      position: "right" as const,
    },
    title: {
      display: true,
      text: "COLLECTION DISTRIBUTION",
    },
  },
};

const graphOptions = {
  indexAxis: "y" as const,
  elements: {
    bar: {
      borderWidth: 2,
    },
  },
  scales: {
    x: {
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
  },
  responsive: true,
};

const Collections = (props: Props) => {
  const [pieKind, setPieKind] = useState("Market_Cap");
  const [graphKind, setGraphKind] = useState("Market_Cap");
  const [pieRange, setPieRange] = useState("all");
  const [graphRange, setGraphRange] = useState("all");
  const [data, setData] = useState<any>(undefined);

  useEffect(() => {
    api.get("/data/chart/pie/collections?version=v2").then((response) => {
      setData(response.data);
    });
  }, []);

  const pieTitles = useMemo(() => {
    if (!data?.marketCapEth) return [];
    if (pieKind === "Market_Cap") {
      return (
        data?.marketCap
          .filter((i: any) => i.collection)
          .map((i: any) => i?.collection?.name ?? "Other") ?? []
      );
    } else if (pieKind === "Volume") {
      return (
        data?.[`volumeEth${pieRange === "all" ? "" : pieRange}`]
          .filter((i: any) => i.collection)
          .map((i: any) => i?.collection?.name) ?? []
      );
    }
  }, [data, pieKind, pieRange]);

  let graphTitles = useMemo(() => {
    if (!data?.marketCapEth) return [];
    if (graphKind === "Market_Cap") {
      return data?.marketCap.filter((i: any) => i.collection) ?? [];
    } else if (graphKind === "Volume") {
      return (
        data?.[`volumeEth${graphRange === "all" ? "" : graphRange}`].filter(
          (i: any) => i.collection
        ) ?? []
      );
    }
  }, [data, graphKind, graphRange]);

  const graphItems = useMemo(() => {
    if (!data?.marketCapEth) return [];
    if (graphKind === "Market_Cap") {
      return (
        data?.marketCapEth
          .filter((i: any) => i.collection)
          .map((i: any) => i?.value) ?? []
      );
    } else if (graphKind === "Volume") {
      return (
        data?.[`volumeEth${graphRange === "all" ? "" : graphRange}`]
          .filter((i: any) => i.collection)
          .map((i: any) => i?.value) ?? []
      );
    }
    return [];
  }, [data, pieKind, graphKind, graphRange]);

  const pieItems = useMemo(() => {
    if (!data?.marketCapEth) return [];
    if (pieKind === "Market_Cap") {
      return (
        data?.marketCapEth.map((i: any) => +(i?.ratio * 100).toFixed(2)) ?? []
      );
    } else if (pieKind === "Volume") {
      return (
        data?.[`volumeEth${pieRange === "all" ? "" : pieRange}`].map(
          (i: any) => +(i?.ratio * 100).toFixed(2)
        ) ?? []
      );
    }
    return [];
  }, [data, pieKind, pieRange]);

  const pieData = useMemo(
    () => ({
      labels: [...pieTitles, "Others"],
      datasets: [
        {
          label: "# of Votes",
          data: pieItems,
          backgroundColor: [
            "#8993FE",
            "#5A66F9",
            "#33A9AD",
            "rgba(255, 206, 86, 1)",
            "rgba(75, 192, 192, 1)",
            "rgba(153, 102, 255, 1)",
            "rgba(255, 159, 64, 1)",
            "rgba(255, 99, 132, 1)",
            "rgba(54, 162, 235, 1)",
            "#5A66F9",
            "#7367f0",
          ],

          borderWidth: 0,
        },
      ],
    }),
    [pieTitles, pieItems]
  );

  const graphData = useMemo(
    () => ({
      labels: graphTitles.map((i: any) => i?.collection?.name ?? "Other") ?? [],
      datasets: [
        {
          label: "Collections",
          data: graphItems,
          backgroundColor: "#7367f0",
        },
      ],
    }),
    [graphTitles, graphItems]
  );

  const filter = [{ tabName: "Market_Cap" }, { tabName: "Volume" }];

  return (
    <Box className="flex gap-3 max-lg:flex-col max-lg:gap-0 w-full">
      <AppCard
        header={
          <>
            <Typography variant="h5">
              Collection Distribution
              <InfoToolTip title="The percentages of top collections by the Market_Capitalization or volume over the selected time range. Suspected wash trades have been filtered out." />
            </Typography>
            <Box className="flex gap-2">
              <GraphFilter
                categories={filter}
                shouldApplyBorder
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setPieKind(
                    option?.tabName
                  );
                }}
                placeholder={filter[0]?.tabName}
              />
              {pieKind === "Volume" && (
                <AppDropDown
                  options={pageList}
                  setValue={(e) => setPieRange(e as string)}
                  value={pieRange}
                />
              )}
            </Box>
          </>
        }
      >
        <Doughnut
          data={pieData}
          options={pieOptions}
          style={{ maxWidth: "100%", maxHeight: 350, marginTop: 15 }}
        />
      </AppCard>
      <AppCard
        header={
          <>
            <Typography variant="h5">
              Collection Distribution
              <InfoToolTip title="The ranking of the collections by the Market_Capitalization or volume over the selected time range. Suspected wash trades have been filtered out." />
            </Typography>
            <Box className="flex gap-2">
              <GraphFilter
                categories={filter}
                isLeftBorder
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setGraphKind(option?.tabName);
                }}
                placeholder={filter[0]?.tabName}
              />
              {graphKind === "Volume" && (
                <AppDropDown
                  options={pageList}
                  setValue={(e) => setGraphRange(e as string)}
                  value={graphRange}
                />
              )}
            </Box>
          </>
        }
      >
        <Chart
          type="bar"
          data={graphData}
          options={graphOptions}
          style={{ maxWidth: "100%", maxHeight: 350, marginTop: 15 }}
        />
      </AppCard>
    </Box>
  );
};

export default Collections;
