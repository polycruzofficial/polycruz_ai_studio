import Image from "next/image";
import React from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import { Chart } from "react-chartjs-2";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import infoIcon from "public/icons/card/info.svg";
import questionIcon from "public/icons/card/question.svg";
import upIcon from "public/icons/growth/up.svg";
import downIcon from "public/icons/growth/down.svg";
import { cn } from "lib/utils";
import Layout from "components/ui/Layout";
import Barometer from "components/screen/nft/Barometer";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title
);

interface Day7Data {
  name: string;
  value: string;
  gainValue: string;
}

interface graphData {
  name: string;
  color: string;
  value: string;
  change: string;
}

interface labelsType {
  name: string;
  image: string;
}

function MarketMood() {
  const data7Day = [
    {
      name: "Holders",
      value: "4,794,450",
      gainValue: "-0.025024358",
    },
    {
      name: "Traders Ratio",
      value: "0.0025",
      gainValue: "-0.7075426",
    },
    {
      name: "Whales",
      value: "482",
      gainValue: "-0.008230452",
    },
    {
      name: "Market Cap",
      value: "$ 13448188000",
      gainValue: "0.0013140348",
    },
    {
      name: "Traders Buyers",
      value: "9613",
      gainValue: "-0.015061475",
    },
    {
      name: "Sharks",
      value: "11361",
      gainValue: "-0.11882417",
    },
    {
      name: "Market State",
      value: "50.00",
      gainValue: "",
    },
    {
      name: "Traders Sellers",
      value: "10037",
      gainValue: "-0.13734423",
    },
    {
      name: "Sales (24H)",
      value: "31298",
      gainValue: "-0.086163096",
    },
    {
      name: "Transactions",
      value: "570364",
      gainValue: "-0.021507941",
    },
    {
      name: "Washtrade Level",
      value: "87.38",
      gainValue: "",
    },
    {
      name: "Trade Activity",
      value: "24",
      gainValue: "",
    },
    {
      name: "Transfers",
      value: "5230738",
      gainValue: "1.6858484",
    },
    {
      name: "Washtrade Assets",
      value: "7806",
      gainValue: "-0.09527121",
    },
    {
      name: "Washtrade Volume",
      value: "$ 877945.06",
      gainValue: "-0.42805672",
    },
    {
      name: "Traders",
      value: "17825",
      gainValue: "-0.07852564",
    },
    {
      name: "Volume",
      value: "$ 12528734",
      gainValue: "-0.31774646",
    },
    {
      name: "Washtrade Wallets",
      value: "4477",
      gainValue: "-0.17625554",
    },
    {
      name: "Washtrade Suspect Sales",
      value: "11361",
      gainValue: "-0.11882417",
    },
    {
      name: "Washtrade Suspect Sales Ratio",
      value: "0.00041829038",
      gainValue: "0.00041821675",
    },
    {
      name: "Whales Transactions",
      value: "0.00041829038",
      gainValue: "0.00041821675",
    },
    {
      name: "NFT market fear and greed index",
      value: "43.835407",
      gainValue: "-0.42805672",
    },
  ];

  const colors = {
    eth: "#2C44B3",
    polygon: "#AEBBF9",
    bnb: "#A49BFF",
    cronos: "#C1C9EE",
    optimism: "#FFC155",
  };

  const washTradeData = {
    labels: ["Ethereum", "Polygon", "BNB Chain", "Cronos", "Optimism"],
    datasets: [
      {
        label: "Volume by Chain",
        data: [25.35, 24.65, 20.0, 15.0, 15.0],
        backgroundColor: [
          colors.eth,
          colors.polygon,
          colors.bnb,
          colors.cronos,
          colors.optimism,
        ],

        borderWidth: 0,
      },
    ],
    text: "Volume by Chain",
  };

  const buyerByChain = {
    labels: ["Ethereum", "Polygon", "BNB Chain", "Cronos", "Optimism"],
    datasets: [
      {
        label: "Buyers by Chain",
        data: [50.25, 20.75, 15.0, 10.0, 4.0],
        backgroundColor: [
          colors.eth,
          colors.polygon,
          colors.bnb,
          colors.cronos,
          colors.optimism,
        ],
        borderWidth: 0,
        hoverOffset: 4,
      },
    ],
  };

  const barOptions = {
    responsive: true,

    plugins: {
      legend: {
        display: false,
        position: "top" as const,
      },
      layout: {
        padding: {
          bottom: 50, // Adjust as needed
        },
      },
    },
  };

  const holderTraders: graphData[] = [
    {
      name: "Holders",
      color: "bg-primaryLight",
      value: "4,793,672",
      change: "0.36",
    },
    {
      name: "Traders(7D)",
      color: "bg-primaryColor",
      value: "29,323",
      change: "-14.41",
    },
    {
      name: "Buyers(7D)",
      color: "bg-yellow-400",
      value: "16,644",
      change: "14.92",
    },
    {
      name: "Sellers(7D)",
      color: "bg-red-500",
      value: "16,909",
      change: "-11.12",
    },
  ];

  const labels: labelsType[] = [
    {
      name: "CryptoPunks",
      image: "/nav/1.svg",
    },
    {
      name: "Bored Ape Yacht Club",
      image: "/nav/2.svg",
    },
    {
      name: "Art Blocks",
      image: "/nav/3.svg",
    },
    {
      name: "Pudgy Penguins",
      image: "/nav/4.svg",
    },
    {
      name: "Mutant Ape Yacht Club",
      image: "/nav/5.svg",
    },
    {
      name: "Cool Cats",
      image: "/nav/6.svg",
    },
    {
      name: "World of NFT",
      image: "/nav/7.svg",
    },
    {
      name: "Mutant Ape Yacht Club",
      image: "/nav/5.svg",
    },
    {
      name: "Cool Cats",
      image: "/nav/6.svg",
    },
    {
      name: "World of NFT",
      image: "/nav/7.svg",
    },
  ];

  const multilabels = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
  ];

  const multiData = {
    labels: multilabels,
    datasets: [
      {
        type: "line" as const,
        label: "Dataset 1",
        borderColor: "#4836FF",
        // fill: false,
        backgroundColor: "#4836FF",
        data: multilabels.map(() => Math.floor(Math.random() * 100)),
      },
      {
        type: "line" as const,
        label: "Dataset 1",
        borderColor: "#FFC155",
        // fill: false,
        data: multilabels.map(() => Math.floor(Math.random() * 100)),
      },
      {
        type: "bar" as const,
        label: "Dataset 2",
        backgroundColor: colors.eth,
        data: multilabels.map(() => Math.floor(Math.random() * 100)),
        borderColor: "white",
        borderThickness: 15,
        borderRoundness: 10,
      },
      {
        type: "bar" as const,
        label: "Dataset 3",
        backgroundColor: colors.polygon,
        data: multilabels.map(() => Math.floor(Math.random() * 100)),
        borderThickness: 15,
        borderRoundness: 10,
      },
      {
        type: "bar" as const,
        label: "Dataset 2",
        backgroundColor: colors.bnb,
        data: multilabels.map(() => Math.floor(Math.random() * 100)),
        borderColor: "white",
        borderThickness: 15,
        borderRoundness: 10,
      },
      {
        type: "bar" as const,
        label: "Dataset 3",
        backgroundColor: colors.cronos,
        data: multilabels.map(() => Math.floor(Math.random() * 100)),
        borderThickness: 15,
        borderRoundness: 10,
        //
      },
    ],
  };

  const topCollectionBarData = {
    labels: labels.map((item) => item.name),
    datasets: [
      {
        label: "Top Collections",
        data: Array.from({ length: 10 }, () => Math.floor(Math.random() * 100)),
        backgroundColor: "#4836FF",
      },
    ],
  };
  function shuffle(array: Day7Data[]) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }
  return (
    <Layout>
      <div className="w-full flex flex-col gap-[20px] p-[24px] pb-[48px]">
        <div className="flex flex-col gap-1">
          <span className="text-white text-[26px] font-semibold">
            Market Mood
          </span>
          <p className="text-[14px] text-grey">
            Real time global NFT market data. We have included{" "}
            <span className="text-primaryLight">6,114</span>
            collections and{" "}
            <span className="text-primaryLight">46,401,282</span> NFTs in total.
          </p>
        </div>

        {/* BaroMeter */}

        <div className="flex w-full flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[20px] font-medium text-white">
              Barometer
            </span>
            <Image src={infoIcon} height={20} width={20} alt="logo" />
          </div>
          {/* <Barometer /> */}
          <div className="flex gap-4 w-full">
            <div className="w-[20%] rounded-[8px] flex flex-col gap-4 p-4 text-grey min-h-[150px] bg-secondary-dark">
              sdf
            </div>
            <div className="w-[40%] rounded-[8px] flex flex-col gap-4 p-4 text-grey min-h-[150px] bg-secondary-dark">
              sad
            </div>
            <div className="w-[40%] rounded-[8px] flex flex-col gap-4 p-4 text-grey min-h-[150px] bg-secondary-dark">
              asd
            </div>
          </div>
        </div>

        {/* Analytics */}
        <Tabs defaultValue="all-time" className="w-full">
          <TabsList className="flex justify-end bg-transparent gap-[6px]">
            <TabsTrigger className="text-[14px] text-grey" value="all-time">
              All Time
            </TabsTrigger>
            <TabsTrigger className="text-[14px] text-grey" value="90d">
              90d
            </TabsTrigger>
            <TabsTrigger className="text-[14px] text-grey" value="30d">
              30d
            </TabsTrigger>{" "}
            <TabsTrigger className="text-[14px] text-grey" value="7d">
              7d
            </TabsTrigger>{" "}
            <TabsTrigger className="text-[14px] text-grey" value="20hr">
              24hr
            </TabsTrigger>{" "}
            <TabsTrigger className="text-[14px] text-grey" value="30m">
              30m
            </TabsTrigger>
            <TabsTrigger className="text-[14px] text-grey" value="15m">
              15m
            </TabsTrigger>
          </TabsList>
          {["all-time", "90d", "30d", "7d", "20hr", "30m", "15m"].map(
            (item, i) => (
              <>
                <TabsContent
                  className="w-full pt-[20px] flex gap-[20px] flex-wrap"
                  value={item}
                >
                  {shuffle(data7Day).map((item, i) => (
                    <>
                      <div
                        className={cn(
                          "bg-secondary-dark rounded-[12px] min-w-[15%] w-fit flex-grow py-[10px] px-[20px] text-white flex flex-col gap-4"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-4 font-semibold">
                            {item.name}
                          </span>
                          <Image
                            src={questionIcon}
                            height={30}
                            width={30}
                            alt="logo"
                          />
                        </div>
                        <span className="font-semibold text-[22px]">
                          {item.value}
                        </span>
                        {item.gainValue.length > 1 ? (
                          <div className="flex items-center gap-[6px]">
                            <span
                              className={cn(
                                "text-[14px]",
                                parseFloat(item.gainValue) > 0
                                  ? "text-customGreen"
                                  : "text-customRed"
                              )}
                            >
                              {item.gainValue}
                            </span>
                            <Image
                              src={
                                parseFloat(item.gainValue) > 0
                                  ? upIcon
                                  : downIcon
                              }
                              height={30}
                              width={30}
                              alt="logo"
                            />
                          </div>
                        ) : (
                          ""
                        )}
                      </div>
                    </>
                  ))}
                </TabsContent>
              </>
            )
          )}
        </Tabs>
        <CustomCard>
          <Tabs defaultValue="all-time" className="w-full">
            <div className="flex justify-between items-center">
              <div className="flex gap-1 items-center">
                <span className="font-medium text-white text-[20px]">
                  Blue Chip Index
                </span>
                <Image src={infoIcon} height={16} width={16} alt="logo" />
              </div>

              <div>
                <TabsList className="flex justify-end bg-transparent gap-[6px]">
                  <TabsTrigger
                    className="text-[14px] text-grey"
                    value="all-time"
                  >
                    All Time
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="90d">
                    90d
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="30d">
                    30d
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="7d">
                    7d
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="20hr">
                    24hr
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="30m">
                    30m
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="15m">
                    15m
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>

            {["all-time", "90d", "30d", "7d", "20hr", "30m", "15m"].map(
              (item, i) => (
                <>
                  <TabsContent
                    className="w-full pt-[20px] flex gap-[20px] flex-wrap"
                    value={item}
                  >
                    <div
                      className={cn(
                        "bg-secondary-dark rounded-[12px] max-h-[200px] w-[90vw] flex-grow py-[10px] px-[20px] text-white flex flex-col gap-4"
                      )}
                    >
                      <Line
                        options={{
                          plugins: {
                            legend: {
                              display: false,
                            },
                          },
                        }}
                        height={300}
                        width={1800}
                        data={topCollectionBarData}
                      />
                    </div>
                  </TabsContent>
                </>
              )
            )}
          </Tabs>
        </CustomCard>

        <CustomCard>
          <Tabs
            defaultValue="all-time"
            className="w-full flex flex-col gap-[12px]"
          >
            <div className="flex justify-between items-center">
              <div className="flex gap-1 items-center">
                <span className="font-medium text-white text-[20px]">
                  Market Cap & Volume
                </span>
              </div>

              <div>
                <TabsList className="flex justify-end bg-transparent gap-[6px]">
                  <TabsTrigger
                    className="text-[14px] text-grey"
                    value="all-time"
                  >
                    All Time
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="90d">
                    90d
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="30d">
                    30d
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="7d">
                    7d
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="20hr">
                    24hr
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="30m">
                    30m
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="15m">
                    15m
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="border-r-[1px] border-black01 pr-[12px] flex flex-col gap-[2px]">
                <div className="flex items-center gap-[6px]">
                  <div className="h-[10px] w-[10px] rounded-full bg-primaryLight"></div>
                  <span className="text-grey text-[14px]">Market Cap</span>
                </div>
                <div className="flex items-end gap-1">
                  <div className="flex items-center gap-[6px]">
                    <span className=" text-[14px] font-medium text-white">
                      2.67M
                    </span>
                    <Image
                      src={"/header/eth.svg"}
                      height={10}
                      width={6}
                      alt="logo"
                    />
                  </div>
                  <span className="text-customRed text-[10px]">-46.15%</span>
                </div>
              </div>
              <div className="flex flex-col gap-[2px]">
                <div className="flex items-center gap-[6px]">
                  <div className="h-[10px] w-[10px] rounded-full bg-primaryColor"></div>
                  <span className="text-grey text-[14px]">Volume(7D)</span>
                </div>
                <div className="flex items-end gap-1">
                  <div className="flex items-center gap-[6px]">
                    <span className=" text-[14px] text-white font-medium">
                      22.22K
                    </span>
                    <Image
                      src={"/header/eth.svg"}
                      height={10}
                      width={6}
                      alt="logo"
                    />
                  </div>
                  <span className="text-customRed text-[10px]">-46.15%</span>
                </div>
              </div>
            </div>

            {["all-time", "90d", "30d", "7d", "20hr", "30m", "15m"].map(
              (item, i) => (
                <>
                  <TabsContent
                    className="w-full h-[250px] pt-[20px] flex gap-[20px] flex-wrap"
                    value={item}
                  >
                    <div
                      className={cn(
                        "bg-secondary-dark rounded-[12px] h-[250px] w-[90vw]   flex-grow py-[10px] px-[20px] text-white flex flex-col gap-4"
                      )}
                    >
                      <Chart
                        style={{ width: "1000px" }}
                        options={{
                          // responsive: true,
                          plugins: {
                            legend: {
                              display: false,
                            },
                          },
                        }}
                        width={1800}
                        height={250}
                        type="bar"
                        data={multiData}
                      />
                    </div>
                  </TabsContent>
                </>
              )
            )}
          </Tabs>
        </CustomCard>

        <CustomCard>
          <Tabs
            defaultValue="all-time"
            className="w-full flex flex-col gap-[12px]"
          >
            <div className="flex justify-between items-center">
              <div className="flex gap-1 items-center">
                <span className="font-medium text-white text-[20px]">
                  Holders & Traders
                </span>
              </div>

              <div>
                <TabsList className="flex justify-end bg-transparent gap-[6px]">
                  <TabsTrigger
                    className="text-[14px] text-grey"
                    value="all-time"
                  >
                    All Time
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="90d">
                    90d
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="30d">
                    30d
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="7d">
                    7d
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="20hr">
                    24hr
                  </TabsTrigger>{" "}
                  <TabsTrigger className="text-[14px] text-grey" value="30m">
                    30m
                  </TabsTrigger>
                  <TabsTrigger className="text-[14px] text-grey" value="15m">
                    15m
                  </TabsTrigger>
                </TabsList>
              </div>
            </div>

            <div className="flex gap-4">
              {holderTraders.map((item, i) => (
                <>
                  <div
                    key={i}
                    className={cn(
                      " pr-[12px] flex flex-col gap-[2px]",
                      i + 1 != holderTraders.length
                        ? "border-r-[1px] border-black01"
                        : ""
                    )}
                  >
                    <div className="flex items-center gap-[6px]">
                      <div
                        className={cn(
                          "h-[10px] w-[10px] rounded-full",
                          item.color
                        )}
                      ></div>
                      <span className="text-grey text-[14px]">{item.name}</span>
                    </div>
                    <div className="flex items-end gap-1">
                      <div className="flex items-center gap-[6px]">
                        <span className=" text-[14px] font-medium text-white">
                          {item.value}
                        </span>
                        <Image
                          src={"/header/eth.svg"}
                          height={10}
                          width={6}
                          alt="logo"
                        />
                      </div>
                      <span
                        className={cn(
                          " text-[10px]",
                          parseFloat(item.change) > 0
                            ? "text-customGreen"
                            : "text-customRed"
                        )}
                      >
                        {item.change}%
                      </span>
                    </div>
                  </div>
                </>
              ))}
            </div>

            {["all-time", "90d", "30d", "7d", "20hr", "30m", "15m"].map(
              (item, i) => (
                <>
                  <TabsContent
                    className="w-full  pt-[20px] flex gap-[20px] flex-wrap"
                    value={item}
                  >
                    <div
                      className={cn(
                        "bg-secondary-dark rounded-[12px] w-[90vw] h-[250px]    flex-grow py-[10px] px-[20px] text-white flex flex-col gap-4"
                      )}
                    >
                      <Chart
                        style={{ width: "1000px" }}
                        options={{
                          // responsive: true,
                          plugins: {
                            legend: {
                              display: false,
                            },
                          },
                        }}
                        width={1800}
                        height={250}
                        type="bar"
                        data={multiData}
                      />
                    </div>
                  </TabsContent>
                </>
              )
            )}
          </Tabs>
        </CustomCard>

        <div className="flex flex-[10] gap-[20px]">
          {" "}
          <CustomCard className="flex-[4]">
            <Tabs defaultValue="all-time" className="w-full">
              <div className="flex justify-between items-center">
                <div className="flex gap-1 items-center">
                  <span className="font-medium text-white text-[20px]">
                    Category Market Cap
                  </span>
                  <Image src={infoIcon} height={16} width={16} alt="logo" />
                </div>

                <div>
                  <TabsList className="flex justify-end bg-transparent gap-[6px]">
                    <TabsTrigger
                      className="text-[14px] text-grey"
                      value="all-time"
                    >
                      All Time
                    </TabsTrigger>
                    <TabsTrigger className="text-[14px] text-grey" value="90d">
                      90d
                    </TabsTrigger>
                    <TabsTrigger className="text-[14px] text-grey" value="30d">
                      30d
                    </TabsTrigger>{" "}
                    <TabsTrigger className="text-[14px] text-grey" value="7d">
                      7d
                    </TabsTrigger>{" "}
                    <TabsTrigger className="text-[14px] text-grey" value="20hr">
                      24hr
                    </TabsTrigger>{" "}
                    <TabsTrigger className="text-[14px] text-grey" value="30m">
                      30m
                    </TabsTrigger>
                    <TabsTrigger className="text-[14px] text-grey" value="15m">
                      15m
                    </TabsTrigger>
                  </TabsList>
                </div>
              </div>

              {["all-time", "90d", "30d", "7d", "20hr", "30m", "15m"].map(
                (item, i) => (
                  <>
                    <TabsContent
                      className="w-full pt-[20px] h-[300px] flex gap-[20px] flex-wrap"
                      value={item}
                    >
                      <div
                        className={cn(
                          "bg-secondary-dark rounded-[12px] w-[100%] h-full  flex-grow py-[10px] px-[20px] text-white flex flex-col gap-4"
                        )}
                      >
                        <Bar
                          height={400}
                          width={1000}
                          data={topCollectionBarData}
                          options={barOptions}
                        />
                      </div>
                    </TabsContent>
                  </>
                )
              )}
            </Tabs>
          </CustomCard>
          <CustomCard className="flex-[5]">
            <Tabs defaultValue="all-time" className="w-full">
              <div className="flex justify-between items-center">
                <div className="flex gap-1 items-center">
                  <span className="font-medium text-white text-[20px]">
                    Top Collections
                  </span>
                  <Image src={infoIcon} height={16} width={16} alt="logo" />
                </div>

                <div>
                  <TabsList className="flex justify-end bg-transparent gap-[6px]">
                    <TabsTrigger
                      className="text-[14px] text-grey"
                      value="all-time"
                    >
                      All Time
                    </TabsTrigger>
                    <TabsTrigger className="text-[14px] text-grey" value="90d">
                      90d
                    </TabsTrigger>
                    <TabsTrigger className="text-[14px] text-grey" value="30d">
                      30d
                    </TabsTrigger>{" "}
                    <TabsTrigger className="text-[14px] text-grey" value="7d">
                      7d
                    </TabsTrigger>{" "}
                    <TabsTrigger className="text-[14px] text-grey" value="20hr">
                      24hr
                    </TabsTrigger>{" "}
                    <TabsTrigger className="text-[14px] text-grey" value="30m">
                      30m
                    </TabsTrigger>
                    <TabsTrigger className="text-[14px] text-grey" value="15m">
                      15m
                    </TabsTrigger>
                  </TabsList>
                </div>
              </div>

              {["all-time", "90d", "30d", "7d", "20hr", "30m", "15m"].map(
                (item, i) => (
                  <>
                    <TabsContent
                      className="w-full pt-[20px] h-[300px] flex gap-[20px] flex-wrap"
                      value={item}
                    >
                      <div
                        className={cn(
                          "bg-secondary-dark rounded-[12px] h-full w-[100%] flex-grow py-[10px] px-[20px] text-white flex flex-col gap-4"
                        )}
                      >
                        <Bar
                          width={1000}
                          height={400}
                          data={topCollectionBarData}
                          options={barOptions}
                        />
                      </div>
                    </TabsContent>
                  </>
                )
              )}
            </Tabs>
          </CustomCard>
        </div>

        <div className="flex flex-col gap-[20px] text-white">
          {/* Title */}
          <div className="flex flex-col gap-1">
            <span className="text-white text-[26px] font-semibold">
              Share by Chain
            </span>
            <p className="text-[14px] text-grey">
              Lorem ipsum dolor sit amet consectetur.
            </p>
          </div>

          <div className="flex gap-[20px] ">
            {[
              "Total Volume by Chain",
              "Unique Users by Chain",
              "Sellers by Chain",
            ].map((item, i) => (
              <>
                <CustomCard
                  key={i}
                  className="flex-grow justify-center flex flex-col gap-[20px] items-center "
                >
                  <div className="flex gap-1 items-center w-full justify-start">
                    <span className="font-medium text-white text-[20px]">
                      {item}
                    </span>
                    <Image src={infoIcon} height={16} width={16} alt="logo" />
                  </div>
                  <div className="max-h-[300px]  items-center flex max-w-[300px]">
                    <Doughnut
                      options={{
                        plugins: {
                          legend: {
                            display: false,
                          },
                        },
                      }}
                      data={buyerByChain}
                    />
                  </div>

                  <div className="flex w-full flex-wrap justify-center gap-4">
                    {holderTraders.map((item, i) => (
                      <>
                        <div
                          key={i}
                          className={cn(
                            " pr-[12px] flex flex-col gap-[2px]",
                            i + 1 != holderTraders.length
                              ? "border-r-[1px] border-black01"
                              : ""
                          )}
                        >
                          <div className="flex items-center gap-[6px]">
                            <div
                              className={cn(
                                "h-[10px] w-[10px] rounded-full",
                                item.color
                              )}
                            ></div>
                            <span className="text-grey text-[14px]">
                              {item.name}
                            </span>
                          </div>
                          <div className="flex items-end gap-1">
                            <span className={cn(" text-[14px] text-white")}>
                              {item.change}%
                            </span>
                          </div>
                        </div>
                      </>
                    ))}
                  </div>
                </CustomCard>
              </>
            ))}
          </div>
          <div className="flex gap-[20px]">
            <CustomCard className="flex-grow min-h-[400px] flex flex-col gap-[20px]">
              <div className="flex gap-1 items-center">
                <span className="font-medium text-white text-[20px]">
                  Washtrade Volume by Chain
                </span>
                <Image src={infoIcon} height={16} width={16} alt="logo" />
              </div>

              <div className="flex gap-[100px] items-center ">
                <div className="max-h-[300px] max-w-[300px]">
                  <Doughnut
                    height={800}
                    width={1000}
                    options={{
                      plugins: {
                        legend: {
                          display: false,
                        },
                      },
                    }}
                    data={washTradeData}
                  />
                </div>

                <div className="flex flex-col gap-[4px]">
                  {washTradeData.labels.map((item, i) => (
                    <>
                      <div
                        className={cn(
                          " rounded-[6px] px-[12px] py-[4px] flex items-center gap-[3rem] justify-between h-[30px]",
                          i == 0 ? "bg-blackLight" : ""
                        )}
                      >
                        <div className="flex gap-[4px] items-center">
                          <div
                            style={{
                              backgroundColor:
                                washTradeData.datasets[0].backgroundColor[i],
                            }}
                            className={cn(
                              "min-h-[10px] min-w-[10px] rounded-full  "
                            )}
                          ></div>
                          <span className="text-grey text-[14px]">{item}</span>
                        </div>
                        <span>97.85%</span>
                      </div>
                    </>
                  ))}
                </div>
              </div>
            </CustomCard>
            <CustomCard className="flex-grow flex flex-col gap-[20px] min-h-[400px]">
              <div className="flex gap-1 items-center">
                <span className="font-medium text-white text-[20px]">
                  Buyers by Chain
                </span>
                <Image src={infoIcon} height={16} width={16} alt="logo" />
              </div>
              <div className="flex gap-[100px] items-center ">
                <div className="max-h-[300px] max-w-[300px]">
                  <Doughnut
                    width={400}
                    height={400}
                    options={{
                      plugins: {
                        legend: {
                          display: false,
                        },
                      },
                    }}
                    data={buyerByChain}
                  />
                </div>

                <div className="flex flex-col gap-[4px]">
                  {buyerByChain.labels.map((item, i) => (
                    <>
                      <div
                        className={cn(
                          " rounded-[6px] px-[12px] py-[4px] flex items-center gap-[3rem] justify-between h-[30px]",
                          i == 0 ? "bg-blackLight" : ""
                        )}
                      >
                        <div className="flex gap-[4px] items-center">
                          <div
                            style={{
                              backgroundColor:
                                buyerByChain.datasets[0].backgroundColor[i],
                            }}
                            className={cn(
                              "min-h-[10px] min-w-[10px] rounded-full  "
                            )}
                          ></div>
                          <span className="text-grey text-[14px]">{item}</span>
                        </div>
                        <span>97.85%</span>
                      </div>
                    </>
                  ))}
                </div>
              </div>
            </CustomCard>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default MarketMood;

interface CardProps {
  className?: string;
  children: React.ReactNode;
}

const CustomCard = ({ className, children }: CardProps) => {
  return (
    <div
      className={cn(
        "bg-secondary-dark p-[24px] border-black01 border-[1px] rounded-[12px] w-full",
        className
      )}
    >
      {children}
    </div>
  );
};
