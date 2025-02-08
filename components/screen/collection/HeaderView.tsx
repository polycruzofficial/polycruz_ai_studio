import FileCopyIcon from "@mui/icons-material/FileCopy";
import FlagIcon from "@mui/icons-material/Flag";
import PublicIcon from "@mui/icons-material/Public";
import ShareIcon from "@mui/icons-material/Share";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import FileDownloadDoneIcon from "@mui/icons-material/FileDownloadDone";
import SailingIcon from "@mui/icons-material/Sailing";
import DoneAllIcon from "@mui/icons-material/DoneAll";
import { optimizeImage } from "hooks/optmizeImage";
import api from "pages/api/api";
import DoneIcon from "@mui/icons-material/Done";
import { PropsWithChildren, useContext, useEffect, useState } from "react";
import AppIcon from "components/AppIcon";

type Props = {
  id?: string;
  data?: any;
  priceData?: any;
};

const CircleItem = ({
  children,
  link,
}: PropsWithChildren & { link?: string }) => (
  <Box
    className="flex gap-1 items-center min-w-[35px] justify-center  dark:bg-dark-mode bg-light-mode border-[1px] dark:border-bright-grey border-pale-silver py-[2px] px-2 rounded-full"
    onClick={() => link && window.open(link)}
  >
    {children}
  </Box>
);

const PriceTag = ({
  title,
  isLast = false,
  hideB = false,
  children,
}: PropsWithChildren & {
  title: string;
  hideB?: boolean;
  isLast?: boolean;
}) => (
  <Box
    className={`${
      isLast
        ? ""
        : `border-r-2  dark:border-bright-grey border-pale-silver ${
            hideB ? "border-r-0" : ""
          }`
    } p-2  w-[50%] xs:w-auto flex-1 flex flex-col items-center `}
  >
    <Typography className="whitespace-nowrap">{title}</Typography>
    {children}
  </Box>
);
const PriceContainer = ({ children }: PropsWithChildren) => (
  <Box className="flex border dark:border-bright-grey border-pale-silver  max-sm:w-full rounded">
    {children}
  </Box>
);
const HeaderView = ({ id, data, priceData }: Props) => {
  const [copy, setCopy] = useState<boolean>(false);

  return (
    <Box className="dark:bg-light-blue bg-white flex justify-between gap-2 py-4 mt-3 px-3 items-center flex-wrap flex-row rounded-[5px]">
      <Box className="flex gap-2 items-center flex-wrap">
        <img
          src={optimizeImage(data?.logo, 140)}
          alt="img"
          className="h-[60px] w-[60px] rounded-full object-cover border-2"
        />
        <Box>
          <Box className="flex gap-1">
            <h2 className="text-[17px] dark:text-white  text-black ">
              {data?.name}
            </h2>
            <Box
              className="flex gap-1 items-center dark:bg-dark-mode bg-light-mode py-[0.5px] px-2 rounded-md ml-3 cursor-pointer"
              onClick={() => {
                navigator.clipboard.writeText(id as string);
                setCopy(true);
              }}
            >
              <Typography className="underline decoration-1 small-text">
                {id?.slice(0, 8).toUpperCase()}
              </Typography>

              {copy ? (
                <FileDownloadDoneIcon className="  ml-1 text-[15px]" />
              ) : (
                <FileCopyIcon className="ml-2 text-[14px]" />
              )}
            </Box>
            <Box className="flex gap-1 items-center dark:bg-dark-mode bg-light-mode py-[0.5px] px-2 rounded-md  cursor-pointer">
              {data?.blockchain}
            </Box>
            <Box className="flex gap-1 items-center dark:bg-dark-mode bg-light-mode py-[0.5px] px-2 rounded-md  cursor-pointer">
              {data?.contract_type}
            </Box>
          </Box>
          <Typography className="!text-[10px]">
            {data?.description.slice(0, 65)}...
          </Typography>
          <Box className="flex gap-1 mt-[7px]">
            <CircleItem link={data?.official_website_url}>
              <PublicIcon className="text-[15px]" />
            </CircleItem>
            <CircleItem link={data?.opensea_url}>
              <SailingIcon className="text-[15px]" />
            </CircleItem>
            {data?.twitter_url && (
              <CircleItem>
                <AppIcon
                  icon={<img src="/twitter.svg" alt="" />}
                  link={data?.twitter_url}
                />
              </CircleItem>
            )}
            {data?.discord_url && (
              <CircleItem>
                <AppIcon
                  icon={<img src="/discord.svg" alt="" className="!h-[18px]" />}
                  link={data?.discord_url}
                />
              </CircleItem>
            )}
            {data?.instagram_url && (
              <CircleItem>
                <AppIcon
                  icon={<img src="/instagram.svg" alt="" />}
                  link={data?.instagram_url}
                />
              </CircleItem>
            )}
            {data?.telegram_url && (
              <CircleItem>
                <AppIcon
                  icon={<img src="/telegram.svg" alt="" />}
                  link={data?.telegram_url}
                />
              </CircleItem>
            )}
            {data?.categories.map((item: string) => (
              <Box
                key={item}
                className="flex gap-1 items-center dark:bg-dark-mode bg-light-mode py-[0.5px] px-2 rounded-md  cursor-pointer"
              >
                {item}
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      <Box className="flex gap-4 max-sm:gap-2 flex-wrap max-sm:w-full justify-center">
        <PriceContainer>
          <PriceTag title="Floor Price">
            <FormatEth
              amount={priceData?.floor_price?.value}
              maximumFractionDigits={2}
            />
          </PriceTag>
          <PriceTag title="Market Cap" isLast>
            <FormatEth
              amount={priceData?.market_cap_eth}
              maximumFractionDigits={2}
            />
          </PriceTag>
        </PriceContainer>
        <PriceContainer>
          <PriceTag title="Total Supply">
            <span className="flex-grow font-semibold">
              {priceData?.total_supply.toLocaleString()}
            </span>
          </PriceTag>
          <PriceTag title="Listing number" isLast>
            <span className="flex-grow font-semibold">
              {priceData?.listing_num.toLocaleString()}
            </span>
          </PriceTag>
        </PriceContainer>
        <PriceContainer>
          <PriceTag title="Holders">
            <span className="flex-grow font-semibold">
              {priceData?.holder_num.toLocaleString()}
            </span>
          </PriceTag>

          <PriceTag title="Marketcap ETH Rank" isLast>
            <span className=" font-semibold">
              #{priceData?.market_cap_eth_rank}
            </span>
          </PriceTag>
        </PriceContainer>
      </Box>
    </Box>
  );
};

export default HeaderView;
