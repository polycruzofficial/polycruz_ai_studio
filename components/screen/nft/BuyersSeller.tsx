import { Box } from "@mui/material";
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
import api from "pages/api/api";
import { useEffect, useMemo, useState } from "react";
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
  BarController
);

type Props = { maxTicksLimit: number };

const BuyersSellersChart = ({ maxTicksLimit }: Props) => {
  const [data, setData] = useState<any>(undefined);

  useEffect(() => {
    api.get(`/analyse/overview/holder-trader?range=30d`).then((response) => {
      setData(response.data);
    });
  }, []);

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
          backgroundColor: "#7367f0",
          data: data?.sellers.values.y ?? [],
        },
      ],
    }),
    [data]
  );

  return (
    <Box className="dark:bg-light-blue bg-white rounded flex-1 flex justify-center max-h-[250px] sm:max-h-[300px]">
      <Chart
        type="bar"
        data={graphData}
        options={options}
        style={{ width: "100%" }}
      />
    </Box>
  );
};

export default BuyersSellersChart;
