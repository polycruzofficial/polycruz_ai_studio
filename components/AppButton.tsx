import { Box, ButtonProps } from "@mui/material";
import React from "react";

type Props = ButtonProps & {
  onPress?: () => void;
  classN?: string;
};

const AppButton = ({
  disabled,
  children,
  variant,
  classN = "",
  onPress,
}: Props) => {
  return (
    <Box
      className={`${
        variant === "outlined"
          ? "dark:bg-light-blue bg-white"
          : "bg-light-purple text-white "
      } py-[6px] px-4 rounded border-2 border-light-purple cursor-pointer text-center ${classN}`}
      onClick={onPress}
    >
      {children}
    </Box>
  );
};

export default AppButton;
