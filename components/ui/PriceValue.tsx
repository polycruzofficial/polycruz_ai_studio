import { Typography } from "@mui/material";
import { Box } from "@mui/system";
import { PropsWithChildren } from "react";

const PriceValue = ({
  title,
  tClass = "",
  children,
}: PropsWithChildren & { title: string; tClass?: string }) => (
  <Box className="flex w-full px-2 border-b-[1px] dark:border-bright-grey border-pale-silver flex-1 mt-1 justify-between">
    <Typography className={tClass}>{title}</Typography>
    <Box>{children}</Box>
  </Box>
);

export default PriceValue;
