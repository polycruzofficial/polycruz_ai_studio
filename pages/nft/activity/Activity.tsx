import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import api from "pages/api/api";
import { useEffect, useState } from "react";
import TopBar from "./topBar/TopBar";
import CollectionImg from "assets/images/Collection.png";
import ItemImg from "assets/images/Items.png";
import Chip from "components/latest/chip/Chip";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import LocalGasStationIcon from "@mui/icons-material/LocalGasStation";
import { useParams } from "next/navigation";
import axios from "axios";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { optimizeImage } from "hooks/optmizeImage";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import ToolTip from "components/ToolTip";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import { Typography } from "@mui/material";
import { GetDate } from "lib/date";
import { useBlockChain } from "context/BlockChainContext";

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

type Props = {
  selectedTab: number;
};

const Activity = ({ selectedTab }: Props) => {
  const { chainId } = useBlockChain();

  const [tableData, setTableData] = useState([]);
  const [offset, setOffset] = useState(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [asc, setAsc] = useState(false);
  const [range, setRange] = useState("24h");
  const [sortBy, setSortBy] = useState<string>("marketcap");
  const [rarity, setRarity] = useState(false);
  const [totalPage, setTotalPage] = useState(tableData.length / pageLength);

  // console.log("tableData", tableData);
  const collectionId = useParams();

  useEffect(() => {
    let baseURL;
    if (chainId == 1) {
      baseURL = "https://api.reservoir.tools";
    } else if (chainId == 137) {
      baseURL = "https://api-polygon.reservoir.tools";
    } else if (chainId == 56) {
      baseURL = "https://api-bsc.reservoir.tools";
    } else if (chainId == 11155111) {
      baseURL = "https://api-sepolia.reservoir.tools";
    } else {
      baseURL = "https://api-avalanche.reservoir.tools";
    }
    axios
      .get(`${baseURL}/collections/activity/v6?collection=${collectionId.id}`)
      .then((res: any) => {
        setTableData(res?.data?.activities);
        setTotalPage(Math.ceil(res?.data?.activities.length / pageLength));
      });
  }, [chainId, range, sortBy, rarity, asc, offset, pageLength]);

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
      css: "min-w-[240px]",
      render: (row: any) => (
        <div className="flex flex-col gap-1">
          {/* <div className="flex flex-col items-start justify-start">
          <Typography>{row?.token.tokenId}</Typography>
        </div> */}
          <div className="flex items-center gap-3">
            <img
              src={optimizeImage(row?.token?.tokenImage, 140)}
              alt={row?.collection?.collectionName}
              className="w-7 h-7 rounded-full"
            />
            <span className="truncate max-w-[8.5rem]">
              {row?.collection?.collectionName}
            </span>
            {row?.collection?.collectionName && (
              <Image height={14} width={14} src={tick} alt="img" />
            )}
          </div>
        </div>
      ),
    },
    // {
    //   value: `tokenId`,
    //   label: `Token ID`,
    //   title:
    //     "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
    //   render: (row: any) => (
    //     <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
    //       <Typography>#{row?.token.tokenId}</Typography>
    //     </div>
    //   ),
    // },
    {
      value: `type`,
      label: `Type`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex gap-1.5 items-end justify-end">
          {row?.order?.source?.icon && (
            <img
              src={optimizeImage(row?.order?.source?.icon, 140)}
              alt={row?.order?.source?.name}
              className="w-7 h-7 rounded-full"
            />
          )}
          <Typography>{row?.type}</Typography>
        </div>
      ),
    },
    {
      label: `Floor Price`,
      value: "floor_price",
      description:
        "Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectivelySuspected wash trades are filtered.",
      render: (row: any) => (
        <span>
          <ToolTip
            list
            showText={[`$${row?.price?.amount?.usd}`]}
            className="min-w-[160px] flex-1 flex flex-col items-end justify-center"
          >
            <FormatEth
              amount={row?.price?.amount?.decimal}
              maximumFractionDigits={2}
            />
          </ToolTip>
        </span>
      ),
    },
    {
      value: `fromAddress`,
      label: `From`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <Typography>
            {row?.fromAddress?.slice(0, 4)}...
            {row?.fromAddress?.slice(-4)}
          </Typography>
        </div>
      ),
    },
    {
      value: `toAddress`,
      label: `To`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <Typography>
            {row?.toAddress ? row?.toAddress?.slice(0, 8) : "-"}
          </Typography>
        </div>
      ),
    },
    {
      value: `rankScore`,
      label: `Rarity Score`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.token?.rarityScore}</Typography>
        </div>
      ),
    },
    {
      value: `quantity`,
      label: `Quantity`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.amount}</Typography>
        </div>
      ),
    },
    {
      value: `rank`,
      label: `Rarity Rank`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>{row?.token?.rarityRank}</Typography>
        </div>
      ),
    },
    {
      value: `timestamp`,
      label: `Time`,
      title:
        "Total volume of NFT sales of the collection over the selected time rangeSuspected wash trades are filtered",
      render: (row: any) => (
        <div className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          <Typography>{GetDate(new Date(row?.timestamp).getTime())}</Typography>
        </div>
      ),
    },
  ];

  return (
    <div className="p-2 sm:p-5">
      <CustomTables
        isAsc={asc}
        sortBy={sortBy}
        setAsc={setAsc}
        setSortBy={setSortBy}
        list={tableData}
        columns={columns}
        offset={offset}
        pageLength={pageLength}
        rowSize={selectedTab === 0 ? "small" : ""}
        header={<TopBar />}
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
  );
};

export default Activity;
