import FormatEth from "components/FormatEth";
import ToolTip from "components/ToolTip";
import LinkBtn from "components/latest/linkBtn/LinkBtn";
import PercentView from "components/ui/PercentView";
import CustomTables from "components/ui/tables/CustomTables";
import { optimizeImage } from "hooks/optmizeImage";
import api from "pages/api/api";
import { useEffect, useState } from "react";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { CheckBadgeIcon } from "@heroicons/react/20/solid";
import Link from "next/link";
import Pagination from "components/ui/tables/Pagination";
import axios from "axios";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import { Typography } from "@mui/material";
import { headers } from "next/headers";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import { useBlockChain } from "context/BlockChainContext";
import { negativeViewNumber } from "lib/numbers";

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  // { tabName: "90d" },
  { tabName: "All Time" },
];

const WhaleMint = () => {
  const { chainId, chainCurrency } = useBlockChain();

  const [tableData, setTableData] = useState([]);
  const [offset, setOffset] = useState(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [asc, setAsc] = useState(false);
  const [range, setRange] = useState("24h");
  const [sortBy, setSortBy] = useState<string>("marketcap");
  const [rarity, setRarity] = useState(false);
  const [totalPage, setTotalPage] = useState(tableData.length / pageLength);
  // const [selectedCrypto, setSelectedCrypto] = useState("volume");
  const [loading, setLoading] = useState(true);

  // const [search, setSearch] = useState('')
  // const [searchData, setSearchData] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allTimeResponse] = await Promise.all([
          axios.get<any>(
            `/api/unleash/collections/whales?currency=${chainCurrency}&blockchain=${chainId}&metrics=buy_whales&metrics=sell_whales&sort_by=sell_volume&sort_order=desc&time_range=${range}&offset=0`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          ),
        ]);

        setTotalPage(
          Math.ceil(allTimeResponse?.data?.collections.length / pageLength)
        );
        setTableData(allTimeResponse?.data?.collections);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [range, sortBy, rarity, asc, offset, pageLength, chainId, chainCurrency]);

  const columnsData = [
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
      // value: "name",
      css: "min-w-[200px]",
      render: (row: any) => (
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-3">
            <img
              src={row?.metadata?.thumbnail_url}
              width={140}
              className="w-7 h-7 rounded-full"
              alt={row?.metadata?.name}
            />
            <span className="truncate max-w-[8.5rem]">
              {row?.metadata?.name}
            </span>
          </div>
          {row?.metadata?.name != "NA" && (
            <Image height={14} width={14} src={tick} alt="img" />
          )}
        </div>
      ),
    },
    {
      value: `contarct`,
      label: `Contarct Adderess`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>
            <ToolTip
              showText={row?.metadata?.contract_address}
              className="min-w-[120px] flex-1 flex flex-col items-end justify-center"
            >
              <p>
                {row?.metadata?.contract_address?.slice(0, 4)}...
                {row?.metadata?.contract_address?.slice(-4)}
              </p>
            </ToolTip>
          </span>
        </div>
      ),
    },
    {
      value: `whale_buyer`,
      label: `Whale Buyer`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>{row?.metric_values?.buy_whales?.value}</span>
        </div>
      ),
    },
    {
      value: `whale_seller`,
      label: `Whale Seller`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>{row?.metric_values?.sell_whales?.value}</span>
        </div>
      ),
    },
    {
      value: `total_supply`,
      label: `Total Supply`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>{negativeViewNumber(row?.metadata?.nft_count, false)}</span>
        </div>
      ),
    },
    {
      value: `category`,
      label: `Category`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>{row?.metadata?.category}</span>
        </div>
      ),
    },
    {
      value: `created_at`,
      label: `Created`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <span>{row?.metadata?.contract_created_date}</span>
        </div>
      ),
    },
  ];

  // const handleSearch = (e:any) => {
  //   setSearch(e.target.value)
  // }

  return (
    <div className="p-2 pt-4 sm:p-5">
      <p className="text-[26px] font-semibold">Whale Buyer & Seller</p>
      {loading ? (
        <div className="flex items-center justify-center">loading...</div>
      ) : (
        <div>
          <div className="flex justify-end">
            <GraphFilter
              categories={filter}
              isLeftBorder={false}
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
          <CustomTables
            isAsc={asc}
            sortBy={sortBy}
            setAsc={setAsc}
            setSortBy={setSortBy}
            list={tableData}
            columns={columnsData}
            offset={offset}
            pageLength={pageLength}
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
      )}
    </div>
  );
};

export default WhaleMint;
