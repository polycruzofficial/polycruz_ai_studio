import { Box } from "@mui/material";
import api from "pages/api/api";
import React, { useEffect, useMemo, useState } from "react";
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

type Props = {
  id?: string;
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
        barPercentage: 1.3,
        ticks: {
          max: 3,
        },
        maxTicksLimit: 7,
      },
    },
    x: {
      display: false,
    },
  },
};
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
const DepthChat = ({ id }: Props) => {
  const [data, setData] = useState<any>(undefined);
  useEffect(() => {
    if (id) {
      setTimeout(() => {
        api
          .get(`/chart/collection/floor-depth?contract_address=${id}`)
          .then(setData);
      }, 500);
    }
  }, [id]);

  const graphData = useMemo(() => {
    if (!data) return { labels: [], datasets: [] };
    return {
      labels: data.x,
      datasets: [
        {
          type: "bar" as const,
          label: "Depth",
          pointRadius: 3,
          yAxisID: "y",
          backgroundColor: "#79d5ff",
          data: data.y,
        },
      ],
    };
  }, [data]);
  return (
    <Box className="bg-light-mode dark:bg-dark-mode m-2 rounded-lg flex-1 p-1  ">
      <Chart
        type="bar"
        data={graphData}
        options={options}
        style={{ width: "100%" }}
      />
    </Box>
  );
};

export default DepthChat;
