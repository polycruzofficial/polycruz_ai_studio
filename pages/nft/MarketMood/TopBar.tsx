import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import React, { FC } from "react";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";

interface TopBarProps {
  rarity: any;
  setRarity: any;
  range: any;
  setRange: any;
  setSelectedCrypto: any;
  selectedCrypto: any;
}

const TopBar: FC<TopBarProps> = ({
  rarity,
  setRarity,
  range,
  setRange,
  setSelectedCrypto,
  selectedCrypto,
}) => {
  const filter = [
    { tabName: "15m" },
    { tabName: "30m" },
    { tabName: "24h" },
    { tabName: "7d" },
    { tabName: "30d" },
    { tabName: "90d" },
    { tabName: "All Time" },
  ];

  const cryptoTabsData = [{ tabName: "usd" }, { tabName: "eth" }];

  return (
    <>
      <div className="mt-4 flex justify-between items-center">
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
