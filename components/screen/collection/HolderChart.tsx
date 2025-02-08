import { Box, Typography } from "@mui/material";
import api from "pages/api/api";
import React, { PropsWithChildren, useEffect, useMemo, useState } from "react";

type Props = {
  id?: string;
};
type TitleValueProps = PropsWithChildren & {
  title: string;
  mt?: boolean;
};

const TitleValue = ({ title, children, mt = true }: TitleValueProps) => (
  <Box className={`flex w-full justify-between ${mt ? " mt-2" : ""} `}>
    <Typography>{title} </Typography>
    {children}
  </Box>
);
const HolderChart = ({ id }: Props) => {
  const [periodData, setPeriodData] = useState<any>(undefined);
  const [amountData, setAmountData] = useState<any>(undefined);

  useEffect(() => {
    if (id) {
      api
        .get(
          `/chart/collection/holding-period-distribution?contract_address=${id}`
        )
        .then(setPeriodData);
      api
        .get(
          `/chart/collection/holding-amount-distribution?contract_address=${id}`
        )
        .then(setAmountData);
    }
  }, [id]);
  return (
    <Box className="bg-light-mode dark:bg-dark-mode m-2 rounded-lg flex-1 p-1 flex flex-col">
      <Box className="flex-1">
        <Typography className="font-bold !text-[19px] mt-2 mx-2">
          Period
        </Typography>
        <Box className="flex gap-3 px-2 border-b pb-5 border-dashed">
          <Box className="flex-1 border-r pr-3 py-2">
            <TitleValue title="24h" mt={false}>
              {periodData?.["<24h"]}
            </TitleValue>
            <TitleValue title="1-7d">{periodData?.["1-7d"]}</TitleValue>
            <TitleValue title="7-30d">{periodData?.["7-30d"]}</TitleValue>
          </Box>
          <Box className="flex-1">
            <TitleValue title="30-3m">{periodData?.["30d-3M"]}</TitleValue>
            <TitleValue title="3m-1y">{periodData?.["3M-1Y"]}</TitleValue>
            <TitleValue title="1y above">{periodData?.[">1Y"]}</TitleValue>
          </Box>
        </Box>
      </Box>
      <Box className="flex-1">
        <Typography className="font-bold !text-[19px] mt-2 mx-2">
          Amount
        </Typography>
        <Box className="flex gap-3 px-2">
          <Box className="flex-1 border-r pr-3 py-2">
            <TitleValue title="1d" mt={false}>
              {amountData?.["1"]}
            </TitleValue>
            <TitleValue title="2-3d">{amountData?.["2-3"]}</TitleValue>
            <TitleValue title="4-10d">{amountData?.["4-10"]}</TitleValue>
          </Box>
          <Box className="flex-1">
            <TitleValue title="11d-1m">{amountData?.["11-50"]}</TitleValue>
            <TitleValue title="1m-3m">{amountData?.["51-100"]}</TitleValue>
            <TitleValue title="3m above">{amountData?.[">100"]}</TitleValue>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default HolderChart;
