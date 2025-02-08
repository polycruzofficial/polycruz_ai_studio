import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import BarFilterIcon from "components/Icon/BarFilterIcon";
import BNBChainIcon from "components/Icon/crypto-icon/BNBChainIcon";
import BNBChain from "components/Icon/crypto-icon/BNB_chain";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import Ethereum from "components/Icon/crypto-icon/Ethereum";
import Polygon from "components/Icon/crypto-icon/Polygon";
import PolygonIcon from "components/Icon/crypto-icon/PolygonIcon";
import Info from "components/latest/info/Info";
import LinkBtn from "components/latest/linkBtn/LinkBtn";
import SearchBar from "components/latest/searchBar/SearchBar";
import Switch from "components/latest/switch/Switch";
import React, { FC, useState } from "react";
import Search from "../../../../../assets/icons/search.svg";
import GraphFilter from "../../GraphFilter";
import Image from "next/image";

const dropdownOptions = [
  { label: "Top Floor" },
  { label: "Highest Floor Change" },
  { label: "Highest Offer" },
  { label: "Top Volume" },
  { label: "Highest Volume Change" },
  { label: "Top Sales" },
  { label: "Highest Sales Change" },
  { label: "Most Owners" },
];

// const options = [
//   {
//     label: "Ethereum",
//     icon: (
//       <Ethereum
//         backgroundClass="dark:fill-dark-black-light fill-light-black-light"
//         iconClass="fill-light-primary-light dark:fill-dark-primary-light"
//         className="w-7 h-7"
//       />
//     ),
//     labelIcon: <EthIcon className="fill-grey w-5 h-5" />,
//   },
//   {
//     label: "Solana",
//     icon: (
//       <Ethereum
//         backgroundClass="dark:fill-dark-black-light fill-light-black-light"
//         iconClass="fill-light-primary-light dark:fill-dark-primary-light"
//         className="w-7 h-7"
//       />
//     ),
//     labelIcon: <EthIcon className="fill-grey w-5 h-5" />,
//   },
//   {
//     label: "Avalanche",
//     icon: (
//       <Ethereum
//         backgroundClass="dark:fill-dark-black-light fill-light-black-light"
//         iconClass="fill-light-primary-light dark:fill-dark-primary-light"
//         className="w-7 h-7"
//       />
//     ),
//     labelIcon: <EthIcon className="fill-grey w-5 h-5" />,
//   },
//   {
//     label: "Polygon - Matic",
//     icon: (
//       <Polygon
//         backgroundClass="dark:bg-dark-black-light bg-light-black-light w-7 h-7"
//         iconClass="fill-light-primary-light dark:fill-dark-primary-light"
//       />
//     ),
//     labelIcon: <PolygonIcon className="fill-grey w-4 h-4" />,
//   },
//   {
//     label: "BNB Chain",
//     icon: (
//       <BNBChain
//         backgroundClass="dark:fill-dark-black-light fill-light-black-light"
//         iconClass="fill-light-primary-light dark:fill-dark-primary-light"
//         className="w-7 h-7"
//       />
//     ),
//     labelIcon: <BNBChainIcon className="fill-grey w-6 h-6" />,
//   },
// ];

interface SearchBarProps {
  width: string;
  // search:any
  // setSearch:any
}

interface TopBarProps {
  rarity: any;
  setRarity: any;
  range: any;
  setRange: any;
  setSelectedCrypto: any;
  selectedCrypto: any;
  minValue?: any;
  setMinValue?: any;
  maxValue?: any;
  setMaxValue?: any;
  setIsFiltered?: any;
  // search:any
  // setSearch:any
}

const TopBar: FC<TopBarProps> = ({
  rarity,
  setRarity,
  range,
  setRange,
  setSelectedCrypto,
  selectedCrypto,
  minValue,
  setMinValue,
  maxValue,
  setMaxValue,
  setIsFiltered,
  // search,
  // setSearch
}) => {
  const [isInputFocused, setIsInputFocused] = useState(false);
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const [selectedValue, setSelectedValue] = useState(dropdownOptions[0]?.label);

  const CollectionSearchBar: FC<SearchBarProps> = ({ width }) => {
    return (
      <SearchBar
        placeholder="Search collections"
        className={`${width} dark:bg-dark-black-light bg-white-light`}
        // search={search} setSearch={setSearch}
      />
    );
  };

  const handleSearchButtonClick = () => {
    setIsSearchBarVisible(!isSearchBarVisible);
  };

  const filter = [
    { tabName: "5m" },
    { tabName: "10m" },
    { tabName: "30m" },
    { tabName: "1h" },
    { tabName: "6h" },
    { tabName: "24h" },
    { tabName: "7d" },
    { tabName: "30d" },
  ];

  const cryptoTabsData = [{ tabName: "volume" }, { tabName: "sales" }];

  const handleFocus = () => {
    setIsInputFocused(true);
  };

  const handleMinMax = () => {
    setIsFiltered((prev: any) => !prev);
  };

  return (
    <>
      {isSearchBarVisible && (
        <div className="mt-3">
          <CollectionSearchBar
            width="w-auto"
            // search={search} setSearch={setSearch}
          />
        </div>
      )}
      <div className="mt-4 flex justify-between items-center">
        <div className="flex gap-3 w-full sm:w-auto">
          {/* <div className="hidden sm:flex order-1">
            <Select
              defaultValue={selectedValue}
              onValueChange={setSelectedValue}
            >
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {dropdownOptions?.map((option, index) => (
                    <SelectItem value={option?.label} key={index}>
                      {option?.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          </div> */}

          {/* <div className="order-3 lg:order-2">
            <div className="flex lg:hidden">
              <button
                type="button"
                className="p-2 flex rounded-md items-center cursor-pointer justify-between border border-light-black-01 dark:border-dark-black-01"
                onClick={handleSearchButtonClick}
              >
                <Image
                  src={Search}
                  height={20}
                  width={20}
                  className="h-5 w-6"
                  alt="search"
                />
              </button>
            </div>
            <div className="hidden lg:flex">
              <CollectionSearchBar
                width="w-[271px]"
                //  search={search} setSearch={setSearch}
              />
            </div>
          </div> */}

          <div className="order-2 lg:order-3">
            <Select>
              <div>
                <SelectTrigger>
                  <BarFilterIcon
                    className={`w-5 h-5 mr-2 hover:fill-dark-primary-light fill-grey }`}
                  />
                  <SelectValue placeholder="Floor Price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <div className="p-2 gap-3 flex">
                      <input
                        type="text"
                        placeholder="Min"
                        name="min"
                        className={`w-16 h-10 pl-3 text-sm bg-light-black-light dark:bg-dark-black-light rounded-lg border border-light-black-01 dark:border-dark-black-01 text-grey focus:ring-offset-transparent focus:outline-dark-primary-light`}
                        value={minValue}
                        onChange={(e) => setMinValue(e.target.value)}
                      />
                      <input
                        type="text"
                        placeholder="Max"
                        name="max"
                        className={`w-16 h-10 pl-3 text-sm bg-light-black-light dark:bg-dark-black-light rounded-lg border border-light-black-01 dark:border-dark-black-01 text-grey focus:ring-offset-transparent focus:outline-dark-primary-light`}
                        value={maxValue}
                        onChange={(e) => setMaxValue(e.target.value)}
                      />

                      {/* <div className="flex justify-between items-center gap-2">
                        <div className="flex gap-3 ml-auto">
                          <Select>
                            <SelectTrigger className="border-none">
                              <EthIcon className="fill-grey w-5 h-5" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectGroup>
                                {options?.map((option, index) => (
                                  <SelectItem value={option?.label} key={index}>
                                    <span className="flex items-center gap-2">
                                      {option?.icon}
                                      {option?.label}
                                    </span>
                                  </SelectItem>
                                ))}
                              </SelectGroup>
                            </SelectContent>
                          </Select>
                        </div>
                      </div> */}
                      <div className="flex justify-between items-center gap-2">
                        <div className="flex justify-between items-center">
                          {isInputFocused && (
                            <LinkBtn
                              text="Clear"
                              className="text-light-primary-light dark:text-dark-primary-light text-sm"
                              // onClick={() => { setIsFloorPriceOpen(false); setIsInputFocused(false); }}
                            />
                          )}
                          <div className="flex gap-3 ml-auto">
                            <Button
                              className=" bg-light-primary-light dark:bg-dark-primary-light dark:text-light-light-text text-white group-hover:bg-primary dark:group-hover:text-white group-hover:text-black"
                              onClick={handleMinMax}
                            >
                              Apply
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SelectGroup>

                  {/* <SelectGroup>
                    {options?.map((option) => (
                      <SelectItem value={option?.label}>
                        <span className="flex items-center gap-2">
                          {option?.icon}
                          {option?.label}
                        </span>
                      </SelectItem>
                    ))}
                  </SelectGroup> */}
                </SelectContent>
              </div>
            </Select>
          </div>
        </div>
        <div className="flex items-center gap-3 xl:gap-5 w-full justify-end sm:w-auto">
          {/* <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              <span className="text-grey text-sm">Rarity</span>
              <Info height={4} weight={4} isTooltip={true} />
            </div>
            <Switch
              enabled={rarity}
              onChange={(v: any) => setRarity((e: any) => !e)}
              disabled={false}
              icon={""}
              large={false}
            />
          </div> */}
          <GraphFilter
            categories={cryptoTabsData}
            shouldApplyBorder={true}
            selectedTabRoundedStyle={false}
            onTabChange={(option: any) => {
              setSelectedCrypto(option.tabName);
            }}
            placeholder={cryptoTabsData[0]?.tabName}
            defaultValue={selectedCrypto}
            setSelectedValue={(option: any) => {
              setSelectedCrypto(option.tabName);
            }}
          />
          <GraphFilter
            categories={filter}
            isLeftBorder={true}
            selectedTabRoundedStyle={false}
            onTabChange={(option: any) => {
              setRange(
                option?.tabName === "All Time" ? "all" : option?.tabName
              );
            }}
            setSelectedValue={(value: any) => {
              setRange(value === "All Time" ? "all" : value);
            }}
            defaultValue={range}
            // setSelectedValue={setRange}
            // selectedValue={selectedValue}
          />
        </div>
      </div>
    </>
  );
};

export default TopBar;
