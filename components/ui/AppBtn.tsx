import { Box, BoxProps, Typography, TypographyProps } from "@mui/material";
import React, { PropsWithChildren } from "react";

type Props = BoxProps & {
  classN?: string;
};

const AppBtn = ({ children, classN = "", ...other }: Props) => {
  return (
    <Box
      {...other}
      className={`bg-light-purple text-white-text px-[18px] flex justify-center py-[7px] min-w-[150px] rounded font-medium cursor-pointer  ${classN}`}
    >
      {children}
    </Box>
  );
};

export default AppBtn;
