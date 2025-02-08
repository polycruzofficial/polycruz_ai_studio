import SearchBar from "components/latest/searchBar/SearchBar";
import React, { FC, useState } from "react";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";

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
  range: any;
  setRange: any;
  selectedType: any;
  setSelectedType: any;
}
const TopBar: FC<TopBarProps> = ({
  rarity,
  setRarity,
  range,
  setRange,
  selectedType,
  setSelectedType,
}) => {
  const [isSearchBarVisible, setIsSearchBarVisible] = useState(false);

  const handleSearchButtonClick = () => {
    setIsSearchBarVisible(!isSearchBarVisible);
  };

  const filter = [
    { tabName: "5m" },
    { tabName: "10m" },
    { tabName: "30m" },
    { tabName: "1h" },
    { tabName: "2h" },
    { tabName: "6h" },
    { tabName: "24h" },
  ];

  const cryptoTabsData = [
    { tabName: "any" },
    { tabName: "free" },
    { tabName: "paid" },
  ];

  return (
    <>
      {isSearchBarVisible && (
        <div className="mt-3">
          <CollectionSearchBar width="w-auto" />
        </div>
      )}
      <div className="mt-4 flex justify-end items-center">
        <div className="flex items-center gap-3 xl:gap-5 w-full justify-end sm:w-auto ">
          {/* <GraphFilter
            categories={cryptoTabsData}
            shouldApplyBorder={true}
            selectedTabRoundedStyle={false}
            onTabChange={(option: any) => {
              setSelectedType(option.tabName);
            }}
            placeholder={cryptoTabsData[0]?.tabName}
            defaultValue={selectedType}
            setSelectedValue={(option: any) => {
              setSelectedType(option.tabName);
            }}
          /> */}
          <GraphFilter
            categories={filter}
            isLeftBorder={true}
            selectedTabRoundedStyle={false}
            onTabChange={(option: any) => {
              // setRange(option?.tabName !== "all" ? option?.tabName : "");
              setRange(
                option?.tabName === "All Time" ? "all" : option?.tabName
              );
            }}
            setSelectedValue={(value: any) => {
              setRange(value === "All Time" ? "all" : value);
            }}
            defaultValue={range}
          />
        </div>
      </div>
    </>
  );
};

export default TopBar;
