import React, { useState } from "react";
import ConnectWalletMsg from "components/latest/connectWalletMsg/ConnectWalletMsg";
import TopBar from "./topBar/TopBar";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import ItemImg from "assets/images/Items.png";
import CollectionImg from "assets/images/Collection.png";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { CheckBadgeIcon } from "@heroicons/react/20/solid";

const pageLimit = [
  { label: '10' },
  { label: '20' },
  { label: '50' },
];

const SweepsTab = () => {

  const [isWalletConnect, setIsWalletConnect] = useState(true);
  const [range, setRange] = useState<string>("24h");
  const [sortBy, setSortBy] = useState<string>("price");
  const [offset, setOffset] = useState<number>(0);
  const [data, setData] = useState<any>([]);
  const [rarity, setRarity] = useState(false);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [totalPage, setTotalPage] = useState(data.length / pageLength);

  const rowData = [
    {
      collection: {
        title: 'CryptoPunks',
        collectionImg: ItemImg
      },
      Item: '13',
      total_price: {
        value: 2.06,
        sweep: 1
      },
      avg_price: '0.00',
      sweepers: '1',
      floor_price: {
        price: '0.00',
        value: 1.89
      },
      market: [{ img: ItemImg }],
    },
    {
      collection: {
        title: 'Bored Ape Yacht Club',
        collectionImg: ItemImg
      },
      Item: '13',
      total_price: {
        value: 2.06,
        sweep: 1
      },
      avg_price: '0.00',
      sweepers: '1',
      floor_price: {
        price: '0.00',
        value: 1.89
      },
      market: [{ img: ItemImg }, { img: CollectionImg }],
    },
  ];

  const columns = [
    {
      label: "",
      render: (row: any, index: number) => (
        <span className="flex items-center gap-2 justify-center min-w-[30px]">
          <AddToWatchList height={4} weight={4} />
          {offset * pageLength + index + 1}
        </span>
      ),
    },
    {
      label: "Collection",
      css: "min-w-[200px]",
      render: (row: any) => {
        return <div className="flex items-center gap-5">
          {
            row?.collection ?
              <div className='flex items-center gap-1'>
                <div className="flex items-center gap-3">
                  <img src={row?.collection?.collectionImg?.src} alt="GucciGail" className='w-7 h-7 rounded-full' />
                  <span className="truncate max-w-[8.5rem]">{row?.collection?.title}</span>
                </div>
                <CheckBadgeIcon className="h-4 w-4 text-light-primary-light dark:text-dark-primary-light ml-1" />
              </div>
              :
              <span>-</span>
          }
        </div>;
      },
    },
    {
      label: "Item",
      value: "item",
      render: (row: any) => {
        return row?.Item ?
          <span className="flex justify-end items-center">
            {row?.Item}
          </span>
          :
          <span>-</span>
      },
    },
    {
      label: `Total Price`,
      value: "total_price",
      render: (row: any) => (
        <div className="flex flex-col justify-center items-end">
          <span className="flex justify-end items-center">
            {row?.total_price?.value}
            <EthIcon className="fill-grey w-3 h-3" />
          </span>
          <p className="text-xs font-medium text-light-grey">
            {row?.total_price?.sweep} sweep
          </p>
        </div>
      ),
    },
    {
      label: `Avg Price`,
      value: `avg_price`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => {
        return row?.avg_price ?
          <span className="flex justify-end items-center">
            {row?.avg_price}
            <EthIcon className="fill-grey w-3 h-3" />
          </span>
          :
          <span>-</span>
      },
    },
    {
      label: "Sweepers",
      value: "sweepers",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => {
        return <span>{row?.sweepers || '-'}</span>;
      },
    },
    {
      label: `Floor Price`,
      value: "floor_price",
      render: (row: any) => (
        <div className="flex flex-col justify-center items-end">
          <span className="flex justify-end items-center">
            {row?.floor_price?.price}
            <EthIcon className="fill-grey w-3 h-3" />
          </span>
          <p className="text-xs font-medium text-light-grey">
            +{row?.floor_price?.value}%
          </p>
        </div>
      ),
    },
    {
      label: `Market`,
      // value: "market",
      render: (row: any) => {
        return (
          <div className="flex justify-end items-center">
            <div className="flex -space-x-2 overflow-hidden">
              {row?.market?.length > 0 &&
                row?.market?.map((data: any, index: any) => {
                  return (
                    <img
                      key={index}
                      className="inline-block h-6 w-6 rounded-full"
                      src={data?.img?.src}
                      alt="action"
                    />
                  );
                })}
            </div>
          </div>
        )
      },
    },
  ];

  return (
    <>
      {
        isWalletConnect ?
          <div className="p-5">
            <p className="text-3xl font-semibold text-black dark:text-white">My Sweeps</p>
            <p className="mt-3 text-sm text-grey">NFT Collections that sweeps you are following.</p>
            <CustomTables
              sortBy={sortBy}
              setSortBy={setSortBy}
              list={rowData}
              columns={columns}
              offset={offset}
              pageLength={pageLength}
              header={
                <TopBar
                  rarity={rarity}
                  setRarity={setRarity}
                  setRange={setRange}
                // setValue={(v: string) => {
                //     setRange(v !== "all" ? v : "");
                //     setRangeView(v);
                // }}
                />
              }
              pagination={
                <Pagination
                  offset={offset}
                  setOffset={setOffset}
                  pageLength={pageLength}
                  setPageLength={setPageLength}
                  pageLimit={pageLimit}
                  totalPage={totalPage}
                />
              }
            />
          </div>
          :
          <ConnectWalletMsg title="Connect your wallet" />
      }
    </>
  )
};

export default SweepsTab;
