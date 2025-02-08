import SearchIcon from "@mui/icons-material/Search";
import { Box, TextFieldProps } from "@mui/material";
import { useTheme } from "next-themes";
import React from "react";

type Props = TextFieldProps & {
  isDark?: boolean;
  onValueChange: (e: any) => void;
  classN?: string;
};

const SearchInput = ({
  isDark = false,
  classN,
  onValueChange,
  value,
}: Props) => {
  const { theme } = useTheme();
  return (
    <Box
      className={`flex w-full px-3 dark:bg-dark-mode bg-light-mode
        items-center rounded max-w-md search-input border dark:border-bright-grey border-pale-silver   ${classN}`}
    >
      <SearchIcon
        sx={{ color: theme === "dark" ? "#fff" : "#000", width: "18px" }}
      />
      <input
        type="text"
        className={`border-0  dark:text-white  text-black dark:bg-dark-mode bg-light-mode flex-1 text-sm  `}
        value={value as string | number}
        placeholder="Search by creator"
        onChange={(e) => onValueChange(e.target.value)}
      />
    </Box>
  );
};

export default React.memo(SearchInput);
