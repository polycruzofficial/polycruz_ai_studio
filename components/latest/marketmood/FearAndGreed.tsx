import { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Label, YAxis } from "recharts";
// import { BarChart } from "@tremor/react";
import axios from "axios";
import { useBlockChain } from "context/BlockChainContext";
import Info from "components/latest/info/Info";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import { optimizeImage } from "hooks/optmizeImage";
import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  ResponsiveContainer,
  LabelList,
  Text,
} from "recharts";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        style={{
          backgroundColor: "black",
          color: "white",
          padding: "8px",
          borderRadius: "8px",
          fontSize: "14px",
        }}
      >
        <p>{label}</p>
        <p style={{ color: "#7A40EB" }}>Volume: {payload[0].value}</p>
      </div>
    );
  }

  return null;
};

const FearAndGreed = () => {
  const { chainId, chainCurrency } = useBlockChain();
  const [barometerData, setBarometerData] = useState<any>([]);
  const [TrendingData, setTrendingData] = useState<any>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const barometerResponse = await axios.get(
          `/api/nft-go/eth/v1/market/metrics`
        );

        setBarometerData(barometerResponse?.data);
      } catch (error) {
        console.log("Error :", error);
      }
    };

    fetchData();
  }, [chainId, chainCurrency]);

  useEffect(() => {
    let baseURL;
    if (chainId == 1) {
      baseURL = "https://api.reservoir.tools";
    } else if (chainId == 137) {
      baseURL = "https://api-polygon.reservoir.tools";
    } else if (chainId == 56) {
      baseURL = "https://api-bsc.reservoir.tools";
    } else {
      baseURL = "https://api-avalanche.reservoir.tools";
    }
    axios
      .get(`${baseURL}/collections/v7?sortBy=1DayVolume&limit=10`, {
        headers: { "X-API-KEY": BITCRUNCH_API_KEY },
      })
      .then((res: any) => {
        setTrendingData(res.data.collections);
      });
  }, [chainId]);

  const getColor = (value: any) => {
    if (value <= 25) return "#A49BFF";
    if (value <= 50) return "#A565FF";
    if (value <= 75) return "#7A40EB";
    else return "#4E18C3";
  };

  const value = 26; // This is your current index value
  const needleValue = value * 1.8;
  const pieChartData = [
    { name: "Group A", value: 100, color: "#4E18C3" },
    { name: "Group B", value: 100, color: "#7A40EB" },
    { name: "Group C", value: 100, color: "#A565FF" },
    { name: "Group D", value: 100, color: "#A49BFF" },
  ];

  const pieChartDataB = [
    {
      name: "Group A",
      value: 100 - (barometerData?.market_sentiment?.score || 0),
      color: "#a9a9a9",
    },
    {
      name: "Group B",
      value: barometerData?.market_sentiment?.score || 0,
      color: getColor(Math.ceil(barometerData?.market_sentiment?.score || 0)),
    },
  ];

  const barData = TrendingData.map((item: any) => {
    const imageUrl = item?.image ? optimizeImage(item.image, 140) : "";
    const volume = Number(item?.volume?.["1day"]?.toFixed()) ?? "0.00";
    const volumeChange = item?.volumeChange?.["1day"]?.toFixed(2) ?? 0;

    return {
      name: item?.name?.slice(0, 5) ?? "-",
      imageUrl: imageUrl,
      volume: volume,
      change: `${volumeChange}%`,
    };
  });

  return (
    <div className="flex gap-5">
      <div className="w-[50%] bg-white dark:bg-dark-secondary-dark rounded-md p-5 ">
        <div className="flex items-center gap-1.5">
          <span className="text-lg font-medium text-black dark:text-grey">
            Fear & Greed
          </span>
          <Info height={5} weight={5} isTooltip={true} />
        </div>
        <div className="flex flex-col items-center">
          <PieChart
            width={300}
            height={275}
            className="flex items-center justify-center"
          >
            {/* Outer Pie Chart */}
            <Pie
              data={pieChartData}
              innerRadius={110}
              outerRadius={140}
              paddingAngle={10}
              cornerRadius={3}
              startAngle={-40}
              endAngle={220}
              cx={150}
              cy={150}
              dataKey="value"
            >
              {pieChartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
              {/* Labels at specific angles */}
              <Label
                position="outside"
                value="Fear"
                style={{
                  fill: "#fff",
                  fontSize: "18px",
                  transform: "translate(-29%, 85%)",
                }}
              />
              <Label
                position="outside"
                value="Greed"
                style={{
                  fill: "#fff",
                  fontSize: "18px",
                  transform: "translate(12%, 85%)",
                }}
              />
              <Label
                position="outside"
                value="25"
                offset={15}
                angle={-60}
                style={{
                  fill: "#fff",
                  fontSize: "12px",
                  transform: "translate(-38%, 19%) rotate(20deg)",
                }}
              />
              <Label
                position="outside"
                value="50"
                offset={15}
                angle={0} // Adjust this angle for "50" position
                style={{
                  fill: "#fff",
                  fontSize: "12px",
                  transform: "translate(51.5%, 70%) rotate(-90deg)",
                }}
              />
              <Label
                position="outside"
                value="75"
                offset={15}
                angle={60} // Adjust this angle for "75" position
                style={{
                  fill: "#fff",
                  fontSize: "12px",
                  transform: "translate(39%, 59.5%) rotate(-20deg)",
                }}
              />
            </Pie>

            <Pie
              data={pieChartDataB}
              innerRadius={60}
              outerRadius={90}
              startAngle={-40}
              endAngle={220}
              cx={150}
              cy={150}
              dataKey="value"
            >
              {pieChartDataB.map((entry, index) => (
                <>
                  <Cell key={`cell-${index}`} fill={entry.color} />

                  <Label
                    key={`label-${index}`}
                    position="center"
                    value={
                      barometerData?.market_sentiment?.score?.toFixed() || 0
                    }
                    offset={-20} // Adjust the offset as needed
                    style={{
                      fill: "#fff",
                      fontSize: "1.8rem",
                      // fontWeight: "bold",
                    }}
                  />
                  <Label
                    position="center"
                    value={barometerData?.market_sentiment?.text}
                    offset={-20}
                    style={{
                      fill: getColor(
                        Math.ceil(barometerData?.market_sentiment?.score || 0)
                      ),
                      fontSize: "18px",
                      transform: "translate(0%, 8%)",
                    }}
                  />
                </>
              ))}
            </Pie>
          </PieChart>
        </div>
      </div>
      <div className="w-[50%] bg-white dark:bg-dark-secondary-dark rounded-md p-5 ">
        <div className="flex items-center gap-1.5 mb-2">
          <span className="text-lg font-medium text-black dark:text-grey">
            Top 10 Collections (24H Volume)
          </span>
          <Info height={5} weight={5} isTooltip={true} />
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={barData}
            margin={{ right: 30, left: 30, bottom: 5 }}
            // layout="vertical"
          >
            <XAxis dataKey="name" scale="point" />

            {/* <Tooltip /> */}
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey="volume"
              fill="#7A40EB" // Apply gradient fill
              background={{ fill: "grey", radius: 30 }} // Rounded background
              radius={30}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default FearAndGreed;
