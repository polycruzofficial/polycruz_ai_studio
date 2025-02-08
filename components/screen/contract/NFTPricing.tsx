import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import React, { PropsWithChildren, useContext } from "react";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import BoltIcon from "@mui/icons-material/Bolt";
import { GetDate } from "lib/date";
import { useWalletClient } from "wagmi";
import { GlobalContext } from "context/GlobalState";
import { useCart } from "hooks/cart";

type Props = {
  data: any;
  collectionData: any;
};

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
  <Box className="flex-1 ">
    <Typography className="whitespace-nowrap">{title}</Typography>
    {children}
  </Box>
);

const NFTPricing = ({ data, collectionData }: Props) => {
  const { addNFtToCart } = useCart();
  const { data: walletClient } = useWalletClient();
  const { dispatch } = useContext(GlobalContext);

  const date = new Date(data?.create_time * 1000);
  const formattedDate = date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  // Temporary placeholder function for buyToken
  const buyToken = (id: string) => {
    dispatch({
      type: "SHOW_TOAST",
      payload: {
        message: "Buy function is not implemented yet",
      },
    });
  };

  return (
    <Box className="dark:bg-light-blue bg-white p-3 rounded mt-5 py-5 px-3 ">
      <Box className="flex justify-between items-center w-full overflow-auto  ">
        <PriceTag title="Last Price">
          {data?.last_price?.price?.crypto_unit === "ETH" ? (
            <FormatEth
              amount={data?.last_price?.price?.value}
              maximumFractionDigits={3}
            />
          ) : (
            <FormatWEth
              amount={data?.last_price?.price?.value}
              maximumFractionDigits={3}
            />
          )}
        </PriceTag>
        <PriceTag title="Max Price">
          {data?.max_price?.price?.crypto_unit === "ETH" ? (
            <FormatEth
              amount={data?.max_price?.price?.value}
              maximumFractionDigits={3}
            />
          ) : (
            <FormatWEth
              amount={data?.max_price?.price?.value}
              maximumFractionDigits={3}
            />
          )}
        </PriceTag>

        <Box className="flex gap-5 no:fixed sm:relative bottom-0 dark:no:bg-light-blue bg-white no:w-full sm:w-auto left-0 no:justify-center no:py-2 no:px-4">
          <Box
            className="border-2 border-light-purple text-light-purple px-3 py-2 rounded flex items-center cursor-pointer p-1 min-w-[38px] justify-center no:w-[48%] sm:w-auto"
            onClick={() => addNFtToCart(collectionData)}
          >
            <AddShoppingCartIcon className="text-[20px]" />
            Add to Cart
          </Box>
          <Box
            className="border-2 border-light-purple bg-light-purple text-white px-3 py-2 cursor-pointer rounded flex items-center p-1 min-w-[38px] justify-center no:w-[48%] sm:w-auto"
            onClick={() =>
              buyToken(
                `${collectionData.contract_address}:${collectionData.token_id}`
              )
            }
          >
            <BoltIcon className="text-[20px]" />
            Buy Now
          </Box>
        </Box>
      </Box>
      <Box className="dark:bg-dark-mode bg-light-mode p-3 rounded mt-5 py-5">
        <Box className="flex justify-between items-center w-full gap-10 flex-wrap">
          <PriceTag title="Mint Date">{formattedDate}</PriceTag>
          <PriceTag title="Past Owners">
            <Typography className="text-light-purple">
              {data?.past_owners?.length}
            </Typography>
          </PriceTag>
          <PriceTag title="Current Holding Time">
            <Typography className="text-light-purple">
              {GetDate(data?.start_holding_time) || "--"}
            </Typography>
          </PriceTag>
        </Box>
      </Box>
    </Box>
  );
};

export default NFTPricing;
