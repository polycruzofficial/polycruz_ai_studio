import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import ToolTip from "components/ToolTip";
import { optimizeImage } from "hooks/optmizeImage";
import { GetDate } from "lib/date";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import axios from "axios";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { useBlockChain } from "context/BlockChainContext";
import { negativeViewNumber } from "lib/numbers";

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const TopSales = () => {
  const { chainId } = useBlockChain();
  const [sortBy, setSortBy] = useState<string>("price");
  const [offset, setOffset] = useState<number>(0);
  const [data, setData] = useState<any>([]);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [totalPage, setTotalPage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      if (retryCount > 0) {
        setData([]);
      }

      const startTime = Math.floor(Date.now() / 1000) - (24 * 60 * 60);

      let baseURL;
      switch (chainId) {
        case 1:
          baseURL = "https://api.reservoir.tools";
          break;
        case 137:
          baseURL = "https://api-polygon.reservoir.tools";
          break;
        case 56:
          baseURL = "https://api-bsc.reservoir.tools";
          break;
        case 42161:
          baseURL = "https://api-arbitrum.reservoir.tools";
          break;
        case 42170:
          baseURL = "https://api-arbitrum-nova.reservoir.tools";
          break;
        case 43114:
          baseURL = "https://api-avalanche.reservoir.tools";
          break;
        case 8453:
          baseURL = "https://api-base.reservoir.tools";
          break;
        case 59144:
          baseURL = "https://api-linea.reservoir.tools";
          break;
        case 10:
          baseURL = "https://api-optimism.reservoir.tools";
          break;
        case 1101:
          baseURL = "https://api-polygon-zkevm.reservoir.tools";
          break;
        case 324:
          baseURL = "https://api-zksync.reservoir.tools";
          break;
        case 7777777:
          baseURL = "https://api-zora.reservoir.tools";
          break;
        case 1502:
          baseURL = "https://api-apechain.reservoir.tools";
          break;
        case 175177:
          baseURL = "https://api-astar-zkevm.reservoir.tools";
          break;
        case 81457:
          baseURL = "https://api-blast.reservoir.tools";
          break;
        case 12340001:
          baseURL = "https://api-flow.reservoir.tools";
          break;
        case 180:
          baseURL = "https://api-sei.reservoir.tools";
          break;
        default:
          baseURL = "https://api-avalanche.reservoir.tools";
      }
      try {
        const response = await axios({
          method: 'get',
          url: `${baseURL}/sales/v6`,
          params: {
            startTimestamp: startTime,
            sortBy: "price",
            sortDirection: "desc",
            limit: Math.min(pageLength, 20),
            offset: offset * pageLength,
            includeTokenMetadata: true,
          },
          headers: {
            accept: '*/*',
            'x-api-key': 'demo-api-key'
          },
          timeout: 10000
        });

        if (!response.data?.sales) {
          throw new Error("Invalid data format");
        }

        const transformedData = response.data.sales.map((sale: any) => ({
          name: sale.token?.name || 'Unknown Token',
          image: sale.token?.image || '',
          contract_address: sale.token?.contract || '',
          token_id: sale.token?.tokenId || '',
          collection_name: sale.token?.collection?.name || sale?.collection?.name || 'Unknown Collection',
          collection_image: sale.token?.collection?.image || sale.collection?.image || '',
          last_price: {
            value: sale.price?.amount?.native || 0,
            usd: sale.price?.amount?.usd || 0
          },
          last_deal_time: sale.timestamp
        }));
        
        setData(transformedData);
        setTotalPage(Math.ceil(response.data.sales.length / pageLength));
        setRetryCount(0);
        
      } catch (error: any) {
        console.error('Error fetching sales:', error);
        
        if (error?.response?.status === 504 && retryCount < 3) {
          setRetryCount(prev => prev + 1);
          return;
        }
        
        setData([]);
        setTotalPage(0);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [chainId, offset, pageLength, retryCount]);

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
      render: (row: any) => (
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-3">
            {row.collection_image && (
              <img
                src={optimizeImage(row.collection_image, 140)}
                alt={row.collection_name}
                className="w-7 h-7 rounded-full"
              />
            )}
            <span className="truncate max-w-[8.5rem]">
              {row.collection_name}
            </span>
          </div>
          {row.collection_name && <Image height={14} width={14} src={tick} alt="img" />}
        </div>
      ),
    },
    {
      label: "Token",
      css: "min-w-[200px]",
      render: (row: any) => (
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-3">
            {row.image && (
              <img
                src={optimizeImage(row.image, 140)}
                alt={row.name}
                className="w-7 h-7 rounded-full"
              />
            )}
            <span className="truncate max-w-[8.5rem]">{row.name}</span>
          </div>
        </div>
      ),
    },
    {
      label: "Contract",
      render: (row: any) => (
        <span>
          <ToolTip
            showText={row.contract_address}
            className="min-w-[120px] flex-1 flex flex-col items-end justify-center"
          >
            <p>
              {row.contract_address?.slice(0, 4)}...
              {row.contract_address?.slice(-4)}
            </p>
          </ToolTip>
        </span>
      ),
    },
    {
      label: "Token ID",
      render: (row: any) => (
        <div className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          <Typography># {row.token_id?.slice(0, 8)}</Typography>
        </div>
      ),
    },
    {
      label: "Price (ETH)",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <FormatEth
            amount={row.last_price?.value}
            maximumFractionDigits={4}
          />
        </div>
      ),
    },
    {
      label: "Price (USD)",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>
            {negativeViewNumber(row.last_price?.usd, true)}
          </Typography>
        </div>
      ),
    },
    {
      label: "Time",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>{GetDate(row.last_deal_time)}</Typography>
        </div>
      ),
    },
  ];

  return (
    <div>
      {loading ? (
        <div className="flex items-center justify-center">
          {retryCount > 0 ? `Retrying... (${retryCount}/3)` : 'Loading...'}
        </div>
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
                <Box className="flex justify-between gap-2 items-center flex-wrap ">
                  <p className="text-[26px] font-semibold">Top Sales</p>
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

export default TopSales;