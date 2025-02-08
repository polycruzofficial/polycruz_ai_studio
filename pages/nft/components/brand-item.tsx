import { Box, Typography } from "@mui/material";
import api from "pages/api/api";
import React, { PropsWithChildren, useEffect, useState } from "react";
import ToolTip from "components/ToolTip";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import FileDownloadDoneIcon from "@mui/icons-material/FileDownloadDone";
import { truncateAddress } from "lib/truncateText";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import { toFixedValue } from "lib/numbers";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Link from "next/link";
import PercentView from "components/ui/PercentView";
type ItemType = {
  name: string;
  link: string;
  contract: string;
};
type Props = {
  data: ItemType;
};

const Chip = ({ children }: PropsWithChildren) => (
  <Box className="dark:bg-dark-mode bg-light-mode py-[2px] px-2 rounded-md cursor-pointer">
    {children}
  </Box>
);

const KeyValue = ({
  title,
  children,
}: PropsWithChildren & { title: string }) => (
  <Box className="flex-1 flex justify-between whitespace-nowrap mt-1">
    <Typography className="whitespace-nowrap">{title}</Typography>
    {children}
  </Box>
);

const DataCard = ({
  title,
  children,
  description,
}: PropsWithChildren & { title: string; description?: string }) => {
  return (
    <Box
      className={`flex-1 flex justify-center bg-dark-mode-item border-[1px] dark:border-dark-mode border-pale-silver py-1 px-2 gap-2 rounded`}
    >
      <Typography className="whitespace-nowrap">{title}</Typography>
      {description ? (
        <ToolTip showText={description}>{children}</ToolTip>
      ) : (
        children
      )}
    </Box>
  );
};

const BrandItem = ({ data }: Props) => {
  const contract = data?.contract || "";
  const [info, setInfo] = useState<any>(undefined);
  const [matrix, setMatrix] = useState<any>(undefined);

  useEffect(() => {
    if (contract) {
      api.get(`/collection/${contract}/info`).then(setInfo);
      api.get(`/collection/${contract}/metrics`).then(setMatrix);
    }
  }, [contract]);
  return (
    <Box className="p-3 dark:bg-light-blue bg-white rounded flex max-sm:flex-col  gap-3 flex-1 mt-2">
      <img
        src={info?.logo}
        alt=""
        className="rounded min-w-[25%] 2xl:min-w-[18%]"
      />
      <Box className="flex-1">
        <Box className="flex justify-between items-center">
          <Box className="flex items-center flex-wrap gap-2">
            <Typography variant="h5">{info?.name}</Typography>
            <Chip>{info?.blockchain}</Chip>
            {info?.contracts[0] && (
              <ToolTip showText={info?.contracts[0]}>
                <Chip>{truncateAddress(info?.contracts[0])}</Chip>
              </ToolTip>
            )}
            <Chip>{info?.contract_type}</Chip>
          </Box>
          <Link
            href={`/collections/${contract}`}
            className="bg-light-purple text-white rounded border-2 border-light-purple cursor-pointer px-1"
          >
            <VisibilityIcon />
          </Link>
        </Box>
        <ToolTip showText={info?.description}>
          <Typography className="!text-[10px]">
            {info?.description.slice(0, 150)}...
          </Typography>
        </ToolTip>
        {matrix && (
          <>
            <Box className="flex gap-2 mt-2 flex-wrap">
              <DataCard
                title="MarketCap : "
                description={`${matrix.market_cap_eth} USD`}
              >
                <FormatEth
                  amount={matrix.market_cap_eth}
                  maximumFractionDigits={2}
                />
              </DataCard>

              <DataCard
                title="Volume (24h) : "
                description={`${matrix.volume_usd["24h"]} USD`}
              >
                <FormatEth
                  amount={matrix.volume_eth["24h"]}
                  maximumFractionDigits={2}
                />
              </DataCard>

              <DataCard
                title="Avg Price (24h) : "
                description={`${matrix.avg_price_eth["24h"]} USD`}
              >
                <FormatEth
                  amount={matrix.avg_price_eth["24h"]}
                  maximumFractionDigits={2}
                />
              </DataCard>
              <DataCard
                title="Market Cap : "
                description={`${matrix.market_cap_usd} USD`}
              >
                <FormatEth
                  amount={matrix.market_cap_eth}
                  maximumFractionDigits={2}
                />
              </DataCard>
              <DataCard
                title="Floor Price : "
                description={`${matrix.floor_price.usd} USD`}
              >
                {matrix.floor_price.crypto_unit ? (
                  <FormatEth
                    amount={matrix.floor_price.value}
                    maximumFractionDigits={2}
                  />
                ) : (
                  <FormatWEth
                    amount={matrix.floor_price.value}
                    maximumFractionDigits={2}
                  />
                )}
              </DataCard>
            </Box>
            <Box className="flex gap-2 mt-2 max-sm:flex-col">
              <Box
                className={`flex-1 bg-dark-mode-item border-[1px] dark:border-dark-mode border-pale-silver py-1 px-2 gap-2 rounded`}
              >
                <KeyValue title="Holder">{matrix.holder_num}</KeyValue>
                <KeyValue title="Listing">{matrix.listing_num}</KeyValue>
                <KeyValue title="Total Supply">{matrix.total_supply}</KeyValue>
                <KeyValue title="Market Cap Rank (ETH)">
                  # {matrix.market_cap_eth_rank}
                </KeyValue>
                <KeyValue title="Market Cap Rank (USD)">
                  # {matrix.market_cap_usd_rank}
                </KeyValue>
                <KeyValue title="Floor Price Change %">
                  <PercentView
                    value={matrix.floor_price_change_percentage["24h"]}
                  />
                </KeyValue>
              </Box>
              <Box
                className={`flex-1 bg-dark-mode-item border-[1px] dark:border-dark-mode border-pale-silver py-1 px-2 gap-2 rounded`}
              >
                <KeyValue title="Sale">{matrix.sale_num["24h"]}</KeyValue>
                <KeyValue title="Transfer">
                  {matrix.transfer_num["24h"]}
                </KeyValue>
                <KeyValue title="Liquidity">
                  {toFixedValue(matrix.liquidity["24h"])}
                </KeyValue>
                <KeyValue title="Buyer">{matrix.buyer_num["24h"]}</KeyValue>
                <KeyValue title="Seller">{matrix.seller_num["24h"]}</KeyValue>
                <KeyValue title="Trader">{matrix.trader_num["24h"]}</KeyValue>
              </Box>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default BrandItem;
