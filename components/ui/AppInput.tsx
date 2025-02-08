import { Box, InputAdornment, TextField, TextFieldProps } from "@mui/material";
import React from "react";
import SearchIcon from "@mui/icons-material/Search";
import { AccountCircle } from "@mui/icons-material";

type Props = TextFieldProps & {
  isDark?: boolean;
  onValueChange: (e: any) => void;
  classN?: string;
  leftIcon?: any;
};

const AppInput = ({
  isDark = false,
  classN,
  onValueChange,
  value,
  type = "text",
  placeholder,
  leftIcon,
}: Props) => {
  return (
    <Box
      className={`flex ${isDark ? "bg-dark-mode" : "dark:bg-light-blue bg-white"
        } items-center rounded-xl border search-input py-2 px-4 ${classN}`}
    >
      {leftIcon}
      <input
        type={type}
        className={`border-0   dark:text-white w-full  text-black  dark:bg-light-blue bg-white
        } text-xs py-0 px-1 `}
        value={value as string | number}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
      />
    </Box>
  );
};

export default AppInput;
