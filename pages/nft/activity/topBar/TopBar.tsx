import React, { useRef, useState } from "react";
import SearchPopover from "components/latest/searchPopover/SearchPopover";
import SearchBar from "components/latest/searchBar/SearchBar";
import CollectionPopupContent from "./CollectionPopupContent";
import BarFilterIcon from "components/Icon/BarFilterIcon";
import liveData from 'assets/images/gif/live.gif';
import Image from "next/image";
import Filter from "components/latest/Filter/Filter";

interface ChipItem {
  label: string;
  text: string;
}

const TopBar: React.FC = ({ }) => {

  const inputRef = useRef<HTMLInputElement>(null);
  const [chips, setChips] = useState<ChipItem[]>([
    {
      label: 'Event',
      text: 'Sale'
    },
    {
      label: 'Event',
      text: 'List'
    },
    {
      label: 'Event',
      text: 'Transfer'
    },
    {
      label: 'Event',
      text: 'Mint'
    },
  ]);

  return (
    <div className="flex flex-col md:flex-row justify-between w-full md:gap-3 flex-wrap">

      {/* search */}
      <div className="w-full md:w-fit mb-3 md:mb-0 flex gap-3">
        <button
          type="button"
          className="p-2 h-fit flex rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light"
        >
          <BarFilterIcon
            className={`w-5 h-5 hover:fill-dark-primary-light fill-grey`}
          />
        </button>
        <div className="relative">
          <SearchPopover PopupContent={CollectionPopupContent} inputRef={inputRef} position="left">
            <SearchBar
              className="w-full xs:w-96 dark:bg-dark-black-light bg-white-light"
              placeholder="Search for items"
              inputRef={inputRef}
            />
          </SearchPopover>
        </div>
        <div className="flex items-center gap-2">
          <Image className="w-5 h-5" alt="Live-data" src={liveData} />
          <div className="text-xs font-medium leading-none text-grey">LIVE VIEW</div>
        </div>
      </div>

      <div className="flex">
        <Filter chips={chips} setChips={setChips} />
      </div>
    </div>
  )
}

export default TopBar;
