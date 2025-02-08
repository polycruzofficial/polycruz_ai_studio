import React, { useEffect, useState } from "react";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import tick from "assets/icons/tick.svg";
import Image from "next/image";
import CustomTables from "components/ui/tables/CustomTables";
import { useBlockChain } from "context/BlockChainContext";
import Info from "components/latest/info/Info";
import FormatEth from "components/FormatEth";
import { useActiveAccount } from "thirdweb/react"; 

interface CategoryData {
  name: string;
  value: string | number;
  symbol?: string;
  lineBreak?: string;
}

const pageLimit = [{ label: "10" }, { label: "20" }, { label: "50" }];

const filter = [
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  { tabName: "90d" },
  { tabName: "All Time" },
];
const cryptoSort = [
  { tabName: "Volume", value: "volume" },
  { tabName: "Sales", value: "sales" },
];

const OverviewTab = () => {
  const { chainId, chainCurrency } = useBlockChain();
  const { address: userAddress } = useActiveAccount() || {}; 
  const [range, setRange] = useState<any>(filter[0]?.tabName);
  const [sortBy, setSortBy] = useState<string>(cryptoSort[0].value);
  const [offset, setOffset] = useState<number>(0);
  const [pageLength, setPageLength] = useState(Number(pageLimit[0]?.label));
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (userAddress) {
          const response = await axios.get(
            `/api/unleash/wallet/${userAddress}/metrics?blockchain=1&currency=eth&metrics=sales&metrics=traders&metrics=traders_buyers&metrics=traders_sellers&metrics=transactions&metrics=transactions_mint&metrics=transactions_burn&metrics=transactions_transfer&metrics=transactions_buy&metrics=transactions_sell&metrics=transfers&metrics=volume&metrics=washtrade_suspect_sales&metrics=washtrade_volume&metrics=buy_volume&metrics=sell_volume&metrics=portfolio_value&metrics=collection_count&metrics=realized_profit&metrics=unrealized_profit&metrics=estimated_portfolio_value&time_range=all&include_washtrade=true`,
            { headers: { "x-api-key": BITCRUNCH_API_KEY } }
          );
          setData(response?.data?.metric_values);
          console.log("API Response:", response?.data);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [userAddress, range, sortBy, offset, pageLength, chainId, chainCurrency]);


  const CategoryArr: CategoryData[] = [
    // 1
    {
      name: "Collection Count",
      // name: "NFT Owner (24H)",
      value: `${data?.collection_count?.value || 0}`,
      lineBreak: "1",
    },
    // 2
    {
      name: "Portfolio Value",
      // name: "NFT Owner (24H)",
      value: `${data?.portfolio_value?.value || 0}`,
      lineBreak: "2",
    },

    {
      name: "Realized Profit",
      // name: "NFT Owner (24H)",
      value: `${data?.realized_profit?.value || 0}`,
      lineBreak: "2",
    },
    {
      name: "Unrealized Profit",
      // name: "NFT Owner (24H)",
      value: `${data?.unrealized_profit?.value || 0}`,
      lineBreak: "2",
    },
    {
      name: "Estimated Portfolio Value",
      // name: "NFT Owner (24H)",
      value: `${data?.estimated_portfolio_value?.value || 0}`,
      lineBreak: "2",
    },
    // 3
    {
      name: "Volume",
      // name: "NFT Owner (24H)",
      value: `${data?.volume?.value || 0}`,
      lineBreak: "3",
    },
    {
      name: "Sales",
      // name: "NFT Volume (24H)",
      value: `${data?.sales?.value || 0}`,
      // subValue: `${data?.volumeChange?.["1day"]}`,
      symbol: "ethereum",
      lineBreak: "3",
    },
    {
      name: "Buy Volume",
      // name: "NFT Owner (24H)",
      value: `${data?.buy_volume?.value || 0}`,
      lineBreak: "3",
    },
    {
      name: "Sell Volume",
      // name: "NFT Owner (24H)",
      value: `${data?.sell_volume?.value || 0}`,
      lineBreak: "3",
    },
    // 4
    {
      name: "Traders",
      // name: "NFT Floor Price (24H)",
      value: `${data?.traders?.value || 0}`, // subValue: `${data?.floorSaleChange?.["1day"]}`,
      symbol: "ethereum",
      lineBreak: "4",
    },
    {
      name: "Traders Buyers",
      // name: "NFT Floor Sale (24H)",
      value: `${data?.traders_buyers?.value || 0}`, // subValue: `${data?.floorSaleChange?.["1day"]}`,
      symbol: "ethereum",
      lineBreak: "4",
    },
    {
      name: "Traders Sellers",
      // name: "NFT Supply (24H)",
      value: `${data?.traders_sellers?.value || 0}`,
      lineBreak: "4",
    },
    // 5
    {
      name: "Transactions",
      // name: "NFT OnSale (24H)",
      value: `${data?.transactions?.value || 0}`,
      lineBreak: "5",
    },
    {
      name: "Transactions Mint",
      // name: "NFT Owner (24H)",
      value: `${data?.transactions_mint?.value || 0}`,
      lineBreak: "5",
    },
    {
      name: "Transactions Burn",
      // name: "NFT Owner (24H)",
      value: `${data?.transactions_burn?.value || 0}`,
      lineBreak: "5",
    },
    {
      name: "Transactions Transfer",
      // name: "NFT Owner (24H)",
      value: `${data?.transactions_transfer?.value || 0}`,
      lineBreak: "5",
    },
    {
      name: "Transactions Buy",
      // name: "NFT Owner (24H)",
      value: `${data?.transactions_buy?.value || 0}`,
      lineBreak: "5",
    },
    {
      name: "Transactions Sell",
      // name: "NFT Owner (24H)",
      value: `${data?.transactions_sell?.value || 0}`,
      lineBreak: "5",
    },
    {
      name: "Transfers",
      // name: "NFT Owner (24H)",
      value: `${data?.transfers?.value || 0}`,
      lineBreak: "5",
    },
    // 6
    {
      name: "Washtrade Suspect Sales",
      // name: "NFT Owner (24H)",
      value: `${data?.washtrade_suspect_sales?.value || 0}`,
      lineBreak: "6",
    },
    {
      name: "Washtrade Volume",
      // name: "NFT Owner (24H)",
      value: `${data?.washtrade_volume?.value || 0}`,
      lineBreak: "6",
    },
  ];
  const totalPage = Math.ceil(data.total / pageLength);

  const groupedCategories = CategoryArr.reduce((acc: any, item: any) => {
    if (!acc[item.lineBreak]) {
      acc[item.lineBreak] = [];
    }
    acc[item.lineBreak].push(item);
    return acc;
  }, {});

  return (
    <div>
      {loading ? (
        <div className="flex items-center justify-center">loading...</div>
      ) : (
        <div className="m-5">
          <div className="flex flex-row justify-end w-full">
            <GraphFilter
              categories={filter}
              isLeftBorder={false}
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
          </div>

          <div className="w-full flex flex-col mt-4">
            {Object.keys(groupedCategories).map((lineBreak, index) => (
              <div
                key={index}
                className=" border border-[#374151] border-1 dark:bg-secondary-dark bg-white rounded-lg p-5 mb-4"
              >
                <div className="grid grid-cols-2 md:grid-cols-4 w-full gap-3">
                  {groupedCategories[lineBreak].map((data: any, idx: any) => (
                    <div
                      key={idx}
                      className="dark:bg-secondary-dark bg-white rounded-full p-5 flex flex-col gap-2 border border-grey"
                    >
                      <div className="flex flex-col gap-[10px] items-center">
                        <div className="flex flex-col gap-2">
                          <div className="flex gap-2 items-center justify-center">
                            <span className="text-lg font-medium">
                              {data?.name}
                            </span>
                            <Info height={5} weight={5} isTooltip={true} />
                          </div>
                          <div className="flex gap-[6px] items-center justify-center">
                            <span className="text-xl font-semibold text-black dark:text-white">
                              {data.symbol ? (
                                <div>
                                  <FormatEth
                                    amount={+data?.value}
                                    maximumFractionDigits={2}
                                  />
                                </div>
                              ) : (
                                data?.value
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default OverviewTab;
