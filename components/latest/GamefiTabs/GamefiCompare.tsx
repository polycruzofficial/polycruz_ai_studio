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
  { tabName: "15m" },
  { tabName: "30m" },
  { tabName: "24h" },
  { tabName: "7d" },
  { tabName: "30d" },
  { tabName: "90d" },
  { tabName: "All Time" },
];

const GamefiCompare = () => {
  const { gamefiList, gamefiRemoveToCompareList } = useCompare();
  const { chainId, chainCurrency } = useBlockChain();

  const [data, setData] = useState<any>([]);
  const [alert, setAlert] = useState("");
  const [compareData, setCompareData] = useState<any>([]);
  const [range, setRange] = useState(filter[0]?.tabName);

  useEffect(() => {
    if (gamefiList.length < 2 || gamefiList.length > 5) {
      setAlert(
        "For comparison, Add minimum 2 Collection and maximum 5 Collection"
      );
      setData([]);
    } else {
      setAlert("");
      setData(gamefiList);
    }
  }, [gamefiList]);

  useEffect(() => {
    const fetchMetrics = async (collectionId: any) => {
      try {
        const metrics = [
          "total_users",
          "engagement_rate",
          "retention_rate",
          "active_users",
          "retained_players",
          "smart_contract_interactions",
          "interaction_rate",
          "game_interactions",
          "game_activity",
          "avg_game_action",
          "churn_rate",
        ];

        const response = await axios.get(
          `/api/unleash/collection/gaming/1/${collectionId}/metrics`,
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
        data.map((item: any) => fetchMetrics(item.metadata.contract_address))
      );
      setCompareData(allMetrics);
    };

    fetchAllMetrics();
  }, [data, range, chainId, chainCurrency]);

  const cardName = useMemo(
    () => [
      { label: "Collection", value: "Collection", currency: "" },
      { label: "Total Users", value: "total_users", currency: "" },
      { label: "Engagement Rate", value: "engagement_rate", currency: "count" },
      { label: "Active Users", value: "active_users", currency: "count" },
      { label: "Retention Rate", value: "retention_rate", currency: "percentage" },
      { label: "Smart Contract Interactions", value: "smart_contract_interactions", currency: "count" },
      { label: "Game Interactions", value: "game_interactions", currency: "count" },
      { label: "Retained Players", value: "retained_players", currency: "count" },
      { label: "Interaction Rate", value: "interaction_rate", currency: "count" },
      { label: "Game Activity", value: "game_activity", currency: "count" },
      { label: "Average Game Action", value: "avg_game_action", currency: "count" },
      { label: "Churn Rate", value: "churn_rate", currency: "count" },
    ],
    []
  );

  const cardData = data.map((row: any, index: number) => ({
    id: row?.metadata?.contract_address,
    name: row?.metadata?.name,
    image: row?.metadata?.thumbnail_url,
    data: compareData[index],
  }));

  const removeCollection = (index: number) => {
    if (gamefiList.length <= 2) gamefiList.length = 0;
    gamefiRemoveToCompareList(gamefiList[index]);
  };

  // 

  return (
    <div className="pt-4">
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
                <tr className="flex flex-col px-2">
                  {cardName.map((column, index) => (
                    <th
                      key={index}
                      className={`${
                        index === 0 ? "h-[100px]" : ""
                      } border-b border-light-grey dark:border-dark-black-01 flex flex-col px-2 justify-center`}
                    >
                      <div className="flex items-center gap-1 pb-1 justify-start">
                        <span className="p-2 font-medium">
                          {column.label.length > 20 ? (
                            cardData?.length <= 3 ? (
                              column.label
                            ) : (
                              <ToolTip showText={column.label}>
                                {column.label.slice(0, 20)}...
                              </ToolTip>
                            )
                          ) : (
                            column.label
                          )}
                        </span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              {cardData.map((row: any, index: number) => (
                <tbody
                  key={index}
                  className="text-md items-center justify-start"
                >
                  <tr className="flex flex-col px-1">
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
                          {column.value === "nft_count"
                            ? row?.data?.metadata?.nft_count
                            : column.currency === "USD"
                            ? negativeViewNumber(
                                Number(row?.data?.metric_values?.[column.value]?.value) || 0,
                                true
                              ) || "-"
                            : column.currency === "ETH"
                            ? <FormatEth
                                amount={row?.data?.metric_values?.[column.value]?.value}
                                maximumFractionDigits={2}
                              />
                            : column.currency === "count"
                            ? Number(row?.data?.metric_values?.[column.value]?.value).toFixed(2) || "-"
                            : column.currency === "percentage"
                            ? `${Number(row?.data?.metric_values?.[column.value]?.value).toFixed(2)}%` || "-"
                            : Number(row?.data?.metric_values?.[column.value]?.value) || "-"}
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

export default GamefiCompare;