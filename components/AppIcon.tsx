import { Box } from "@mui/material";
import React from "react";

type Props = {
  icon: any;
  onClick?: () => void;
  link?: string;
};

const AppIcon = ({ icon, onClick, link }: Props) => {
  return (
    <Box
      className="app-icon"
      onClick={() => {
        if (link) {
          window.open(link);
        } else {
          onClick?.();
        }
      }}
    >
      {link && icon}
    </Box>
  );
};

export default AppIcon;
