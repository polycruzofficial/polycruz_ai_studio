import FormatEth from "components/FormatEth";
import ToolTip from "components/ToolTip";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import Switch from "components/latest/switch/Switch";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import { negativeViewNumber, toFixedValue } from "lib/numbers";
// import api from "pages/api/api";
import { useEffect, useState } from "react";
import { ProgressBar } from "@tremor/react";
import { CheckBadgeIcon } from "@heroicons/react/20/solid";
import CollectionImg from "assets/images/Collection.png";
import ItemImg from "assets/images/Items.png";
import FrameIcon from "components/Icon/FrameIcon";
import axios from "axios";
import {
  BITCRUNCH_API_KEY,
  NFT_GO_API_KEY,
  NFT_SCAN_API_KEY,
} from "hooks/constants";
import tick from "assets/icons/tick.svg";
import Image from "next/image";
import PercentView from "components/ui/PercentView";
import { useBlockChain } from "context/BlockChainContext";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type Props = {};

const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  { tabName: "3M" },
  { tabName: "1y" },
  { tabName: "All Time" },
];
const sortByFilter = [
  { label: "Volume", value: "volume" },
  { label: "Sale", value: "sale_num" },
  { label: "Trader", value: "trader_num" },
  { label: "Buyer", value: "buyer_num" },
  { label: "Seller", value: "seller_num" },
];
const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const TopMarketplace = (props: Props) => {
  const { chainId, chainCurrency } = useBlockChain();

  const [offset, setOffset] = useState<number>(0);
  const [data, setData] = useState<any>([]);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [asc, setAsc] = useState(false);
  const [ascOrder, setAscOrder] = useState<string>("");
  const [sortFilter, setSortFilter] = useState<any>(sortByFilter[0]?.value);
  const [range, setRange] = useState<string>("24h");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `/api/nft-go/eth/v1/market/rank/marketplaces/${range}?sort_by=${sortFilter}&asc=false&offset=${offset}&limit=${pageLength}&exclude_wash_trading=false`
        );
        setData(response?.data?.marketplaces_info);
        setLoading(false);
      } catch (error) {
        console.log("Error :", error);
      }
    };

    fetchData();
  }, [chainId, chainCurrency, range, offset, pageLength, sortFilter]);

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
      value: "name",
      label: "Collection Name",
      css: "min-w-[200px]",
      render: (row: any, index: number) => {
        return (
          <div
            className="min-w-[140px] gap-2 flex items-center cursor-pointer"
            onClick={() => window.open(row?.marketplace_offcial_site_url)}
          >
            <div className="flex items-center gap-1">
              <div className="flex items-center gap-2">
                <img
                  src={row?.marketplace_icon_url}
                  alt="imag"
                  className="w-7 h-7 rounded-full"
                />
                <span className="truncate max-w-[8.5rem]">
                  {row?.marketplace_name}
                </span>
                {row?.marketplace_name && (
                  <Image height={14} width={14} src={tick} alt="img" />
                )}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      value: "volume_eth",
      label: `Volume(${range.toUpperCase()})`,
      css: "justify-end",
      description:
        "The total volume of NFT sales in the marketplace over the selected time range.",
      render: (row: any, index: number) => (
        <div className="min-w-[120px]  flex-1 flex flex-col items-end justify-center">
          {/* ${(+row?.metric_values?.volume?.value)?.toFixed(2)} */}
          <FormatEth amount={row?.volume_eth} maximumFractionDigits={2} />
        </div>
      ),
    },
    {
      value: "volume_usd",
      label: `Volume(${range.toUpperCase()})`,
      css: "justify-end",
      description:
        "The total volume of NFT sales in the marketplace over the selected time range.",
      render: (row: any, index: number) => (
        <div className="min-w-[120px]  flex-1 flex flex-col items-end justify-center">
          {negativeViewNumber(row?.volume_usd, true)}
        </div>
      ),
    },
    {
      value: "sale_num",
      label: `Sales(${range.toUpperCase()})`,
      description:
        "The number of sales in the marketplace over the selected time range.",
      render: (row: any, index: number) => (
        <div className="flex-1 flex flex-col items-end justify-center">
          {row?.sale_num?.toLocaleString()}
        </div>
      ),
    },
    {
      value: "trader_num",
      label: `Traders(${range.toUpperCase()})`,
      description:
        "The number of Wallets in the marketplace over the selected time range.",
      render: (row: any, index: number) => (
        <div className="flex-1 flex flex-col items-end justify-center">
          {row?.trader_num?.toLocaleString()}
        </div>
      ),
    },
    {
      value: "buyer_num",
      label: `Buyers(${range.toUpperCase()})`,
      description:
        "The number of Gas Spent in the marketplace over the selected time range.",
      render: (row: any, index: number) => (
        <div className="flex-1 flex flex-col items-end justify-center">
          {row?.buyer_num?.toLocaleString()}
        </div>
      ),
    },
    {
      value: "seller_num",
      label: `Sellers(${range.toUpperCase()})`,
      description:
        "The number of Gas Spent in the marketplace over the selected time range.",
      render: (row: any, index: number) => (
        <div className="flex-1 flex flex-col items-end justify-center">
          {row?.seller_num?.toLocaleString()}
        </div>
      ),
    },
    {
      value: "",
      label: `Fee rates(${range.toUpperCase()})`,
      description:
        "The number of Gas Spent in the marketplace over the selected time range.",
      render: (row: any, index: number) => (
        <div className="flex-1 flex flex-col items-end justify-center">
          {row?.fee_rates?.[0]
            ? `${row?.fee_rates?.[0]?.max_value?.toFixed(2)}%`
            : "-"}
        </div>
      ),
    },
  ];

  const handleSelectChange = (value: any) => {
    const selectedOption = sortByFilter.find(
      (option: any) => option.value === value
    );

    setSortFilter(selectedOption?.value);
  };

  const totalPage = Math.ceil(data.total / pageLength);

  return (
    <div className="p-2 pt-4 sm:p-5">
      {loading ? (
        "Loading"
      ) : (
        <CustomTables
          isAsc={asc}
          columns={columns}
          setAsc={setAsc}
          list={data}
          sortBy={ascOrder}
          setSortBy={setAscOrder}
          header={
            <div className="flex flex-col md:flex-row pb-4 justify-between">
              <div className="flex flex-col items-start">
                <span className="text-2xl font-semibold leading-9 dark:text-white">
                  Top Marketplace
                </span>
                <span className="text-grey text-sm">
                  The ranking of top marketplaces by various indicators.
                </span>
              </div>

              <div className="flex gap-4 mt-4 justify-end">
                <Select onValueChange={handleSelectChange}>
                  <div>
                    <SelectTrigger className="p-[10px 12px 10px 9px] font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
                      <SelectValue placeholder={sortByFilter[0].label} />
                    </SelectTrigger>
                    <SelectContent className="font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light">
                      <SelectGroup>
                        {sortByFilter?.map((option: any, index: number) => (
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
                <div className="flex items-center gap-5 flex-wrap">
                  <GraphFilter
                    categories={filter}
                    isLeftBorder={true} // If code is not commented then value is true else false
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
                  />
                </div>
              </div>
            </div>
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
      )}
    </div>
  );
};

export default TopMarketplace;
