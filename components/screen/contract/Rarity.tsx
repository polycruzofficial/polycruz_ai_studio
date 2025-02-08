import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import React, { PropsWithChildren, useState } from "react";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import BoltIcon from "@mui/icons-material/Bolt";
import { GetDate } from "lib/date";
import { optimizeImage } from "hooks/optmizeImage";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

type Props = {
  data: any;
};

const Rarity = ({ data }: Props) => {
  const Item = ({ item }: any) => (
    <Box className="flex px-2 items-center border-b dark:border-bright-grey border-pale-silver py-1 mt-1 min-h-[40px] px-3">
      <Typography className="flex-1">{item?.type}</Typography>
      <Typography className="flex-1">{item?.value}</Typography>
      <Typography className="flex-1 text-right text-light-purple">
        {item?.percentage?.toFixed(2)}%
      </Typography>
    </Box>
  );

  return (
    <Box className="dark:bg-light-blue bg-white p-3 rounded mt-2 pt-5 ">
      <Box className="flex justify-between items-center">
        <h2 className="text-[20px] font-medium pb-2">Rarity</h2>
      </Box>

      <Box className="flex gap-3 items-center dark:bg-light-blue ">
        <Box className="dark:bg-table-heading bg-light-mode  px-4 rounded">
          #7111
        </Box>
        <Box className="dark:bg-table-heading bg-light-mode  px-4 rounded">
          #5716
        </Box>
        <Box className="dark:bg-table-heading bg-light-mode  px-4 rounded">
          #5715
        </Box>
      </Box>

      <Box className="pt-3">
        <h2 className="text-[20px] font-medium pb-2 ">Traits</h2>
        <Box className="max-xl:max-w-[100vw] w-full overflow-auto">
          <Box className=" w-full">
            <Box className="flex py-2 dark:bg-table-heading  bg-light-table-heading border dark:border-bright-grey border-pale-silver px-3">
              <Typography className="flex-1  text-left">Trait Type</Typography>
              <Typography className="flex-1 text-left">Value</Typography>
              <Typography className="flex-1 text-right">%</Typography>
            </Box>
            <Box className="max-h-[226px]">
              {data?.traits?.map((item: any, index: number) => (
                <Item key={index} item={item} />
              ))}
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default Rarity;
