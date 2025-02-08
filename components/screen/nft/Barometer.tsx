import { Box, Typography } from "@mui/material";
import AppCard from "components/AppCard";
import api from "pages/api/api";
import React, { PropsWithChildren, useEffect, useMemo, useState } from "react";
import { Line } from "rc-progress";
import InfoToolTip from "components/InfoToolTip";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { commaFy } from "lib/numbers";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";

type Props = {};
type CardProps = PropsWithChildren & {
  title: string;
  description?: string;
  minHeight?: boolean;
};

const toolTips = {
  header:
    "The overall popularity of the NFT market reflected by different indicators.",
  market:
    "he Market Sentiment Index (experimental) is calculated based on volatility, trading volume, social media and google trends. The score is updated every hour.",
  trade:
    "The number of unique addresses bought or sold at least one NFT from any of the collections listed on NFTGo over the past 24 hours. Suspected wash trades are filtered.",
  profitLoss:
    "The number of unique addresses with 30D P&L more than 1 ETH or less than -1 ETH. *30D Profit & Loss means the sum of realized profit made from sales over the past 30 days and estimated unrealized profit of NFTs held by each address. *Suspected wash trades are filtered.",
};
const BarCard = ({
  title,
  description,
  children,
  minHeight = false,
}: CardProps) => {
  return (
    <Box
      className={`flex-1 flex flex-col bg-dark-mode-item border-[1px] dark:border-dark-mode border-pale-silver py-3 px-4 rounded ${
        minHeight ? "min-h-[150px]" : ""
      }`}
    >
      <Box className={`flex items-center ${minHeight ? "" : "pb-2"}`}>
        {title} {description && <InfoToolTip title={description} />}
      </Box>
      {children}
    </Box>
  );
};

const Barometer = () => {
  const [data, setData] = useState<any>(undefined);
  const [range, setRange] = useState<string>("24h");
   const filter = [
     { tabName: "24h" },
     { tabName: "7d" },
     { tabName: "30d" },
     { tabName: "All" },
   ];
  const gaugeWidth = useMemo(() => `${data?.market_sentiment.score}%`, [data]);
  useEffect(() => {
    api.get("/market/metrics").then((response) => {
      setData(response);
    });
  }, []);

  return (
    <AppCard
      header={
        <>
          <Typography variant="h5">
            Market Metrics
            <InfoToolTip title={toolTips.header} />
          </Typography>
          <GraphFilter
            categories={filter}
            isLeftBorder
            selectedTabRoundedStyle={false}
            onTabChange={(option: any) => {
              setRange(option?.tabName);
            }}
            placeholder={filter[0]?.tabName}
          />
        </>
      }
    >
      <Box className="flex gap-2 pt-2 max-lg:flex-col">
        <BarCard
          minHeight
          title="Market Sentiment"
          description={toolTips.market}
        >
          <Box className="flex flex-1 flex-col items-center justify-end">
            <Typography className="text-lg">
              {data?.market_sentiment.score}
              {"   "}
              {data?.market_sentiment.text} {"    "} ❄️
            </Typography>
            <Box className="h-[32px] w-[85%] bg-gradient-to-r from-[#4498C6] via-[#D6AF6B]  to-[#EC6752]"></Box>
            <Box className="w-[89%]">
              <ArrowDropUpIcon
                className={`!text-[30px]`}
                sx={{ marginLeft: gaugeWidth }}
              />
            </Box>
            <Box className="align-center  flex w-full justify-between">
              <Typography>1</Typography>
              <Typography>100</Typography>
            </Box>
          </Box>
        </BarCard>
        <BarCard
          minHeight
          title={` Traders( ${range.toUpperCase()})`}
          description={toolTips.trade}
        >
          <Box className="flex flex-1 flex-col items-center justify-end">
            <Line
              percent={
                (data?.buyer_num[range] /
                  (data?.buyer_num[range] + data?.seller_num[range])) *
                100
              }
              strokeWidth={5}
              trailWidth={50}
              strokeColor="#5CC488"
              strokeLinecap="square"
              trailColor="#F37272"
              style={{ width: "85%" }}
            />
            <Box className="align-center mt-4 flex w-full justify-between">
              <Box>
                <p className="text-sm">Buyers</p>
                <h1>{data?.buyer_num[range]}</h1>
              </Box>
              <Box>
                <p className="text-sm">Sellers</p>
                <h1>{data?.seller_num[range]}</h1>
              </Box>
            </Box>
          </Box>
        </BarCard>
      </Box>
      <Box className="flex gap-2 pt-2 flex-wrap">
        <BarCard title={`Volume (${range.toUpperCase()})`}>
          <h1>$ {commaFy(data?.volume[range])}</h1>
        </BarCard>
        <BarCard title={`Buyer (${range.toUpperCase()})`}>
          <h1>{commaFy(data?.buyer_num[range])}</h1>
        </BarCard>
        <BarCard title={`Seller (${range.toUpperCase()})`}>
          <h1>{commaFy(data?.seller_num[range])}</h1>
        </BarCard>
        <BarCard title={`Transfer (${range.toUpperCase()})`}>
          <h1>{commaFy(data?.transfer_num[range])}</h1>
        </BarCard>
        <BarCard title={`Sales (${range.toUpperCase()})`}>
          <h1>$ {commaFy(data?.sale_num[range])}</h1>
        </BarCard>
      </Box>
      <Box className="flex gap-2 pt-2  flex-wrap">
        <BarCard title={`Market Cap `}>
          <h1>$ {commaFy(data?.market_cap_usd)}</h1>
        </BarCard>
        <BarCard title={`Holders`}>
          <h1>{commaFy(data?.holder_num)}</h1>
        </BarCard>
        <BarCard title={`Whales`}>
          <h1>{commaFy(data?.whale_num)}</h1>
        </BarCard>
        <BarCard title={`Collections`}>
          <h1>{commaFy(data?.collection_num)}</h1>
        </BarCard>
        <BarCard title={`Nfts`}>
          <h1>{commaFy(data?.nft_num)}</h1>
        </BarCard>
      </Box>
    </AppCard>
  );
};

export default Barometer;
