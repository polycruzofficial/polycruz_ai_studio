import React, { FC } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { ArrowUpRightIcon, CheckBadgeIcon } from "@heroicons/react/20/solid";
import CollectionImg from "assets/images/Collection.png";
import EthIcon from "../../Icon/crypto-icon/EthIcon";
import Link from "next/link";
import Image from "next/image";
import { optimizeImage } from "hooks/optmizeImage";
import FormatEth from "components/FormatEth";

interface CollectionItem {
  name: string;
  description?: string;
  to: string;
  img: any;
}

const collection: CollectionItem[] = [
  {
    name: "CryptoPunks",
    to: "##",
    img: CollectionImg,
  },
  {
    name: "CryptoPunksCryptoPunks",
    to: "##",
    img: CollectionImg,
  },
  {
    name: "Worst Side",
    description: "Keep track of your growth",
    to: "##",
    img: CollectionImg,
  },
  {
    name: "Magical Editions",
    description: "Keep track of your growth",
    to: "##",
    img: CollectionImg,
  },
];

interface SearchChipItem {
  name: string;
}

const SearchChip: SearchChipItem[] = [
  {
    name: "Axie Infinity",
  },
  {
    name: "Azuki",
  },
  {
    name: "Cool Cats",
  },
  {
    name: "CryptoPunks",
  },
  {
    name: "Doodles",
  },
  {
    name: "Loot",
  },
  {
    name: "Meebits",
  },
];

type SearchPopoverProps = {
  data: any;
};

const SearchPopupContent: FC<SearchPopoverProps> = ({ data }) => {
  return (
    <div className="w-full">
      <Swiper className="overflow-x p-3" slidesPerView={3.2} spaceBetween={10}>
        {SearchChip?.map((chip, index) => (
          <SwiperSlide
            className="flex group py-1 px-2 w-fit items-center rounded-md cursor-pointer
                             bg-light-black-01 hover:bg-dark-primary-light dark:bg-dark-black-01 dark:hover:bg-dark-primary-light"
            key={index}
          >
            <ArrowUpRightIcon className="h-6 w-6 text-light-grey group-hover:text-white dark:group-hover:text-black" />
            <span className="text-xs font-medium w-max text-black group-hover:text-white dark:text-white dark:group-hover:text-black">
              {chip?.name}
            </span>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="flex items-center justify-between mt-0 px-3 py-4 border-b-2 border-light-black-01 dark:border-dark-black-01 ">
        <div className="flex w-[23rem] items-center justify-between">
          <p className="font-medium text-sm text-grey flex">🔥 Trending Search</p>
          <p className="font-medium text-sm text-grey flex">Floor</p>
        </div>
        <p className="text-grey text-sm font-normal">Floor</p>
      </div>
      <div className="">
        {data?.map((item: any, index: number) => (
          <Link
            key={index}
            href={`/trendingCollections/item/${item.id}`}
            className="w-[25rem] flex p-2 transition duration-150 ease-in-out hover:bg-light-black-01 dark:hover:bg-dark-black-01"
          >
            <div className="w-full flex items-center">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center text-white sm:h-12 sm:w-12">
                <img
                  src={optimizeImage(item?.image, 140)}
                  alt="GucciGail"
                  className="w-7 h-7 rounded-full"
                />
              </div>
              <div className="flex w-full items-center justify-between">
                <div className="items-center">
                  <div className="flex items-center font-medium dark:text-white-light">
                    <span className="truncate text-sm" title={item?.name}>
                      {item?.name?.toString().length >= 10
                        ? `${item?.name.slice(0, 23)}...`
                        : item?.name}
                    </span>
                    <span>
                      <CheckBadgeIcon className="h-4 w-4 text-light-primary-light dark:text-dark-primary-light ml-1" />
                    </span>
                  </div>
                  <p className="text-sm dark:text-grey text-grey">
                    {/* {item?.allTimeVolume?.toFixed(2)} */}
                    <FormatEth
                      amount={item?.allTimeVolume}
                      maximumFractionDigits={2  }
                    />
                  </p>
                </div>

                <div className="flex flex-col items-end justify-center">
                  <FormatEth
                    amount={item?.floorAskPrice}
                    maximumFractionDigits={4}
                  />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SearchPopupContent;
