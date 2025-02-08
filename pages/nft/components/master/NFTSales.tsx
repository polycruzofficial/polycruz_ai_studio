import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import ToolTip from "components/ToolTip";
import { optimizeImage } from "hooks/optmizeImage";
import { GetDate } from "lib/date";
import { toFixedValue } from "lib/numbers";
import Link from "next/link";
import api from "pages/api/api";
import TopBar from "../topBar/TopBar";
import CustomTables from "components/ui/tables/CustomTables";
import CustomRow from "components/ui/tables/CustomRow";
import Pagination from "components/ui/tables/Pagination";
import { CheckBadgeIcon } from "@heroicons/react/20/solid";
import PercentView from "components/ui/PercentView";
import axios from "axios";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { useBlockChain } from "context/BlockChainContext";

const pageLength = 10;

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const NFTSales = () => {
  const { chainId } = useBlockChain();

  const [range, setRange] = useState<string>("24h");
  const [sortBy, setSortBy] = useState<string>("price");
  const [offset, setOffset] = useState<number>(0);
  const [data, setData] = useState<any>([]);
  const [rarity, setRarity] = useState(false);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [totalPage, setTotalPage] = useState(data.length / pageLength);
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
    axios
      .get(`${baseURL}/sales/v6?includeTokenMetadata=true`)
      .then((res: any) => {
        setData(res.data.sales);
        // setTotalPage(Math.ceil(res?.data?.sales.length / pageLength));
        setLoading(false);
      });
  }, [range, offset, sortBy, chainId]);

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
      label: "Collection Name",
      value: "name",
      css: "min-w-[200px]",
      render: (row: any) => (
        // <Link href={`/${row?.collection?.contracts?.[0]}/${row?.token_id}`}>
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-3">
            <img
              src={optimizeImage(row?.token.image, 140)}
              alt={row?.token?.name}
              className="w-7 h-7 rounded-full"
            />
            <span className="truncate max-w-[8.5rem]">{row?.token?.name}</span>
          </div>
          {row?.token?.name && (
            <Image height={14} width={14} src={tick} alt="img" />
          )}
        </div>
        // </Link>
      ),
    },
    {
      label: "Contract",
      value: "contract",
      render: (row: any) => (
        <span>
          <ToolTip
            showText={row?.token?.contract}
            className="min-w-[120px] flex-1 flex flex-col items-end justify-center"
          >
            <p>
              {row?.token?.contract?.slice(0, 4)}...
              {row?.token?.contract?.slice(-4)}
            </p>
          </ToolTip>
        </span>
      ),
    },
    {
      label: `Token ID`,
      value: "tokenId",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.token?.tokenId?.slice(0, 8)}</Typography>
        </div>
      ),
    },
    {
      value: `price`,
      label: `Floor Price`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <span>
          {row?.price?.currency?.symbol === "ETH" ? (
            <ToolTip
              list
              showText={[`$${row?.price?.amount?.usd}`]}
              className="min-w-[100px] flex-1 flex flex-col items-end justify-center"
            >
              <FormatEth
                amount={row?.price?.amount?.decimal}
                maximumFractionDigits={2}
              />
            </ToolTip>
          ) : (
            <ToolTip
              list
              showText={[`$${row?.price?.amount?.usd}`]}
              className="min-w-[100px] flex-1 flex flex-col items-end justify-center"
            >
              <FormatWEth
                amount={row?.price?.amount?.decimal}
                maximumFractionDigits={2}
              />
            </ToolTip>
          )}
        </span>
      ),
    },
    {
      value: "amount",
      label: "Amount",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>${row?.price?.amount?.usd?.toFixed(2)}</Typography>
        </div>
      ),
    },
    {
      value: "wash_trading",
      label: "Wash Trading Score",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <span>
          {row?.washTradingScore == 1 ? (
            <ToolTip
              showText="This usually indicates a high likelihood of wash trading."
              className="min-w-[140px] flex-1 flex flex-col items-end justify-center"
            >
              <Typography> {row?.washTradingScore}</Typography>
            </ToolTip>
          ) : (
            <ToolTip
              showText="This typically means there is no evidence of wash trading."
              className="min-w-[140px] flex-1 flex flex-col items-end justify-center"
            >
              <Typography> {row?.washTradingScore}</Typography>
            </ToolTip>
          )}
        </span>
      ),
    },
    {
      value: "latest_deal",
      label: "Latest Deal",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>
            {GetDate(new Date(row["timestamp"]).getTime())}
          </Typography>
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
              columns={columns}
              offset={offset}
              list={data}
              sortBy={sortBy}
              setSortBy={setSortBy}
              header={
                <>
                  <Box className="flex justify-between gap-2 items-center flex-wrap ">
                    <p className="text-[26px] font-semibold">
                      Current NFT Sales
                    </p>
                  </Box>
                </>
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
export default NFTSales;
