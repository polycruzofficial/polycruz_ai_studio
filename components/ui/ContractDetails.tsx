import { Box, Typography } from "@mui/material";
import axios from "axios";
import { NFT_GO_API_KEY } from "hooks/constants";
import { PropsWithChildren, useEffect, useState } from "react";
import { useEnsAvatar } from "wagmi";

import FileCopyIcon from "@mui/icons-material/FileCopy";
import FileDownloadDoneIcon from "@mui/icons-material/FileDownloadDone";
import AppCard from "components/AppCard";
import Avatar from "components/Avatar";
import FormatEth from "components/FormatEth";
import { BChipHolderIcon } from "components/Icon/bchip-holder";
import { SuperBChipHolderIcon } from "components/Icon/s-bchip-holder";
import { WhaleIcon } from "components/Icon/whale";
import ToolTip from "components/ToolTip";
import { truncateAddress } from "lib/truncateText";
import PercentView from "./PercentView";

type Props = {
  address?: string;
  data?: any;
};

const BarCard = ({
  title,
  children,
  description,
}: PropsWithChildren & { title: string; description?: string }) => {
  return (
    <Box
      className={`flex-1 flex flex-col bg-dark-mode-item border-[1px] dark:border-dark-mode border-pale-silver py-3 px-4 rounded`}
    >
      <Box className={`flex items-center pb-2`}>{title}</Box>
      {description ? (
        <ToolTip showText={description}>{children}</ToolTip>
      ) : (
        children
      )}
    </Box>
  );
};

const ContractDetails = ({ address, data }: Props) => {
  const [copy, setCopy] = useState<boolean>(false);
  const { data: ensAvatar } = useEnsAvatar({
    addressOrName: address,
  } as any);

  return data ? (
    <AppCard
      header={
        <Box className="flex justify-between my-1 px-2">
          <ToolTip
            className="flex gap-2"
            showText={
              <Box>
                <Box className="flex gap-1 flex-wrap">
                  <p className="font-bold text-[#7CB8E5]">
                    {data["is_whale"] && "[Whale]"}
                  </p>
                  <p className="font-bold text-[#F19100]">
                    {data["is_blue_chip_holder"] && "[Blue Chip Holder]"}
                  </p>
                  <p className="font-bold text-[#CBB18B]">
                    {data["is_contract_address"] && "[Contract Address]"}
                  </p>
                  <p className="font-bold text-[#fff]">
                    {data["is_super_blue_chip_holder"] &&
                      "[Super Blue Chip Holder]"}
                  </p>
                </Box>

                {address}
              </Box>
            }
          >
            <Avatar address={address} avatar={ensAvatar} />
            <Typography variant="h5" className="flex gap-[1px] items-center">
              {data["is_whale"] && <WhaleIcon className="table-icon" />}

              {data["is_blue_chip_holder"] && (
                <BChipHolderIcon className="table-icon" />
              )}
              {data["is_super_blue_chip_holder"] && (
                <SuperBChipHolderIcon className="table-icon" />
              )}
              {address && truncateAddress(address as any)}
            </Typography>
          </ToolTip>
          <Box
            className="flex dark:bg-dark-mode bg-light-mode rounded-md  cursor-pointer px-2 items-center ml-2"
            onClick={() => {
              navigator.clipboard.writeText(address as string);
              setCopy(true);
            }}
          >
            {copy ? (
              <FileDownloadDoneIcon className="text-[15px]" />
            ) : (
              <FileCopyIcon className="text-[14px]" />
            )}
          </Box>
        </Box>
      }
    >
      <Box className="flex flex-wrap gap-2 mt-2">
        <BarCard title="Portfolio History">
          <Box className="flex justify-around">
            <Box className="flex">
              <Typography className="mr-1">24h : </Typography>
              <ToolTip showText={`${data.portfolio_history_24h.usd} USD`}>
                <FormatEth
                  amount={data.portfolio_history_24h.eth}
                  maximumFractionDigits={2}
                />
              </ToolTip>
            </Box>
            <Box className="flex">
              <Typography className="mr-1">7d : </Typography>
              <ToolTip showText={`${data.portfolio_history_7d.usd} USD`}>
                <FormatEth
                  amount={data.portfolio_history_7d.eth}
                  maximumFractionDigits={2}
                />
              </ToolTip>
            </Box>
          </Box>
        </BarCard>
        <BarCard title="Pnl Value" description={`${data.pnl_value.usd} USD`}>
          <FormatEth amount={data.pnl_value.eth} maximumFractionDigits={2} />
        </BarCard>

        <BarCard
          title="Portfolio Value"
          description={`${data.portfolio_value.usd} USD`}
        >
          <FormatEth
            amount={data.portfolio_value.eth}
            maximumFractionDigits={2}
          />
        </BarCard>
        <BarCard
          title="Realized Profit"
          description={`${data.realized_profit.usd} USD`}
        >
          <FormatEth
            amount={data.realized_profit.eth}
            maximumFractionDigits={2}
          />
        </BarCard>
        <BarCard title="Portfolio Change %">
          <Box className="flex justify-around">
            <Typography className="flex gap-2">
              24h :
              <PercentView
                value={(data.portfolio_change_percent["24h"] || 0).toFixed(2)}
              />
            </Typography>
            <Typography className="flex gap-2">
              7d :
              <PercentView
                value={(data.portfolio_change_percent["7d"] || 0).toFixed(2)}
              />
            </Typography>
          </Box>
        </BarCard>
      </Box>
      <Box className="flex flex-wrap gap-2 mt-2">
        <BarCard title="Total Gas" description={`${data.total_gas.usd} USD`}>
          <FormatEth amount={data.total_gas.eth} maximumFractionDigits={2} />
        </BarCard>
        <BarCard
          title="Total Revenue"
          description={`${data.total_revenue.usd} USD`}
        >
          <FormatEth
            amount={data.total_revenue.eth}
            maximumFractionDigits={2}
          />
        </BarCard>
        <BarCard
          title="Total Spent"
          description={`${data.total_spent.usd} USD`}
        >
          <FormatEth amount={data.total_spent.eth} maximumFractionDigits={2} />
        </BarCard>
        <BarCard
          title="Unrealized Profit"
          description={`${data.unrealized_profit.usd} USD`}
        >
          <FormatEth
            amount={data.unrealized_profit.eth}
            maximumFractionDigits={2}
          />
        </BarCard>
      </Box>

      <Box className="flex flex-wrap gap-2 mt-2">
        <BarCard title="Activity">{data.activity_num}</BarCard>
        <BarCard title="Burn">
          <Typography>{data.burn_num}</Typography>
        </BarCard>
        <BarCard title="Buy">
          <Typography>{data.buy_num}</Typography>
        </BarCard>
        <BarCard title="Collection">
          <Typography>{data.collection_num}</Typography>
        </BarCard>
        <BarCard title="Min">
          <Typography>{data.mint_num}</Typography>
        </BarCard>
      </Box>
      <Box className="flex flex-wrap gap-2 mt-2">
        <BarCard title="Nft">
          <Typography>{data.nft_num}</Typography>
        </BarCard>
        <BarCard title="Portfolio Rank">
          <Typography>#{data.portfolio_rank}</Typography>
        </BarCard>
        <BarCard title="Received">
          <Typography>{data.receive_num}</Typography>
        </BarCard>
        <BarCard title="Sell">
          <Typography>{data.sell_num}</Typography>
        </BarCard>
        <BarCard title="Send">
          <Typography>{data.send_num}</Typography>
        </BarCard>
      </Box>
    </AppCard>
  ) : (
    <></>
  );
};

export default ContractDetails;
