import React, { useEffect, useState } from 'react';
import { Box } from "@mui/material";
import FormatEth from 'components/FormatEth';
import ToolTip from 'components/ToolTip';
import AddToWatchList from 'components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList';
import CustomTables from 'components/ui/tables/CustomTables';
import Pagination from 'components/ui/tables/Pagination';
import { optimizeImage } from 'hooks/optmizeImage';
import Image from 'next/image';
import tick from 'assets/icons/tick.svg';
import { useBlockChain } from 'context/BlockChainContext';
import axios from 'axios';
import GraphFilter from 'components/latest/HomeTabs/GraphFilter';

interface MintPrice {
  value: number;
  usd: number;
}

interface MintVolume {
  value: number;
  usd: number;
}

interface CollectionData {
  collection_name: string;
  collection_logo_url: string;
  mint_num: number;
  whale_num: number;
  minter_num: number;
  mint_price: MintPrice;
  total_mint_num: number;
  mint_volume: MintVolume;
  fomo: number;
  contract: string;
}

interface Column {
  label: string;
  value?: string;
  css?: string;
  render: (row: CollectionData, index: number) => React.ReactNode;
}

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const filter = [
  { tabName: "5m" },
  { tabName: "10m" },
  { tabName: "30m" },
  { tabName: "1h" },
  { tabName: "6h" },
  { tabName: "12h" },
  { tabName: "24h" },
];

const TopMintsRanking: React.FC = () => {
  const { chainId } = useBlockChain();
  const [offset, setOffset] = useState<number>(0);
  const [pageLength, setPageLength] = useState<number>(Number(pageLimit[0]?.label));
  const [asc, setAsc] = useState<boolean>(false);
  const [range, setRange] = useState<string>("24h");
  const [sortBy, setSortBy] = useState<string>("");
  const [data, setData] = useState<CollectionData[]>([]);
  const [totalPage, setTotalPage] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      let baseURL: string;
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
        const response = await axios.get(
          `${baseURL}/collections/trending-mints/v2`,
          {
            params: {
              period: range,
              limit: pageLength,
              sortBy: sortBy || undefined,
              sortDirection: asc ? 'asc' : 'desc',
              offset: offset * pageLength
            },
            headers: {
              accept: '*/*',
              'x-api-key': 'demo-api-key'
            }
          }
        );

        const transformedData: CollectionData[] = response.data?.mints?.map((item: any) => ({
          collection_name: item.name,
          collection_logo_url: item.image,
          mint_num: item.mintCount,
          whale_num: item.ownerCount,
          minter_num: item.uniqueMintersCount || item.ownerCount,
          mint_price: {
            value: item.mintPrice?.amount?.native || 0,
            usd: item.mintPrice?.amount?.usd || 0
          },
          total_mint_num: Number(item.tokenCount) || 0,
          mint_volume: {
            value: item.mintVolume || 0,
            usd: (item.mintVolume * (item.mintPrice?.amount?.usd || 0)) || 0
          },
          fomo: item.oneHourCount || 0,
          contract: item.id
        })) || [];

        setData(transformedData);
        setTotalPage(Math.ceil((response.data.mints?.length || 0) / pageLength));
        
      } catch (error) {
        console.error('API Error:', error);
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [range, sortBy, asc, offset, pageLength, chainId]);

  const columns: Column[] = [
    {
      label: "",
      render: (row: CollectionData, index: number) => (
        <span className="flex items-center gap-2 justify-center min-w-[30px]">
          <AddToWatchList height={4} weight={4} />
          {offset * pageLength + index + 1}
        </span>
      ),
    },
    {
      label: "Collection",
      value: "collection_name",
      css: "min-w-[200px]",
      render: (row: CollectionData) => (
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-3">
            {row.collection_logo_url && (
              <img
                src={optimizeImage(row.collection_logo_url, 140)}
                alt={row.collection_name}
                className="w-7 h-7 rounded-full"
              />
            )}
            <span className="truncate max-w-[8.5rem]">
              {row.collection_name}
            </span>
          </div>
          {row.collection_name && (
            <Image height={14} width={14} src={tick} alt="img" />
          )}
        </div>
      ),
    },
    {
      label: "Contract",
      render: (row: CollectionData) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <ToolTip showText={row.contract}>
            {`${row.contract?.slice(0, 6)}...${row.contract?.slice(-4)}`}
          </ToolTip>
        </span>
      ),
    },
    {
      label: "Mints",
      value: "mint_num",
      render: (row: CollectionData) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row.mint_num?.toLocaleString() || '0'}
        </span>
      ),
    },
    {
      value: "whale_num",
      label: "Notable Minters",
      render: (row: CollectionData) => (
        <span className="min-w-[140px] flex-1 flex flex-col items-end justify-center">
          {row.whale_num?.toLocaleString() || '0'}
        </span>
      ),
    },
    {
      label: "Mint Price",
      render: (row: CollectionData) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <ToolTip showText={`$${(row.mint_price?.usd || 0).toFixed(2)}`}>
            <FormatEth amount={row.mint_price?.value || 0} />
          </ToolTip>
        </span>
      ),
    },
    {
      value: "total_mint_num",
      label: "Total Supply",
      render: (row: CollectionData) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row.total_mint_num?.toLocaleString() || '0'}
        </span>
      ),
    },
    {
      label: "Mint Volume",
      render: (row: CollectionData) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <ToolTip showText={`$${(row.mint_volume?.usd || 0).toFixed(2)}`}>
            <FormatEth amount={row.mint_volume?.value || 0} />
          </ToolTip>
        </span>
      ),
    },
    {
      label: "1h Mints",
      render: (row: CollectionData) => (
        <span className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          {row.fomo?.toLocaleString() || '0'}
        </span>
      ),
    },
  ];

  return (
    <div>
      {loading ? (
        <div className="flex items-center justify-center">loading...</div>
      ) : (
        <>
          {chainId === 900 ? (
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
              list={data}
              header={
                <Box className="flex justify-between gap-2 items-center pb-2 flex-wrap">
                  <p className="text-[26px] font-semibold">Top Mint Ranking</p>
                  <div className="flex items-center gap-2">
                    <GraphFilter
                      categories={filter}
                      isLeftBorder={false}
                      selectedTabRoundedStyle={false}
                      onTabChange={(option) => {
                        setRange(option?.tabName === "All Time" ? "all" : option?.tabName);
                      }}
                      placeholder={"24h"}
                      defaultValue={"24h"}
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

export default TopMintsRanking;