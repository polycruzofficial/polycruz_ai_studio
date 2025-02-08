import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import { optimizeImage } from "hooks/optmizeImage";
import { PropsWithChildren, useState } from "react";

type Props = {
  collectionData: any;
  data: any;
  collectionPriceData: any;
};

const DetailValue = ({
  title,
  children,
}: PropsWithChildren & {
  title: string;
}) => (
  <Box className="flex justify-between items-center py-1">
    <Typography>{title}</Typography>
    <Box> {children}</Box>
  </Box>
);

const NFTInfoDetails = ({
  collectionData,
  data,
  collectionPriceData,
}: Props) => {
  const [open, setOpen] = useState<boolean>(false);

  return (
    <Box
      className="dark:bg-light-blue bg-white p-3 rounded mt-2
     pt-5  px-3  "
    >
      <Box className="flex justify-between items-center">
        <h2 className="text-[20px] font-medium pb-2">Info</h2>
        <Box
          className="text-light-purple cursor-pointer
        "
        >
          {"View the Collection >"}
        </Box>
      </Box>

      <Box className="flex justify-between items-center pt-3">
        <Box className="flex items-center gap-2">
          <img
            src={optimizeImage(collectionData?.logo, 140)}
            alt="img"
            className="h-[60px] w-[60px] rounded-full object-cover border-2"
          />
          <h2 className="text-[15px] dark:text-white  text-black">
            {collectionData?.name}
          </h2>
        </Box>
        <Typography
          className="text-light-purple cursor-pointer
        "
        >
          {"#2"}
        </Typography>
      </Box>
      <Box className="mt-3">
        <span className="p-1 px-3 text-green-600 bg-[#0080003b] rounded ">
          {collectionData?.categories[0]}
        </span>
      </Box>
      <Box className="dark:bg-dark-mode bg-light-mode p-3  rounded mt-3 py-5      ">
        <Box className="flex justify-between items-center w-full overflow-auto gap-5 flex-wrap">
          <Box className=" justify-between items-center py-1">
            <Typography className="whitespace-nowrap">Market Cap</Typography>
            <FormatEth
              amount={collectionPriceData?.market_cap_eth}
              maximumFractionDigits={2}
            />
          </Box>
          <Box className=" justify-between items-center py-1">
            <Typography>Volume(24H)</Typography>
            <FormatEth
              amount={collectionPriceData?.volume_eth["24h"]}
              maximumFractionDigits={2}
            />
          </Box>
          <Box className=" justify-between items-center py-1">
            <Typography className="whitespace-nowrap	">Floor Price</Typography>
            {collectionPriceData?.floor_price?.crypto_unit === "ETH" ? (
              <FormatEth
                amount={collectionPriceData?.floor_price?.value}
                maximumFractionDigits={2}
              />
            ) : (
              <FormatEth
                amount={collectionPriceData?.floor_price?.value}
                maximumFractionDigits={2}
              />
            )}
          </Box>
        </Box>
      </Box>

      <Box className="flex justify-between items-center pt-5">
        <h2 className="text-[20px] font-medium pb-2">Details</h2>
        <Box className="cursor-pointer" onClick={() => setOpen(!open)}>
          <ArrowDropDownIcon className="text-[35px]" />
        </Box>
      </Box>
      {open && (
        <Box>
          <DetailValue title="Contract">
            <h3
              className="text-light-purple cursor-pointer"
              onClick={() =>
                window.open(
                  `https://etherscan.io/address/${collectionData?.contracts[0]}`,
                  "_blank"
                )
              }
            >
              {collectionData?.contracts[0].slice(0, 8).toUpperCase()}
            </h3>
          </DetailValue>
          <DetailValue title="Blockchain">
            <h3>{collectionData?.blockchain}</h3>
          </DetailValue>
          <DetailValue title="Token Standard">
            <h3>{collectionData?.contract_type}</h3>
          </DetailValue>

          <DetailValue title="Contract">
            <h3>{data?.token_id}</h3>
          </DetailValue>
        </Box>
      )}
    </Box>
  );
};

export default NFTInfoDetails;
