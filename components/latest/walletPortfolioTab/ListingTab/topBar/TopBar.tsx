import React, { useRef, useState } from "react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import SearchPopover from "components/latest/searchPopover/SearchPopover";
import SearchBar from "components/latest/searchBar/SearchBar";
import CollectionPopupContent from "./CollectionPopupContent";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import Checkbox from '@mui/material/Checkbox';
import { useTheme } from "next-themes";

const PriceOptions = [
  { label: "Lowest Price" },
  { label: "Highest Price" },
  { label: "Recently Listed" },
  { label: "Common to Rarest" },
  { label: "Rarest to Common" },
];

const marketOptions = [
  { id: "OpenSea", label: 'OpenSea' },
  { id: "LooksRare", label: 'LooksRare' },
  { id: "X2Y2", label: 'X2Y2' },
  { id: "Blur", label: 'Blur' },
  { id: "NFTX", label: 'NFTX' },
  { id: "Sudoswap", label: 'Sudoswap' },
  { id: "Reservoir", label: 'Reservoir' },
  { id: "Element", label: 'Element' },
];

const TopBar = () => {

  const theme = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedPrice, setSelectedPrice] = useState(PriceOptions[0]?.label);
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>([]);

  const handleMarketChange = (id: string) => {
    setSelectedMarkets(prevSelected =>
      prevSelected.includes(id)
        ? prevSelected.filter(marketId => marketId !== id)
        : [...prevSelected, id]
    );
  };

  const handleCheckboxClick = (event: React.MouseEvent) => {
    event.stopPropagation();
  };

  return (
    <div className="flex flex-col sm:flex-row justify-between w-full md:gap-3">
      {/* search */}
      <div className="w-full md:w-fit mb-3 md:mb-0 flex flex-col sm:flex-row gap-3">
        <div className="w-full flex gap-3">
          <div className="relative">
            <SearchPopover PopupContent={CollectionPopupContent} inputRef={inputRef} position="left">
              <SearchBar
                className="w-[271px] dark:bg-dark-black-light bg-white-light"
                placeholder="Search for items"
                inputRef={inputRef}
              />
            </SearchPopover>
          </div>
        </div>
      </div>

      <div className="flex gap-3 justify-between w-full">
        {/* Price dropdown */}
        <Select
          defaultValue={selectedPrice}
          onValueChange={setSelectedPrice}
        >
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {PriceOptions?.map((option, index) => (
                <SelectItem value={option?.label} key={index}>
                  {option?.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <DropdownMenu>
          <DropdownMenuTrigger asChild className="border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
            <Button variant="outline">Market</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            className="w-auto border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light"
            align="end"
          >
            {marketOptions?.map((option) => (
              <DropdownMenuItem key={option?.id} onSelect={(e) => e.preventDefault()}>
                <label
                  className="flex items-center w-full"
                  onClick={handleCheckboxClick}
                >
                  <Checkbox
                    checked={selectedMarkets.includes(option?.id)}
                    onChange={() => handleMarketChange(option?.id)}
                    inputProps={{ 'aria-label': option?.label }}
                    sx={{
                      color: theme?.theme === 'dark' ? '#E6E8EC' : '#353945',
                      '&.Mui-checked': {
                        color: theme?.theme === 'dark' ? '#E6E8EC' : '#353945',
                      },
                    }}
                  />
                  {option?.label}
                </label>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>

        </DropdownMenu>
      </div>
    </div>
  );
};

export default TopBar;

