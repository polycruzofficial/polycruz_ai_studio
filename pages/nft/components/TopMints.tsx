import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import ToolTip from "components/ToolTip";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import Switch from "components/latest/switch/Switch";
import PercentView from "components/ui/PercentView";
import CustomRow from "components/ui/tables/CustomRow";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import { optimizeImage } from "hooks/optmizeImage";
import { GetDate, convertToTimestamp } from "lib/date";
import { toFixedValue } from "lib/numbers";
import Image from "next/image";
import Link from "next/link";
import api from "pages/api/api";
import { useEffect, useState } from "react";
import tick from "assets/icons/tick.svg";
import TopBar from "./topBar/TopBar";
import { useBlockChain } from "context/BlockChainContext";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import liveData from "assets/images/gif/live.gif";

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const cryptoTabsData = [
  { tabName: "Any" },
  { tabName: "Free" },
  { tabName: "Paid" },
];

const TopMints = () => {
  const { chainId } = useBlockChain();

  const [tableData, setTableData] = useState([]);
  const [offset, setOffset] = useState(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [asc, setAsc] = useState(false);
  const [range, setRange] = useState("24h");
  const [sortBy, setSortBy] = useState<string>("mint_num");
  const [listed, setListed] = useState(false);
  const [data, setData] = useState<any>([]);
  const [totalPage, setTotalPage] = useState(data?.length / pageLength);
  const [rarity, setRarity] = useState(false);
  const [selectedType, setSelectedType] = useState("any");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let baseURL;
    if (chainId == 1) {
      baseURL = "https://api.reservoir.tools";
    } else if (chainId == 137) {
      baseURL = "https://api-polygon.reservoir.tools";
    } else if (chainId == 56) {
      baseURL = "https://api-bsc.reservoir.tools";
    } else {
      baseURL = "https://api-avalanche.reservoir.tools";
    }
    api
      .get(
        `${baseURL}/collections/trending-mints/v1?period=${range}&type=${selectedType}`
      )
      .then((res: any) => {
        // setAllowNext(res?.mints.length === pageLength);
        setTableData(res?.mints);
        setLoading(false);
      });
  }, [range, sortBy, listed, asc, offset, pageLength, selectedType, chainId]);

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
      value: "name",
      css: "min-w-[200px]",
      render: (row: any) => (
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-3">
            <img
              src={optimizeImage(row?.image, 140)}
              alt="GucciGail"
              className="w-7 h-7 rounded-full"
            />
            <span className="truncate max-w-[8.5rem]">{row?.name}</span>
          </div>
          {row?.name && <Image height={14} width={14} src={tick} alt="img" />}
        </div>
      ),
    },
    {
      label: `Collection ID`,
      value: "collectionId",
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <span>
          <ToolTip
            showText={row?.id}
            className="min-w-[140px] flex-1 flex flex-col items-end justify-center"
          >
            <Typography>
              {row?.id?.slice(0, 4)}...
              {row?.id?.slice(-4)}
            </Typography>
          </ToolTip>
        </span>
      ),
    },
    {
      value: "mint_price",
      label: "Mint Price",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <span>
          {row?.mintStages[0]?.price?.currency?.symbol === "ETH" ? (
            <ToolTip
              list
              showText={[`$${row?.mintStages[0]?.price?.amount?.usd}`]}
              className="min-w-[120px] flex-1 flex flex-col items-end justify-center"
            >
              <FormatEth
                amount={row?.mintStages[0]?.price?.amount?.decimal}
                maximumFractionDigits={2}
              />
            </ToolTip>
          ) : (
            <ToolTip
              list
              showText={[`$${row?.mintStages[0]?.price?.amount?.usd}`]}
              className="min-w-[120px] flex-1 flex flex-col items-end justify-center"
            >
              <FormatWEth
                amount={row?.mintStages[0]?.price?.amount?.decimal}
                maximumFractionDigits={2}
              />
            </ToolTip>
          )}
        </span>
      ),
    },
    {
      label: `Mint Count`,
      value: "mint_count",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.mintCount}</Typography>
        </div>
      ),
    },
    {
      value: `total_mint`,
      label: `Total Mint`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.mintCount}</Typography>
        </div>
      ),
    },
    {
      value: "floor_price",
      label: "Floor Price",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <span>
          {row?.floorAsk?.price?.currency?.symbol === "ETH" ? (
            <ToolTip
              list
              showText={[`$${row?.floorAsk?.price?.amount?.usd}`]}
              className="min-w-[140px] flex-1 flex flex-col items-end justify-center"
            >
              <FormatEth
                amount={row?.floorAsk?.price?.amount?.decimal}
                maximumFractionDigits={2}
              />
            </ToolTip>
          ) : (
            <ToolTip
              list
              showText={[`$${row?.floorAsk?.price?.amount?.usd}`]}
              className="min-w-[140px] flex-1 flex flex-col items-end justify-center"
            >
              <FormatWEth
                amount={row?.floorAsk?.price?.amount?.decimal}
                maximumFractionDigits={2}
              />
            </ToolTip>
          )}
        </span>
      ),
    },
    {
      value: "owner_count",
      label: "Owner Count",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.ownerCount}</Typography>
        </div>
      ),
    },
    {
      value: "total_supply",
      label: "Total supply",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.tokenCount}</Typography>
        </div>
      ),
    },
    {
      value: "mint_type",
      label: "Mint Type",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.mintType}</Typography>
        </div>
      ),
    },
    {
      value: "volume_change_24h",
      label: "Volume Change(24h)",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[160px] flex-1 flex flex-col items-end justify-center">
          <PercentView value={row?.volumeChange?.["1day"]} />
        </div>
      ),
    },
    {
      value: "volume_change_7d",
      label: "Volume Change(7d)",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[160px] flex-1 flex flex-col items-end justify-center">
          <PercentView value={row?.volumeChange?.["7day"]} />
        </div>
      ),
    },
    {
      value: "volume_change_30d",
      label: "Volume Change(30d)",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[160px] flex-1 flex flex-col items-end justify-center">
          <PercentView value={row?.volumeChange?.["30day"]} />
        </div>
      ),
    },
    {
      value: "time",
      label: "Created Time",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <Typography>{convertToTimestamp(row?.createdAt)}</Typography>
        </div>
      ),
    },
  ];

  return (
    <div>
      {loading ? (
        <div className="flex items-center justify-center">loading...</div>
      ) : (
        <>
          {chainId == 900 ? (
            <div className="flex items-center justify-center">
              Data is coming soon
            </div>
          ) : (
            <CustomTables
              isAsc={asc}
              sortBy={sortBy}
              setAsc={setAsc}
              columns={columns}
              setSortBy={setSortBy}
              list={tableData}
              header={
                <Box className="flex justify-between gap-2 items-center pb-2 flex-wrap ">
                  <div className="flex gap-2 items-center flex-wrap">
                    <p className="flex text-[26px] font-semibold">
                      NFT Catcher&nbsp;
                      <span className="flex items-center flex-wrap">
                        <Image
                          className="w-5 h-5"
                          alt="Live-data"
                          src={liveData}
                        />
                        Live Mint
                      </span>
                    </p>
                    <GraphFilter
                      categories={cryptoTabsData}
                      shouldApplyBorder={true}
                      selectedTabRoundedStyle={false}
                      onTabChange={(option: any) => {
                        setSelectedType(
                          option.tabName === "Any"
                            ? "any"
                            : option.tabName === "Free"
                            ? "free"
                            : "paid"
                        );
                      }}
                      placeholder={cryptoTabsData[0]?.tabName}
                      defaultValue={selectedType}
                      TabsTriggerClassName="text-lg"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <TopBar
                      rarity={rarity}
                      setRarity={setRarity}
                      range={range}
                      setRange={setRange}
                      selectedType={selectedType}
                      setSelectedType={setSelectedType}
                    />
                  </div>
                </Box>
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
        </>
      )}
    </div>
  );
};

export default TopMints;
