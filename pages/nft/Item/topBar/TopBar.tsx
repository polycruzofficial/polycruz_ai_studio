import React, { useRef, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Chip from "components/latest/chip/Chip";
import SearchPopover from "components/latest/searchPopover/SearchPopover";
import SearchBar from "components/latest/searchBar/SearchBar";
import BarFilterIcon from "components/Icon/BarFilterIcon";
import CollectionPopupContent from "./CollectionPopupContent";

interface TopBarProps {
  filterDropDownMenu?: any;
  setFilterMenu?: any;
}

const TopBar = ({ filterDropDownMenu, setFilterMenu }: TopBarProps) => {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSelectChange = (value: any) => {
    const selectedOption = filterDropDownMenu.find(
      (option: any) => option.value === value
    );

    setFilterMenu(selectedOption?.value);
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between w-full md:gap-3">
      {/* search */}
      <div className="w-full md:w-fit mb-3 md:mb-0 flex flex-col sm:flex-row gap-3">
        <div className="w-full flex gap-3">
          <button
            type="button"
            className="p-2 h-fit flex rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light"
          >
            <BarFilterIcon
              className={`w-5 h-5 hover:fill-dark-primary-light fill-grey`}
            />
          </button>
          <div className="relative">
            <SearchPopover
              PopupContent={CollectionPopupContent}
              inputRef={inputRef}
              position="left"
            >
              <SearchBar
                className="w-[271px] dark:bg-dark-black-light bg-white-light"
                placeholder="Search for items"
                inputRef={inputRef}
              />
            </SearchPopover>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-end  w-full">
        {/* Price dropdown */}
        <Select onValueChange={handleSelectChange}>
          <div>
            <SelectTrigger className="p-[10px 12px 10px 9px] font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
              <SelectValue placeholder={filterDropDownMenu[0].label} />
            </SelectTrigger>
            <SelectContent className="font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
              <SelectGroup>
                {filterDropDownMenu?.map((option: any, index: number) => (
                  <SelectItem value={option?.value} key={index}>
                    <span className="flex items-center gap-2">
                      {option?.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </div>
        </Select>
      </div>
    </div>
  );
};

export default TopBar;
