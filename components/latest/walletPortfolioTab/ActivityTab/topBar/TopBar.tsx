import React, { useRef, useState } from "react";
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
import View from "components/latest/view/View";
import ListMore from "components/Icon/ListMore";
import ListBlockIcon from "components/Icon/ListBlockIcon";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/20/solid";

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

const EventOptions = [
  { id: "Sale", label: 'Sale' },
  { id: "List", label: 'List' },
  { id: "Transfer", label: 'Transfer' },
  { id: "Mint", label: 'Mint' },
  { id: "Burn", label: 'Burn' },
  { id: "Offer", label: 'Offer' },
  { id: "Cancelled", label: 'Cancelled' },
  { id: "Deal", label: 'Deal' },
];

const TopBar: React.FC = ({ }) => {

  const theme = useTheme();
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedMarkets, setSelectedMarkets] = useState<string[]>([]);
  const [selectedEvents, setSelectedEvents] = useState<string[]>([]);
  const [activitySelectedTab, setActivitySelectedTab] = useState(1);
  const [isEventDropdownOpen, setIsEventDropdownOpen] = useState(false);
  const [isMarketDropdownOpen, setIsMarketDropdownOpen] = useState(false);

  const handleMarketChange = (id: string) => {
    setSelectedMarkets(prevSelected =>
      prevSelected.includes(id)
        ? prevSelected.filter(marketId => marketId !== id)
        : [...prevSelected, id]
    );
  };

  const handleEventChange = (id: string) => {
    setSelectedEvents(prevSelected =>
      prevSelected.includes(id)
        ? prevSelected.filter(marketId => marketId !== id)
        : [...prevSelected, id]
    );
  };

  const handleCheckboxClick = (event: React.MouseEvent) => {
    event.stopPropagation();
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between w-full md:gap-3 flex-wrap">

        {/* search */}
        <div className="w-full md:w-fit mb-3 md:mb-0 flex gap-3">
          <div className="relative">
            <SearchPopover PopupContent={CollectionPopupContent} inputRef={inputRef} position="left">
              <SearchBar
                className="w-full xs:w-96 dark:bg-dark-black-light bg-white-light"
                placeholder="Search for items"
                inputRef={inputRef}
              />
            </SearchPopover>
          </div>
        </div>

        <div className="flex gap-3">

          <DropdownMenu
            onOpenChange={setIsEventDropdownOpen}
          >
            <DropdownMenuTrigger asChild className="border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
              <Button variant="outline">
                Event
                {isEventDropdownOpen ? (
                  <ChevronUpIcon className="ml-2 h-5 w-5" />
                ) : (
                  <ChevronDownIcon className="ml-2 h-5 w-5" />
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-auto border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light"
              align="end"
            >
              {EventOptions?.map((option) => (
                <DropdownMenuItem key={option?.id} onSelect={(e) => e.preventDefault()}>
                  <label
                    className="flex items-center w-full"
                    onClick={handleCheckboxClick}
                  >
                    <Checkbox
                      checked={selectedEvents.includes(option?.id)}
                      onChange={() => handleEventChange(option?.id)}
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

          <DropdownMenu
            onOpenChange={setIsMarketDropdownOpen}
          >
            <DropdownMenuTrigger asChild className="border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
              <Button variant="outline">
                Market
                {isMarketDropdownOpen ? (
                  <ChevronUpIcon className="ml-2 h-5 w-5" />
                ) : (
                  <ChevronDownIcon className="ml-2 h-5 w-5" />
                )}
              </Button>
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

          <View
            className="p-2"
            categories={[
              {
                tabName: (
                  <ListMore
                    className={`h-full ${activitySelectedTab === 0
                      ? "fill-dark-primary-light stroke-dark-primary-light"
                      : "fill-grey stroke-grey"
                      }`}
                  />
                ),
                tabPanel: "ListMore",
              },
              {
                tabName: (
                  <ListBlockIcon
                    className={
                      activitySelectedTab === 1
                        ? "fill-dark-primary-light stroke-dark-primary-light"
                        : "fill-grey stroke-grey"
                    }
                  />
                ),
                tabPanel: "List",
              },
            ]}
            selectedTab={activitySelectedTab}
            setSelectedTab={setActivitySelectedTab}
          ></View>
        </div>
      </div>

    </>
  )
}

export default TopBar;
