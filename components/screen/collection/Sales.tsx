import { Box, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import AppButton from "components/AppButton";
import api from "pages/api/api";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { optimizeImage } from "hooks/optmizeImage";
import FormatEth from "components/FormatEth";
import AppDropDown from "components/ui/AppDropDown";
import {
  differenceInDays,
  differenceInHours,
  differenceInMinutes,
  differenceInMonths,
  differenceInSeconds,
  differenceInYears,
  subYears,
} from "date-fns";
import ToolTip from "components/ToolTip";
import { truncateAddress } from "lib/truncateText";
import SellIcon from "@mui/icons-material/Sell";
type Props = {
  id?: string;
};

const typeList = [
  { label: "24H", value: "24h" },
  { label: "7D", value: "7d" },
  { label: "30D", value: "30d" },
  { label: "3M", value: "3M" },
  { label: "1Y", value: "1y" },
];

const dateDiff = (start: Date, end: Date) => {
  const y = differenceInYears(start, end);
  if (y > 0) {
    return `${y}Y`;
  }
  const M = differenceInMonths(start, end);
  if (M > 0) {
    return `${M}M`;
  }
  const d = differenceInDays(start, end);
  if (d > 0) {
    return `${d}d`;
  }
  const h = differenceInHours(start, end);
  if (h > 0) {
    return `${h}h`;
  }
  const m = differenceInMinutes(start, end);
  if (m > 0) {
    return `${m}m`;
  }
  const s = differenceInSeconds(start, end);
  if (s > 0) {
    return `${s}s`;
  }
};

const SAlesItem = ({ item }: any) => {
  const from = item?.seller?.address || "--";
  const to = item?.buyer?.address || "--";

  return (
    <Box
      className="flex border-b dark:border-bright-grey border-pale-silver mt-[1px] min-h-[35px] items-center"
      sx={{
        "& p": { fontSize: "11px !important" },
        "& span": { fontSize: "11px !important" },
        "& div": { fontSize: "11px !important" },
      }}
    >
      <Typography className="flex-[0.5] text-center">
        {dateDiff(new Date(), new Date(item?.time * 1000))}
      </Typography>
      <Typography className="flex-1 text-center">
        {`#${item.token_id}` || "--"}
      </Typography>

      <Box className="flex-1 text-center">
        {item?.price ? (
          <FormatEth
            amount={+item?.price.toFixed(2)}
            maximumFractionDigits={2}
          />
        ) : (
          <Typography>--</Typography>
        )}
      </Box>
      <Typography className="flex-1 text-center">
        <ToolTip showText={from}>{truncateAddress(from)}</ToolTip>
      </Typography>
      <Typography className="flex-1 text-center">
        <ToolTip showText={to}>{truncateAddress(to)}</ToolTip>
      </Typography>
    </Box>
  );
};

const Sales = ({ id }: Props) => {
  const [salesList, setSalesList] = useState<any[]>([]);
  const [range, setRange] = useState("24h");

  const fetchNewData = () => {
    if (id) {
      api
        .get(
          `/chart/collection/sales?time_range=${range}&contract_address=${id}`
        )
        .then((response: any) => {
          setSalesList(response);
        });
    }
  };

  useEffect(() => {
    fetchNewData();
    document
      .getElementById("sales-box")
      ?.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, range]);

  return (
    <Box className="w-full dark:bg-light-blue bg-white relative rounded-[5px] 2xl:rounded-bl-lg py-2 flex-1  overflow-hidden 2xl:h-[50%] max-2xl:max-h-[465px]">
      <Box className="flex justify-between pb-[8px] px-3 min-h-[40px] items-center mx-2">
        <Box className="flex gap-2">
          <SellIcon />
          <Typography>Top Sales</Typography>
        </Box>
        <AppDropDown
          value={range}
          setValue={(e) => setRange(e as string)}
          options={typeList}
        />
      </Box>
      <Box className="flex items-center py-2 px-2 dark:bg-table-heading  bg-light-table-heading border dark:border-bright-grey border-pale-silver">
        <Box className="flex-[0.5] flex justify-center ">
          <AccessTimeIcon className="text-[16px]" />
        </Box>
        <Typography className="flex-1 text-center">Token</Typography>
        <Typography className="flex-1 text-center">Price</Typography>
        <Typography className="flex-1 text-center">From</Typography>
        <Typography className="flex-1 text-center">To</Typography>
      </Box>
      <Box className="h-[85%] overflow-scroll px-2" id="sales-box">
        {salesList?.map((item: any, index: number) => (
          <SAlesItem key={index} item={item} />
        ))}
      </Box>
    </Box>
  );
};

export default Sales;
