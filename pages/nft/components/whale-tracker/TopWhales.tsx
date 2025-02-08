import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import ToolTip from "components/ToolTip";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import axios from "axios";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { BITCRUNCH_API_KEY, NFT_SCAN_API_KEY } from "hooks/constants";
import { ProgressBar } from "@tremor/react";
import TradeView from "components/ui/TradeView";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import { negativeViewNumber, toFixedValue } from "lib/numbers";
import { useBlockChain } from "context/BlockChainContext";

const pageLength = 10;

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  // { tabName: "90d" },
  { tabName: "All Time" },
];
const cryptoFilter = [
  { tabName: "Volume", value: "volume" },
  { tabName: "Sales", value: "sales" },
];
const TopWhales = () => {
  const { chainId, chainCurrency } = useBlockChain();

  const [data, setData] = useState<any>([]);
  const [asc, setAsc] = useState(false);
  const [sortBy, setSortBy] = useState<string>("");
  const [offset, setOffset] = useState<number>(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [totalPage, setTotalPage] = useState(data?.length / pageLength);
  const [range, setRange] = useState(filter[0]?.tabName);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const leaderboardResponse = await axios.get(
          `/api/nft-go?path=eth/v1/whale&sort_by=portfolio_value&include_contract=false&asc=false&offset=0&limit=20`
        );
        // console.log(leaderboardResponse?.data);
        setData(leaderboardResponse?.data?.whale_list);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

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
      label: "Address",
      value: "address",
      render: (row: any) => (
        <span>
          <ToolTip
            showText={row?.address}
            className="min-w-[120px] flex-1 flex flex-col items-start justify-center"
          >
            <p>
              {row?.address?.slice(0, 6)}...
              {row?.address?.slice(-6)}
            </p>
          </ToolTip>
        </span>
      ),
    },
    {
      label: `PnL (ETH)`,
      value: `pnl_eth`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <FormatEth amount={+row?.pnl_eth} maximumFractionDigits={2} />
        </div>
      ),
    },
    {
      label: `PnL (USD)`,
      value: `pnl_usd`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <span>{negativeViewNumber(row?.pnl_usd, true)}</span>
        </div>
      ),
    },
    {
      label: "Realized Profit",
      value: "realized_profit_eth",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <ToolTip
            showText={negativeViewNumber(row?.realized_profit_usd, true)}
          >
            <FormatEth
              amount={row?.realized_profit_eth}
              maximumFractionDigits={2}
            />
          </ToolTip>
        </div>
      ),
    },
    {
      label: "Unrealized Profit",
      value: "unrealized_profit_eth",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <ToolTip
            showText={negativeViewNumber(row?.unrealized_profit_usd, true)}
          >
            <FormatEth
              amount={row?.unrealized_profit_eth}
              maximumFractionDigits={2}
            />
          </ToolTip>
        </div>
      ),
    },
    {
      label: "Total Revenue",
      value: "revenue_eth",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <ToolTip showText={negativeViewNumber(row?.revenue_usd, true)}>
            <FormatEth amount={row?.revenue_eth} maximumFractionDigits={2} />
          </ToolTip>
        </div>
      ),
    },
    {
      label: "Total Spent",
      value: "spent_eth",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <ToolTip showText={negativeViewNumber(row?.spent_usd, true)}>
            <FormatEth amount={row?.spent_eth} maximumFractionDigits={2} />
          </ToolTip>
        </div>
      ),
    },
    {
      label: "Portfolio Value",
      value: "portfolio_eth",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <ToolTip showText={negativeViewNumber(row?.portfolio_usd, true)}>
            <FormatEth amount={row?.portfolio_eth} maximumFractionDigits={2} />
          </ToolTip>
        </div>
      ),
    },
  ];

  return loading ? (
    <div className="flex items-center justify-center">loading...</div>
  ) : (
    <CustomTables
      columns={columns}
      offset={offset}
      list={data}
      isAsc={asc}
      sortBy={sortBy}
      setAsc={setAsc}
      setSortBy={setSortBy}
      header={
        <>
          <div className="flex justify-between">
            <Box className="flex justify-between gap-2 items-center flex-wrap ">
              <p className="text-[26px] font-semibold">Top Whales</p>
            </Box>
            {/* <Box className="flex ">
              <GraphFilter
                categories={cryptoFilter}
                // isLeftBorder={true}
                shouldApplyBorder={true}
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setSortBy(option.value);
                }}
                placeholder={filter[0]?.tabName}
              />
              <GraphFilter
                categories={filter}
                isLeftBorder={true}
                shouldApplyBorder={false}
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setRange(
                    option.tabName === "All Time" ? "all" : option.tabName
                  );
                }}
                placeholder={filter[0]?.tabName}
                defaultValue={filter[0]?.tabName}
              />
            </Box> */}
          </div>
        </>
      }
      // pagination={
      //   <Pagination
      //     offset={offset}
      //     setOffset={setOffset}
      //     pageLength={pageLength}
      //     setPageLength={setPageLength}
      //     pageLimit={pageLimit}
      //     totalPage={totalPage}
      //   />
      // }
    />
  );
};
export default TopWhales;
