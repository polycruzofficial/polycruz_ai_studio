import axios from "axios";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import ToolTip from "components/ToolTip";
import CustomTables from "components/ui/tables/CustomTables";
import { useBlockChain } from "context/BlockChainContext";
import { optimizeImage } from "hooks/optmizeImage";
import { convertToTimestamp, GetDate, GetFullDate } from "lib/date";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import FormatEth from "components/FormatEth";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const sortTab = [
  { label: "All", value: "all" },
  { label: "Transfer", value: "transfer" },
  { label: "Sale", value: "sale" },
  { label: "Ask", value: "ask" },
  { label: "Mint", value: "mint" },
  { label: "Bid", value: "bid" },
  { label: "Bid Cancel", value: "bid_cancel" },
  { label: "Ask Cancel", value: "ask_cancel" },
];

const AssetActivity = () => {
  const contractId = useParams();
  const { chainId } = useBlockChain();

  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState<any>([]);
  const [sortBy, setSoryBy] = useState<any>(sortTab[0].value);

  const getBaseURL = (chainId: any) => {
    switch (chainId) {
      case 1:
        return "https://api.reservoir.tools";
      case 137:
        return "https://api-polygon.reservoir.tools";
      case 56:
        return "https://api-bsc.reservoir.tools";
      case 11155111:
        return "https://api-sepolia.reservoir.tools";
      default:
        return "https://api-avalanche.reservoir.tools";
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!chainId || !contractId.assetId) return;

      const baseURL = getBaseURL(chainId);
      try {
        const response = await axios.get(
          `${baseURL}/tokens/${
            contractId.assetId
          }/activity/v5?sortBy=eventTimestamp&includeMetadata=true${
            sortBy !== "all" ? `&types=${sortBy}` : ""
          }`
        );
        setData(response?.data?.activities);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [chainId, contractId.assetId, sortBy]);

  const handleSelectChange = (value: any) => {
    const selectedOption = sortTab.find(
      (option: any) => option.value === value
    );

    setSoryBy(selectedOption?.value);
  };

  const columns = [
    {
      label: "",
      render: (row: any, index: number) => (
        <span className="flex items-center gap-2 justify-center"></span>
      ),
    },
    {
      label: "Type",
      css: "w-[40px]",
      render: (row: any) => (
        <div className=" flex justify-start gap-1">
          <Image
            // src={data?.order?.source?.icon}
            src={optimizeImage(row?.order?.source?.icon, 140)}
            alt="Domain"
            height={24}
            width={24}
          />
          <span> {row?.type}</span>
        </div>
      ),
    },
    {
      value: "fromAddress",
      label: `From Address`,
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <div className=" flex justify-end">
          <span>
            {row?.fromAddress?.slice(0, 6)}...{row?.fromAddress?.slice(-6)}
          </span>
        </div>
      ),
    },
    {
      value: "toAddress",
      label: `To Address`,
      render: (row: any) => (
        <div className=" flex justify-end">
          <span>
            {row?.toAddress?.slice(0, 6)}...{row?.toAddress?.slice(-6)}
          </span>
        </div>
      ),
    },
    {
      value: `price`,
      label: `Price`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className=" flex justify-end">
          {/* <span>{row?.price?.amount?.decimal}</span> */}
          <FormatEth
            amount={row?.price?.amount?.decimal}
            maximumFractionDigits={2}
          />
        </div>
      ),
    },
    {
      value: `timestamp`,
      label: `Time`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className=" flex justify-end">
          <span>{GetDate(row?.timestamp)}</span>
        </div>
      ),
    },
  ];
  return loading ? (
    "Loading"
  ) : (
    <div>
      <div>
        <Select onValueChange={handleSelectChange}>
          <div>
            <SelectTrigger className="p-[10px 12px 10px 9px] font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
              <SelectValue placeholder={sortTab[0].label} />
            </SelectTrigger>
            <SelectContent className="font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
              <SelectGroup>
                {sortTab?.map((option: any, index: number) => (
                  <SelectItem value={option?.value} key={index}>
                    <span className="flex items-center gap-2">
                      {option?.label}
                    </span>
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </div>
        </Select>
      </div>
      <CustomTables
        // isAsc={asc}
        // sortBy={sortBy}
        // setAsc={setAsc}
        // setSortBy={setSortBy}
        list={data}
        columns={columns}
        // offset={offset}
        // pageLength={pageLength}
        // rowSize={selectedTab === 0 ? "small" : ""}
        // header={<TopBar />}
      />
    </div>
  );
};

export default AssetActivity;
