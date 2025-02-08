import { Box, Typography } from "@mui/material";
import React, { PropsWithChildren, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import FormatEth from "components/FormatEth";
import ToolTip from "components/ToolTip";
import ChartView from "./ChartView";
import PercentView from "components/ui/PercentView";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";

type Props = {
  setOpen: (v: boolean) => void;
  priceData?: any;
  id?: string;
};

type ValueBoxProp = PropsWithChildren & { title: string; tooltip?: string };

const ValueBox = ({ title, children, tooltip = "" }: ValueBoxProp) => {
  return tooltip ? (
    <ToolTip showText={tooltip}>
      <Box className="flex justify-between mt-3 px-5 w-full">
        {title} {children}
      </Box>
    </ToolTip>
  ) : (
    <Box className="flex justify-between mt-4 px-5 w-full">
      {title} {children}
    </Box>
  );
};

const FilterNFTSaleBox = ({ setOpen, priceData, id }: Props) => {
  const [range, setRange] = useState<string>("24h");
  const filter = [
    { tabName: "30d"},
    { tabName: "7d"},
    { tabName: "24h"},
  ];
  return (
    <Box className="nft-filter-box absolute lg:relative z-[999] dark:bg-light-blue bg-white border dark:border-bright-grey border-pale-silver flex flex-col">
      {/* //lg:block */}
      <Box
        className="flex justify-end mb-1 lg:hidden cursor-pointer mt-[-10px]"
        onClick={() => setOpen(false)}
      >
        <CloseIcon />
      </Box>
      <Box className="flex justify-center">
        <GraphFilter
          categories={filter}
          isLeftBorder
          selectedTabRoundedStyle={false}
          onTabChange={(option: any) => {
            setRange(option?.tabName);
          }}
          placeholder={filter[0]?.tabName}
        />
      </Box>
      <Box className="flex w-full pt-2">
        <Box className="flex-1 border-r pb-2">
          <ValueBox
            title="Volume"
            tooltip={`${priceData?.volume_usd[range]} USD`}
          >
            <FormatEth
              amount={priceData?.volume_eth[range]}
              maximumFractionDigits={2}
            />
          </ValueBox>

          <ValueBox title="Sales">
            <Typography>{priceData?.sale_num[range].toFixed(2)}</Typography>
          </ValueBox>
          <ValueBox title="Transfers">
            <Typography>{priceData?.transfer_num[range].toFixed(2)}</Typography>
          </ValueBox>
          <ValueBox title="Liquidity">
            <Typography>{priceData?.liquidity[range].toFixed(2)}</Typography>
          </ValueBox>
        </Box>
        <Box className="flex-1">
          <ValueBox
            title="Avg Price"
            tooltip={`${priceData?.volume_usd[range]} USD`}
          >
            <FormatEth
              amount={priceData?.volume_eth[range]}
              maximumFractionDigits={2}
            />
          </ValueBox>

          <ValueBox title="Buyers">
            <Typography>{priceData?.buyer_num[range]}</Typography>
          </ValueBox>
          <ValueBox title="Sellers">
            <Typography>{priceData?.seller_num[range]}</Typography>
          </ValueBox>
          <ValueBox title="Traders">
            <Typography>{priceData?.trader_num[range]}</Typography>
          </ValueBox>
        </Box>
      </Box>

      <ValueBox title="Floor price change ">
        <PercentView
          value={priceData?.floor_price_change_percentage[range]}
          className="font-semibold"
        />
      </ValueBox>
      <ChartView id={id} />
    </Box>
  );
};

export default FilterNFTSaleBox;
