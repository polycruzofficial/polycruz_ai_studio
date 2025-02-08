import React, { useEffect, useMemo, useState } from "react";
import { useCompare } from "context/CompareContext";
import { optimizeImage } from "hooks/optmizeImage";
import axios from "axios";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import DeleteIcon from "@mui/icons-material/Delete";
import ToolTip from "components/ToolTip";
import { useBlockChain } from "context/BlockChainContext";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import FormatEth from "components/FormatEth";
import { negativeViewNumber } from "lib/numbers";

const filter = [
  { tabName: "24h" },
  { tabName: "30d" },
  { tabName: "90d" },
  { tabName: "All Time" },
];

const WatchListTab = () => {
  const { watchList, removeToCompareList } = useCompare();
  const { chainId, chainCurrency } = useBlockChain();

  const [data, setData] = useState<any>([]);
  const [alert, setAlert] = useState("");
  const [compareData, setCompareData] = useState<any>([]);
  const [range, setRange] = useState(filter[0]?.tabName);

  useEffect(() => {
    if (watchList.length < 2 || watchList.length > 5) {
      setAlert(
        "For comparison, Add minimum 2 Collection and maximum 5 Collection"
      );
      setData([]);
    } else {
      setAlert("");
      setData(watchList);
    }
  }, [watchList]);

  useEffect(() => {
    const fetchMetrics = async (collectionId: any) => {
      try {
        const metrics = [
          "holders", "holders_tokens_1", "holders_tokens_2", "holders_tokens_3_5",
          "holders_tokens_6_9", "holders_tokens_10_15", "holders_tokens_16_25",
          "holders_tokens_9plus", "holders_tokens_25plus", "marketcap", "price_avg",
          "sales", "traders", "traders_buyers", "traders_sellers", "transactions",
          "transfers", "washtrade_assets", "washtrade_level", "washtrade_suspect_sales",
          "washtrade_volume", "washtrade_wallets", "volume",
        ];

        const response = await axios.get(
          `/api/unleash/collection/${chainId}/${collectionId}/metrics`,
          {
            params: {
              currency: chainCurrency,
              metrics: metrics,
              time_range: range === "All Time" ? "all" : range,
            },
            headers: {
              "X-API-KEY": BITCRUNCH_API_KEY,
            },
          }
        );
        return response.data;
      } catch (error) {
        console.error(
          `Error fetching data for collection ${collectionId}:`,
          error
        );
        return null;
      }
    };

    const fetchAllMetrics = async () => {
      const allMetrics = await Promise.all(
        data.map((item: any) => fetchMetrics(item.id))
      );
      setCompareData(allMetrics);
    };

    fetchAllMetrics();
  }, [data, range, chainId, chainCurrency]);

  const cardName = useMemo(
    () => [
      { label: "Collection Name", value: "Collection", currency: "" },
      { label: "Average price", value: "price_avg", currency: "ETH" },
      { label: "Marketcap", value: "marketcap", currency: "USD" },
      { label: "Volume", value: "volume", currency: "USD" },
      { label: "Sales", value: "sales", currency: "count" },
      { label: "Traders", value: "traders", currency: "count" },
      { label: "Buyers", value: "traders_buyers", currency: "count" },
      { label: "Sellers", value: "traders_sellers", currency: "count" },
      { label: "Holders", value: "holders", currency: "count" },
      { label: "Holder 1", value: "holders_tokens_1", currency: "count" },
      { label: "Holder 2", value: "holders_tokens_2", currency: "count" },
      { label: "Holder 3 to 5", value: "holders_tokens_3_5", currency: "count" },
      { label: "Holder 6 to 9", value: "holders_tokens_6_9", currency: "count" },
      { label: "Holder 10 to 15", value: "holders_tokens_10_15", currency: "count" },
      { label: "Holder 16 to 25", value: "holders_tokens_16_25", currency: "count" },
      { label: "Holder 9+", value: "holders_tokens_9plus", currency: "count" },
      { label: "Holder 25+", value: "holders_tokens_25plus", currency: "count" },
      { label: "Transactions", value: "transactions", currency: "count" },
      { label: "Transfers", value: "transfers", currency: "count" },
      { label: "Washtrade Assets", value: "washtrade_assets", currency: "count" },
      { label: "Washtrade Level", value: "washtrade_level", currency: "count" },
      { label: "Washtrade Sales", value: "washtrade_suspect_sales", currency: "count" },
      { label: "Washtrade Volume", value: "washtrade_volume", currency: "USD" },
      { label: "Washtrade Wallets", value: "washtrade_wallets", currency: "count" },
    ],
    []
  );

  const cardData = data.map((row: any, index: number) => ({
    id: row?.id,
    name: row?.name,
    image: row?.image,
    data: compareData[index],
  }));

  const removeCollection = (index: number) => {
    if (watchList.length <= 2) watchList.length = 0;
    removeToCompareList(watchList[index]);
  };

  return (
    <div className="p-2 pt-4 sm:p-5">
      <p className="text-[26px] font-semibold">Comparison Of NFT Collections</p>
      {alert ? (
        <div className="flex items-center justify-center">{alert}</div>
      ) : (
        <>
          <div className="flex items-center justify-end">
            <GraphFilter
              categories={filter}
              isLeftBorder={false}
              shouldApplyBorder={true}
              selectedTabRoundedStyle={false}
              onTabChange={(option) => {
                setRange(
                  option.tabName === "All Time" ? "all" : option.tabName
                );
              }}
              placeholder={filter[0]?.tabName}
              defaultValue={filter[0]?.tabName}
            />
          </div>
          <div className="table-container overflow-x-auto mt-5">
            <table className={`w-full grid grid-cols-${data.length + 1}`}>
              <thead className="text-grey text-md items-center justify-start">
                <tr className="flex flex-col px-5">
                  {cardName.map((column, index) => (
                    <th
                      key={index}
                      className={`${
                        index === 0 ? "h-[100px]" : ""
                      } border-b border-light-grey dark:border-dark-black-01 flex flex-col px-2 justify-center`}
                    >
                      <div className="flex items-center gap-1 pb-1 justify-start">
                        <span className="p-2 font-medium">{column.label}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              {cardData.map((row: any, index: number) => (
                <tbody
                  key={row.id}
                  className="text-md items-center justify-start"
                >
                  <tr className="flex flex-col px-2">
                    <div className="h-[100px] border-b border-light-grey dark:border-dark-black-01 flex gap-1 pb-1 items-center justify-between">
                      <div className="flex items-center justify-start">
                        <img
                          src={optimizeImage(row.image, 140)}
                          alt={row.name}
                          className="w-14 h-14"
                        />
                        <span className="p-2 font-medium">{row.name}</span>
                      </div>
                      <div onClick={() => removeCollection(index)}>
                        <ToolTip showText="Remove this Collection">
                          <DeleteIcon style={{ color: "#7A40EB" }} />
                        </ToolTip>
                      </div>
                    </div>
                    {cardName.slice(1).map((column) => (
                      <div
                        key={column.value}
                        className="border-b border-light-grey dark:border-dark-black-01 flex gap-1 pb-1 items-center justify-start"
                      >
                        <span className="p-2 font-medium">
                          {column.currency === "USD"
                            ? negativeViewNumber(
                                Number(row.data?.metric_values?.[column.value]?.value) || 0,
                                true
                              ) || "-"
                            : column.currency === "ETH"
                            ? <FormatEth
                                amount={row.data?.metric_values?.[column.value]?.value}
                                maximumFractionDigits={2}
                              />
                            : negativeViewNumber(
                                Number(row.data?.metric_values?.[column.value]?.value) || 0,
                                false
                              ) || "-"}
                        </span>
                      </div>
                    ))}
                  </tr>
                </tbody>
              ))}
            </table>
          </div>
        </>
      )}
    </div>
  );
};

export default WatchListTab;