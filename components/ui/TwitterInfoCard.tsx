import { Twitter } from "@mui/icons-material";
import { Box, Typography } from "@mui/material";
// import WhaleFollowers from "components/ui/WhaleFollowers";
import { optimizeImage } from "hooks/optmizeImage";
import { GetDate, GetFullDate, urlPrefix } from "lib/date";
import { PropsWithChildren } from "react";
import { FaDiscord } from "react-icons/fa";
import PublicIcon from "@mui/icons-material/Public";
import { format } from "date-fns";
type Props = {
  data: any;
};

const BarCard = ({
  title,
  children,
}: PropsWithChildren & { title: string }) => {
  return (
    <Box
      className={`flex-1 flex flex-col mb-2 bg-dark-mode-item border-[1px] dark:border-dark-mode border-pale-silver py-3 px-4 rounded`}
    >
      <Box className={`flex items-center pb-2`}>{title}</Box>
      {children}
    </Box>
  );
};

const TwitterInfoCard = ({ data }: Props) => {
  return (
    <Box className="flex gap-3 max-xl:flex-col">
      <Box className="dark:bg-light-blue bg-white flex flex-col gap-2  mt-3 overflow-hidden rounded-[5px] flex-1">
        <img src={data?.banner} alt="" className="w-full h-[30%]" />
        <img
          src={optimizeImage(data?.head_ico, 140)}
          alt="img"
          className="h-[50px] w-[50px] rounded-full object-cover border-2 mx-3 mt-[-30px]"
        />
        <Box className="px-3">
          <Box className="flex gap-2">
            <Typography variant="h5">{data?.name}</Typography>
            <Box className="flex gap-1 items-center dark:bg-dark-mode bg-light-mode py-[0.5px] px-2 rounded-md  cursor-pointer">
              {data?.block_chain}
            </Box>
            {data?.twitter_url && (
              <Box
                className="flex gap-1 items-center dark:bg-dark-mode bg-light-mode py-[0.5px] px-2 rounded-md  cursor-pointer "
                onClick={() => window.open(data?.twitter_url)}
              >
                <Twitter className="!text-[18px]" />
              </Box>
            )}
            {data?.discord && (
              <Box
                className="flex gap-1 items-center dark:bg-dark-mode bg-light-mode py-[0.5px] px-2 rounded-md  cursor-pointer "
                onClick={() => window.open(data?.discord)}
              >
                <FaDiscord className="!text-[18px]" />
              </Box>
            )}
            {data?.website && (
              <Box
                className="flex gap-1 items-center dark:bg-dark-mode bg-light-mode py-[0.5px] px-2 rounded-md  cursor-pointer "
                onClick={() => window.open(urlPrefix(data?.website))}
              >
                <PublicIcon className="!text-[18px]" />
              </Box>
            )}
          </Box>
          <Typography>
            <b>Username :</b> {data?.username}
          </Typography>
          <Typography className="!text-[10px]">{data?.project_desc}</Typography>
        </Box>
        <Typography className="px-3 !text-[20px]">Mint Info</Typography>
        <Box className="flex gap-2 px-3">
          <Box className="flex-1">
            <BarCard title="Mint Price">{data?.mint_price} ETH</BarCard>
            <BarCard title="Followers">{data?.followers_count}</BarCard>
            <BarCard title="Total Supply">{data?.total_supply}</BarCard>
          </Box>
          <Box className="flex-1">
            <BarCard title="Mint Time">
              {GetFullDate(data?.mint_timestamp)}
              {/* {"  "}( {format(data?.mint_timestamp, "MMM d , HH:mm")} ) */}
            </BarCard>
            <BarCard title="Followers Growth">
              {data?.followers_count_growth} %
            </BarCard>
            <BarCard title="Whale Count">{data?.whale_count}</BarCard>
          </Box>
        </Box>
      </Box>

      {/* <WhaleFollowers data={data?.whale_followers} /> */}
    </Box>
  );
};

export default TwitterInfoCard;
