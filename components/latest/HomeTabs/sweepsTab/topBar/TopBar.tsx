import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Info from "components/latest/info/Info";
import SearchBar from "components/latest/searchBar/SearchBar";
import Switch from "components/latest/switch/Switch";
import React, { FC, useState } from "react";
import SearchIcon from "public/icons/header/search.svg";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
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

interface SearchBarProps {
  width: string;
}
const CollectionSearchBar: FC<SearchBarProps> = ({ width }) => {
  return (
    <SearchBar
      placeholder="Search collections"
      className={`${width} dark:bg-dark-black-light bg-white-light`}
    />
  );
};

interface TopBarProps {
  rarity: any;
  setRarity: any;
  valueRange?: any;
  setRange: any;
}
const TopBar: FC<TopBarProps> = ({ rarity, setRarity, setRange }) => {

  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);
  const [selectedValue, setSelectedValue] = useState(dropdownOptions[0]?.label);

  const handleSearchButtonClick = () => {
    setIsSearchBarVisible(!isSearchBarVisible);
  };

  const filter = [
    { tabName: "All Time" },
    { tabName: "30d" },
    { tabName: "7d" },
    { tabName: "24h" },
    { tabName: "6h" },
    { tabName: "1h" },
    { tabName: "30m" },
    { tabName: "5m" },
    { tabName: "1m" },
  ];

  return (
    <>
      {isSearchBarVisible && (
        <div className="mt-3">
          <CollectionSearchBar width="w-auto" />
        </div>
      )}
      <div className="mt-4 flex justify-between items-center">
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="hidden sm:flex order-1">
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
          </div>

          <div className="order-3 lg:order-2">
            <div className="lg:hidden">
              <button
                type="button"
                className="p-2 flex rounded-md items-center cursor-pointer justify-between border border-light-black-01 dark:border-dark-black-01"
                onClick={handleSearchButtonClick}
              >
                <Image
                  src={SearchIcon}
                  height={20}
                  width={20}
                  className="h-5 w-6"
                  alt="logo"
                />
              </button>
            </div>
            <div className="hidden lg:flex">
              <CollectionSearchBar width="w-[271px]" />
            </div>
          </div>

        </div>
        <div className="flex items-center gap-3 xl:gap-5 w-full justify-end sm:w-auto">
          <div className="flex items-center gap-2">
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
          </div>
          <GraphFilter
            categories={filter}
            isLeftBorder={true}
            selectedTabRoundedStyle={false}
            onTabChange={(option: any) => {
              setRange(
                option?.tabName === "All Time" ? "all" : option?.tabName
              );
            }}
          />
        </div>
      </div>
    </>
  );
};

export default TopBar;
