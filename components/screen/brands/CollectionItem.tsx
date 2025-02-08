import { Box, BoxProps, Typography } from "@mui/material";
import React from "react";

type CollectionType = BoxProps & {
  name: string;
  logo: any;
};

const CollectionItem = ({ name, logo, ...other }: CollectionType) => {
  return (
    <Box
      className="flex-1 border rounded-xl overflow-hidden cursor-pointer"
      {...other}
    >
      <img src={logo.src} alt="logo" className="w-full h-auto" />
      <Typography variant="h4" className="my-2 mx-4">
        {name}
      </Typography>
    </Box>
  );
};

export default CollectionItem;
