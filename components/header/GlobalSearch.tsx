import axios from "axios";
import MobileSearch from "components/latest/searchBar/MobileSearch";
import SearchBar from "components/latest/searchBar/SearchBar";
import SearchPopover from "components/latest/searchPopover/SearchPopover";
import SearchPopupContent from "components/latest/searchPopupContent/SearchPopupContent";
import { useBlockChain } from "context/BlockChainContext";
import Image from "next/image";
import searchIcon from "public/icons/header/search.svg";
import React, { useEffect, useRef, useState } from "react";

const GlobalSearch = () => {
  const { chainId } = useBlockChain();
  const inputRef = useRef<HTMLInputElement>(null);
  const [search, setSearch] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [data, setData] = useState<any>([]);

  const openModal = () => {
    setIsSearchOpen(true);
  };

  const getBaseURL = (chainId: any) => {
    switch (chainId) {
      case 1:
        return "https://api.reservoir.tools";
      case 137:
        return "https://api-polygon.reservoir.tools";
      case 56:
        return "https://api-bsc.reservoir.tools";
      default:
        return "https://api-avalanche.reservoir.tools";
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const baseURL = getBaseURL(chainId);

      try {
        const res = await axios.get(
          `${baseURL}/collections/search/v1?chains=${chainId}&prefix=${search}`
        );

        setData(res?.data?.collections?.slice(0, 6));
      } catch (error) {
        console.error("Error fetching tokens data", error);
      }
    };

    if (search != "") fetchData();
  }, [chainId, search]);

  return (
    <div>
      <div className="hidden xl:flex">
        <SearchPopover
          data={data}
          PopupContent={SearchPopupContent}
          position="middle"
          inputRef={inputRef}
        >
          <SearchBar
            className="bg-white dark:bg-dark-secondary-dark w-screen max-w-[22rem]"
            placeholder={"Search by collection, NFT, and user"}
            inputRef={inputRef}
            hasSplash
            search={search}
            setSearch={setSearch}
          />
        </SearchPopover>
      </div>

      <div className="flex flex-column">
        <div className="flex xl:hidden">
          <button
            type="button"
            onClick={openModal}
            className="flex rounded-md items-center cursor-pointer shrink-0 relative"
          >
            <div className="w-6 h-6 px-[1.17px] pt-[0.92px] pb-[1.42px] flex-col justify-center items-center inline-flex">
              <Image
                src={searchIcon}
                height={25}
                width={25}
                alt="search icon"
              />
            </div>
          </button>
          <MobileSearch
            data={data}
            isSearchOpen={isSearchOpen}
            setIsSearchOpen={setIsSearchOpen}
            inputRef={inputRef}
            search={search}
            setSearch={setSearch}
          />
        </div>
      </div>
    </div>
  );
};

export default GlobalSearch;
