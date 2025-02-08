import React from "react";
import { Box, Typography } from "@mui/material";
import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type PaginationProps = {
  offset: number;
  setOffset: (offset: number) => void;
  pageLength: number;
  setPageLength: (pageLength: number) => void;
  pageLimit: any[];
  totalPage: number;
};

const Pagination = ({
  offset,
  setOffset,
  pageLength,
  setPageLength,
  pageLimit,
  totalPage,
}: PaginationProps) => {
  const handleValueChange = (option: any) => {
    setPageLength(Number(option));
  };

  return (
    <Box className="flex items-center justify-center gap-3 mt-2 pt-5 px-3 max-sm:flex-col">
      <Box className="max-sm:hidden" />
      <Box className="flex gap-2">
        <Box
          className={`flex w-8 h-8 justify-center items-center rounded-full bg-light-purple text-white ${
            offset + 1 === 1 ? "cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          <KeyboardArrowLeftIcon
            className=""
            onClick={() => offset + 1 !== 1 && setOffset(offset - 1)}
          />
        </Box>
        <Typography className="flex items-center">
          Page {offset + 1} of {totalPage}
        </Typography>
        <Box
          className={`flex w-8 h-8 justify-center items-center rounded-full bg-light-purple text-white ${
            offset === totalPage ? "cursor-not-allowed" : "cursor-pointer"
          }`}
        >
          <KeyboardArrowRightIcon
            className=""
            onClick={() => offset !== totalPage && setOffset(offset + 1)}
          />
        </Box>
      </Box>
      {/* <Select
        defaultValue={pageLimit[0]?.label}
        onValueChange={handleValueChange}
      >
        <SelectTrigger>
          <SelectValue />
          <span className="ml-2">
            rows
          </span>
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {pageLimit?.map((option, index) => (
              <SelectItem value={option?.label} key={index}>
                {option?.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select> */}
    </Box>
  );
};

export default Pagination;
