import Image from "next/image";
import { FC, RefObject } from "react";
import Search from "../../../assets/icons/search.svg";

type SearchBarProps = {
  placeholder: string;
  inputRef?: RefObject<HTMLInputElement>;
  hasSplash?: boolean;
  className?: string;
  search?: any;
  setSearch?: any;
};

const SearchBar: FC<SearchBarProps> = ({
  placeholder,
  inputRef,
  hasSplash,
  className,
  search,
  setSearch,
}) => {

  
  const handleSearch = (e: any) => {
    setSearch(e.target.value);
  };

  return (
    <div
      className={`h-10 p-2 relative flex justify-between items-center rounded-lg border border-light-black-01 dark:border-dark-black-01 ${className}`}
      aria-expanded="false"
    >
      <div className="relative flex justify-between items-center">
        <Image alt="search" width="18" height="18" src={Search} />
      </div>
      <input
        ref={inputRef}
        className="flex-1 bg-transparent focus:outline-none text-sm text-grey border-0 focus:border-0 focus:bg-transparent focus:ring-0"
        type="search"
        placeholder={placeholder}
        value={search}
        onChange={handleSearch}
      />
      {hasSplash && (
        <div className="hidden md:flex items-center justify-center w-[30px] h-[30px] text-xs absolute right-0 mr-2 rounded-lg bg-light-black-light dark:bg-dark-black-light text-grey">
          /
        </div>
      )}
    </div>
  );
};

export default SearchBar;
