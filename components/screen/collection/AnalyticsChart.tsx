import { Box } from "@mui/material";
import api from "pages/api/api";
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
import { Chart } from "react-chartjs-2";
import { format } from "date-fns";
// import MiniRadioGroup from "components/ui/MiniRadioGroup";
import { getApiUrl } from "lib/date";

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
  id?: string;
};

const getGraphLabel = (label: any) => {
  if (label < 1000) {
    return label;
  } else if (label < 100000) {
    return `${label / 1000}k`;
  }
  return `${label / 100000}M`;
};
const options = {
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    xAxes: {
      ticks: {
        display: true,
        maxRotation: 0,
        minRotation: 0,
        autoSkip: true,
        maxTicksLimit: 7,
      },
    },
    y: {
      type: "linear" as const,
      display: true,
      ticks: {
        callback: getGraphLabel,
      },
      position: "left" as const,
    },
    y1: {
      type: "linear" as const,
      display: true,
      ticks: {
        callback: getGraphLabel,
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

const AnalyticsChart = ({ id }: Props) => {
  const [range, setRange] = useState("7d");
  const [volumeData, setVolumeData] = useState<any>(undefined);
  const [avgData, setAvgData] = useState<any>(undefined);
  const [floorData, setFloorData] = useState<any>(undefined);

  useEffect(() => {
    if (id) {
      setTimeout(() => {
        api
          .get(`/collection/${id}/chart/volume?${getApiUrl(range)}`)
          .then(setVolumeData);
        api
          .get(
            `/chart/collection/avg-price?exclude_outlier=false&exclude_wash_trading=true&time_range=${range}&contract_address=${id}`
          )
          .then(setAvgData);
        api
          .get(`/collection/${id}/chart/floor-price?${getApiUrl(range)}`)
          .then(setFloorData);
      }, 500);
    }
  }, [id, range]);

  const graphData = useMemo(() => {
    let datasets = [];

    if (volumeData?.y) {
      datasets.push({
        type: "bar" as const,
        label: "Volume",
        pointRadius: 3,
        yAxisID: "y",
        backgroundColor: "#79d5ff",
        data: volumeData.y,
      });
    }

    if (volumeData && avgData) {
      const data = volumeData.x.map(
        (v: number) => avgData.y[avgData.x.indexOf(v)] ?? null
      );

      datasets.push({
        type: "line" as const,
        label: "Avg Price",
        borderColor: "#D790F0",
        borderWidth: 1,
        pointRadius: 2,

        yAxisID: "y1",
        data,
      });
    }

    if (volumeData && floorData) {
      const data = volumeData.x.map(
        (v: number) => floorData.y[floorData.x.indexOf(v)] ?? null
      );

      datasets.push({
        type: "line" as const,
        label: "Floor Price",
        borderColor: "#D0BF6C",
        borderWidth: 1,
        pointRadius: 1,
        fill: true,
        yAxisID: "y1",
        data,
      });
    }
    return {
      labels:
        volumeData?.x.map((i: number) => format(new Date(i), "M/dd")) ?? [],
      datasets,
    };
  }, [volumeData, avgData, floorData]);
  return (
    <Box className="bg-light-mode dark:bg-dark-mode m-2 rounded-lg flex-1 p-1  ">
      {/* comment due to build error not find this module */}
      {/* <MiniRadioGroup
        value={range}
        setValue={setRange}
        classN="mt-2 mb-1"
        list={["24h", "7d", "30d", "3M", "1y"]}
      /> */}
      <Chart
        type="bar"
        data={graphData}
        options={options}
        style={{ width: "100%", maxHeight: "28vh" }}
      />
    </Box>
  );
};

export default AnalyticsChart;
