import React, { useEffect, useMemo, useState } from "react";
import AppCard from "components/AppCard";
import { Box, Typography } from "@mui/material";
import InfoToolTip from "components/InfoToolTip";
import { Chart } from "react-chartjs-2";
import api from "pages/api/api";
import { nFormatter } from "hooks/nFormator";
import { OptionArray } from "lib/types";
import AppDropDown from "components/ui/AppDropDown";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";

type Props = {};

const pageList: OptionArray = [
  { value: "24h", label: "24H" },
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
  { value: "3M", label: "3M" },
  { value: "1y", label: "1Y" },
  { value: "all", label: "All" },
];

export const options = {
  responsive: true,
  scales: {
    y: {
      type: "linear" as const,
      display: true,
      ticks: {
        callback: (label: any) => nFormatter(label),
      },
      position: "left" as const,
    },
  },
};

const CatMarketPlace = (props: Props) => {
  const [kind, setKind] = useState("ETH");
  const [type, setType] = useState("Liquidity");
  const [range, setRange] = useState("all");
  const [data, setData] = useState<any>(undefined);

  const filter = [
    { tabName: "Market Cap" },
    { tabName: "Volume" },
    { tabName: "Liquidity" },
  ];
  const cryptoTabsData = [{ tabName: "ETH" }, { tabName: "USD" }];

  useEffect(() => {
    api.get("/analyse/overview/category/metrics").then((response) => {
      setData(response.data);
    });
  }, []);

  const graphItems = useMemo(() => {
    if (!data?.marketCapEth) return [];
    if (type === "Market Cap") {
      if (kind === "ETH") return data.marketCapEth.values.y;
      return data.marketCap.values.y;
    } else if (type === "Volume") {
      return (
        data[
          `volume${kind === "ETH" ? "Eth" : ""}${range === "all" ? "" : range}`
        ]?.values.y ?? []
      );
    } else if (type == "Liquidity") {
      return data[`liquidity${range === "all" ? "" : range}`]?.values.y ?? [];
    }
    return [];
  }, [data, type, kind, range]);

  const graphData = useMemo(
    () => ({
      labels: data?.liquidity.values.x ?? [],
      datasets: [
        {
          type: "bar" as const,
          label: "Volume",
          pointRadius: 3,
          yAxisID: "y",
          backgroundColor: "#7367f0",
          data: graphItems,
        },
      ],
    }),
    [data, graphItems]
  );

  return (
    <AppCard
      header={
        <>
          <Typography variant="h5">
            Category Market Cap
            <InfoToolTip title="The market capitalization of different categories. Suspected wash trades are filtered." />
          </Typography>
          <Box className="flex gap-2 flex-wrap max-sm:items-center">
            {["Market Cap", "Volume"].includes(type) && (
              <GraphFilter
                categories={cryptoTabsData}
                shouldApplyBorder
                selectedTabRoundedStyle={false}
                onTabChange={(option: any) => {
                  setKind(option.tabName);
                }}
                placeholder={cryptoTabsData[0]?.tabName}
              />
            )}

            <GraphFilter
              categories={filter}
              shouldApplyBorder
              selectedTabRoundedStyle={false}
              onTabChange={(option: any) => {
                setType(option.tabName);
              }}
              placeholder={filter[0]?.tabName}
            />

            {["Volume", "Liquidity"].includes(type) && (
              <AppDropDown
                options={pageList}
                setValue={(e: string | number) => setRange(e.toString())}
                value={range}
              />
            )}
          </Box>
        </>
      }
    >
      <Chart
        type="bar"
        data={graphData}
        options={options}
        style={{ width: "100%", maxHeight: 350 }}
      />
    </AppCard>
  );
};

export default CatMarketPlace;
