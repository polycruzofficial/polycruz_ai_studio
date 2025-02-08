import { Box } from "@mui/material";
import Layout from "components/ui/Layout";
import banner1 from "assets/images/home-banner-2.svg";
import Image from "next/image";
import React, { useState } from "react";
import BuyersSellersChart from "components/screen/nft/BuyersSeller";
import { useTitleNo } from "hooks/getTitleNo";
// import PBox from "components/PBox";
import BlueChip from "components/screen/nft/BlueChip";
import CatMarketPlace from "components/screen/nft/CatMarketPlace";
import Collections from "components/screen/nft/Collections";
import HolderTrader from "components/screen/nft/HolderTrader";
import MarketCap from "components/screen/nft/MarketCap";
import Barometer from "components/screen/nft/Barometer";

type Props = {};
const chartTypes = [
  { value: 0, label: "Market Cap & Volume" },
  { value: 1, label: "Collection Volume" },
  { value: 2, label: "Traders" },
  { value: 3, label: "BlueChip" },
];

const NFTMarketMove = (props: Props) => {
  const maxTicksLimit = useTitleNo();
  const [selectTab, setSelectTab] = useState(0);

  // const ChartView = () => {
  //   if (selectTab === 0) {
  //     return <MarketCap maxTicksLimit={maxTicksLimit} />;
  //   }
  // if (selectTab === 1) {
  //   return <Collections />;
  // }
  // if (selectTab === 4) {
  //   return <BlueChip maxTicksLimit={maxTicksLimit} />;
  // }
  // if (selectTab === 3) {
  //   return <HolderTrader maxTicksLimit={maxTicksLimit} />;
  // }
  // if (selectTab === 3) {
  //   return <CatMarketPlace />;
  // }
  //   return <></>;
  // };
  return (
    <Layout>
      <Barometer />
      {/* <Box className="flex gap-2 mt-2">
        {chartTypes.map(({ value, label }) => (
          <PBox
            key={value}
            color={
              selectTab === value
                ? "bg-light-purple"
                : "dark:bg-light-blue bg-white"
            }
            textColor={
              selectTab === value
                ? "text-white "
                : "dark:text-white  text-black"
            }
            classN="flex-1 max-sm:w-full 2xl:max-w-[350px]  cursor-pointer"
            onClick={() => setSelectTab(value)}
          >
            {label}
          </PBox>
        ))}
      </Box> */}
      <Box className="flex-1 flex">
        <MarketCap maxTicksLimit={maxTicksLimit} />
      </Box>
    </Layout>
  );
};

export default NFTMarketMove;
