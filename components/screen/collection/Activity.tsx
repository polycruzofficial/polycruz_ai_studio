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
import ActivityFilterBox from "./ActivityFilterBox";
import ToolTip from "components/ToolTip";
import { truncateAddress } from "lib/truncateText";
type Props = {
  id?: string;
};

const typeList = [
  { label: "Sale", value: "sale" },
  { label: "Transfer", value: "transfer" },
  { label: "Mint", value: "mint" },
  { label: "Burn", value: "burn" },
  { label: "All", value: "all" },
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

const ActivityItem = ({ item }: any) => (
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
    <Box
      className="flex-1 text-center"
      onClick={() =>
        window.open(`https://etherscan.io/address/${item.sender.address}`)
      }
    >
      <ToolTip showText={item.sender.address}>
        {truncateAddress(item.sender.address) || "--"}
      </ToolTip>
    </Box>
    <Typography className="flex-1 text-center">{item?.event}</Typography>
    <Box className="flex-1 text-center">
      {item?.price?.value ? (
        <ToolTip showText={`${item?.price.usd} USD`}>
          <FormatEth
            amount={+item?.price.value.toFixed(2)}
            maximumFractionDigits={2}
          />
        </ToolTip>
      ) : (
        <Typography>--</Typography>
      )}
    </Box>
  </Box>
);

const Activity = ({ id }: Props) => {
  const [activityList, setActivityList] = useState<any[]>([]);
  const [action, setAction] = useState("all");
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);

  const fetchNewData = (isNew: boolean = false) => {
    if (id) {
      const date = new Date();
      api
        .get(
          `/history/collection/${id}/transactions?action=${action}&start_time=${+subYears(
            date,
            1
          )}&end_time=${+date}&asc=false&offset=${offset * 50}&limit=50`
        )
        .then((response: any) => {
          setLoading(false);
          setTotal(response.total);
          setOffset((e) => e + 1);
          setActivityList((e: any) =>
            isNew ? response.transactions : [...e, ...response.transactions]
          );
        });
    }
  };

  useEffect(() => {
    setOffset(0);
    fetchNewData(true);
    document
      .getElementById("activity-box")
      ?.scrollTo({ top: 0, behavior: "smooth" });
  }, [id, action]);

  const onScroll = ({ target }: any) => {
    if (
      target.scrollHeight - target.scrollTop < target.clientHeight + 100 &&
      !loading &&
      activityList.length < total
    ) {
      setLoading(true);
      fetchNewData();
    }
  };

  return (
    <Box className="w-full dark:bg-light-blue bg-white relative rounded-[5px] 2xl:rounded-bl-lg py-2 flex-1  overflow-hidden 2xl:h-[50%] max-2xl:max-h-[465px]">
      <Box className="flex justify-between pb-[8px] px-3 min-h-[40px] items-center mx-2">
        <Box className="flex gap-2">
          <TrendingUpIcon />
          <Typography>Transaction History</Typography>
        </Box>
        <AppDropDown
          value={action}
          setValue={(e) => setAction(e as string)}
          options={typeList}
        />
      </Box>
      <Box className="flex items-center py-2 px-2 dark:bg-table-heading  bg-light-table-heading border dark:border-bright-grey border-pale-silver">
        <Box className="flex-[0.5] flex justify-center ">
          <AccessTimeIcon className="text-[16px]" />
        </Box>
        <Typography className="flex-1 text-center">User</Typography>
        <Typography className="flex-1 text-center">Event</Typography>
        <Typography className="flex-1 text-center">Price</Typography>
      </Box>
      <Box
        className="h-[85%] overflow-scroll px-2"
        id="activity-box"
        onScroll={onScroll}
      >
        {activityList?.map((item: any, index: number) => (
          <ActivityItem key={index} item={item} />
        ))}
      </Box>
    </Box>
  );
};

export default Activity;
