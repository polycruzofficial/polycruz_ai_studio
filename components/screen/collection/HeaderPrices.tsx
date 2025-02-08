import React, { useEffect, useState } from "react";
import { Box, Divider, Typography } from "@mui/material";
import InfoToolTip from "components/InfoToolTip";
import FormatEth from "components/FormatEth";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import { optimizeImage } from "hooks/optmizeImage";
import api from "pages/api/api";

type Props = { collectionId: string };
type SubProps = {
  value: any;
};
const FloorPrice = ({ value }: SubProps) => {
  return (
    <Box className="flex-1 flex pb-2 pt-4 flex-col items-center hover-box">
      <Typography>
        Floor Price
        <InfoToolTip title="The real-time lowest listing price of NFTs in the collection in the market." />
      </Typography>
      <FormatEth amount={value?.tokenPrice} maximumFractionDigits={2} />
      <Box className="flex mt-3 w-full px-8 gap-2">
        <img
          src={optimizeImage(
            "https://static.nftgo.io/icon/marketplace/Looksrare.svg",
            140
          )}
          alt="img"
          className="h-[25px] w-[25px] rounded-full object-cover"
        />
        <Typography className="text-sm text-light-purple font-bold hover-item hidden">
          Buy Now
          <KeyboardArrowRightIcon />
        </Typography>
      </Box>
    </Box>
  );
};

const HolderPrice = ({ value }: SubProps) => {
  return (
    <Box className="flex-1 flex pb-2 pt-4 flex-col items-center hover-box">
      <Typography>
        Holders
        <InfoToolTip title="The number of unique addresses that hold at least one NFT of the collection currently." />
      </Typography>
      <Typography className="">{value}</Typography>
      <Box className="flex mt-3 w-full px-8">
        <Typography className="font-bold">{(value + 1) / 100}%</Typography>
      </Box>
    </Box>
  );
};

const HeaderPrices = ({ collectionId }: Props) => {
  const [data, setData] = useState<any>(undefined);

  useEffect(() => {
    if (collectionId) {
      api
        .get(`https://api.nftgo.io/api/v1/collection/metrics/${collectionId}`)
        .then((response) => {
          setData(response.data);
        });
    }
  }, [collectionId]);

  return (
    <Box className="flex mt-4 items-center justify-center bg-dark-mode-item border-[1px] rounded-xl">
      <FloorPrice value={data?.floorPrice} />
      <Box sx={{ width: "1px", backgroundColor: "white", height: "100%" }} />
      <Box className="flex-1 flex pb-2 pt-4 flex-col items-center">
        <Typography>
          Total Volume
          <InfoToolTip title="Total volume of NFT sales of the collection. Suspected wash trades have been filtered out." />
        </Typography>
        <FormatEth amount={data?.volumeEth} maximumFractionDigits={2} />
        <Box className="flex mt-3 w-full px-8">
          <Typography className="text-light-purple font-bold">
            #{data?.volumeEthRank}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ width: "1px", backgroundColor: "white", height: "100%" }} />
      <Box className="flex-1 flex pb-2 pt-4 flex-col items-center">
        <Typography>
          Market Cap
          <InfoToolTip title="Market capitalization is calculated as the sum of each NFT valued at the greater of its last traded price and the floor price of the collection, respectively.Suspected wash trades have been filtered out." />
        </Typography>
        <FormatEth amount={data?.marketCapEth} maximumFractionDigits={2} />
        <Box className="flex mt-3 w-full px-8">
          <Typography className="text-light-purple font-bold">
            #{data?.marketCapEthRank}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ width: "1px", backgroundColor: "white", height: "100%" }} />
      <HolderPrice value={data?.holderNum} />
    </Box>
  );
};

export default HeaderPrices;
