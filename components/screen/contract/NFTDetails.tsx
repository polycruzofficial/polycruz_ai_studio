import PublicIcon from "@mui/icons-material/Public";
import ShareIcon from "@mui/icons-material/Share";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import FlagIcon from "@mui/icons-material/Flag";
import TwitterIcon from "@mui/icons-material/Twitter";
import { Box } from "@mui/material";
import { optimizeImage } from "hooks/optmizeImage";
import { PropsWithChildren } from "react";
import LoopIcon from "@mui/icons-material/Loop";

type Props = {
  data: any;
  collectionData: any;
};

const DARK_MODE = process.env.NEXT_PUBLIC_DARK_MODE;
const icon = DARK_MODE ? "/eth-dark.svg" : "/eth.svg";

const CircleItem = ({
  children,
  link,
}: PropsWithChildren & { link?: string }) => (
  <Box
    className="flex gap-1 cursor-pointer items-center min-w-[35px] justify-center  dark:bg-dark-mode bg-light-mode border-[1px] dark:border-bright-grey border-pale-silver py-[2px] px-2 rounded-full"
    onClick={() => link && window.open(link)}
  >
    {children}
  </Box>
);

const NFTDetails = ({ data, collectionData }: Props) => {
  return (
    <Box className="px-0 sm:px-3">
      <Box className="flex justify-between items-left flex-row sm:flex-row sm:items-center flex-wrap">
        <h2 className="text-[25px] dark:text-white  text-black">
          {data?.name}
        </h2>
        <Box className="flex gap-1 mt-[7px]">
          <CircleItem>
            <LoopIcon className="text-[20px] " />
          </CircleItem>
          <CircleItem>
            <FlagIcon className="text-[15px]" />
          </CircleItem>
          <CircleItem>
            <ShareIcon className="text-[15px]" />
          </CircleItem>
          <CircleItem>
            <StarBorderIcon className="text-sm" />
          </CircleItem>
        </Box>
      </Box>
      <Box className="flex gap-10 items-center py-2">
        <Box className="flex items-center gap-2">
          <img
            src={optimizeImage(collectionData?.logo, 140)}
            alt="img"
            className="h-[40px] w-[40px] rounded-full object-cover border-2"
          />
          <h2 className="text-[15px] dark:text-white  text-black">
            {data?.collection_name}
          </h2>
        </Box>
        <h2 className="flex items-center gap-2">
          <img
            src={icon}
            alt="ETH logo"
            style={{
              width: `10px
              `,
            }}
          />
          ETH
        </h2>
      </Box>
    </Box>
  );
};

export default NFTDetails;
