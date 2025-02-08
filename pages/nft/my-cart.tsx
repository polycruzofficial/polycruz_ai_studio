import axios from "axios";
import Layout from "components/ui/Layout";
import api from "pages/api/api";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { Box, Checkbox, CircularProgress, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import AppCard from "components/AppCard";
import ToolTip from "components/ToolTip";
import { optimizeImage } from "hooks/optmizeImage";
import Link from "next/link";
import { useRouter } from "next/router";
import React, { useEffect, useState, useContext } from "react";
import { Execute, getClient } from "@reservoir0x/reservoir-sdk";
import { useWalletClient } from "wagmi";
import { GlobalContext } from "context/GlobalState";
import { useCart, useMyCartList } from "hooks/cart"; // Removed useBuyToken import
import RemoveIcon from "@mui/icons-material/Remove";
import AppButton from "components/AppButton";

const Item = ({ item, action }: any) => {
  const router = useRouter();
  return (
    <Box className="flex relative border  items-center flex-col rounded-xl dark:border-bright-grey border-pale-silver  dark:bg-light-blue bg-white mt-1 overflow-hidden ">
      <Box
        className="h-[30px] w-[30px] rounded-full absolute top-2 right-2  dark:bg-light-blue bg-white flex justify-center items-center cursor-pointer"
        onClick={() => action("REMOVE", `${item.id}`)}
      >
        <RemoveIcon className="text-[20px]" />
      </Box>
      <img
        src={item?.image}
        alt=""
        className="object-top  h-[230px] w-full cursor-pointer"
        onClick={() =>
          router.push(`/${item.contract_address}/${item.token_id}`)
        }
      />
      <Box className="rounded-t-xl mt-[-20px] dark:bg-dark-mode bg-light-mode w-full py-1 px-3">
        <Box className="flex justify-between">
          <ToolTip showText={item?.name}>
            <Typography className="mt-1">
              {item?.name.slice(0, 18)}...
            </Typography>
          </ToolTip>
        </Box>

        <Box className="flex justify-between mt-2">
          <Typography>Last Price</Typography>
          {item?.last_price ? (
            item?.last_price?.token_symbol === "ETH" ? (
              <FormatEth
                amount={+item?.last_price?.price.value.toFixed(2)}
                maximumFractionDigits={2}
              />
            ) : (
              <FormatWEth
                amount={+item?.last_price?.price.value.toFixed(2)}
                maximumFractionDigits={2}
              />
            )
          ) : (
            <Typography>--</Typography>
          )}
        </Box>
        <Box className="flex justify-between mt-1">
          <Typography>Rarity Rank</Typography>
          <Box className="dark:bg-light-blue bg-white py-[2px] px-2 rounded-md">
            {`#${item.rarity ?? 0}`}
          </Box>
        </Box>

        <Box
          className="text-center text-light-purple pt-2 mb-2 cursor-pointer"
          onClick={() => action("BUY", `${item.id.replace("/", ":")}`)}
        >
          Buy Now
        </Box>
      </Box>
    </Box>
  );
};

const MyCart = () => {
  const { nftList, removeFromCart } = useCart();
  const {
    viewData: { WETH, ETH },
    totalPrice: { WETH: wePrice, ETH: ePrice },
    loading,
  } = useMyCartList(nftList);

  const handleBuyToken = (id: string) => {
    console.log(`Buying token: ${id}`); // Placeholder for buy token functionality
    // dispatch({
    //   type: "SHOW_TOAST",
    //   payload: {
    //     message: "Buy function is not implemented yet",
    //   },
    // });
  };

  const handleBuyMultipleToken = (items: any[]) => {
    console.log(`Buying multiple tokens: ${items.map(i => i.token).join(", ")}`); // Placeholder for buy multiple tokens functionality
    // dispatch({
    //   type: "SHOW_TOAST",
    //   payload: {
    //     message: "Buy function is not implemented yet",
    //   },
    // });
  };

  return (
    <Layout>
      <Box className="border-t dark:border-bright-grey border-pale-silver pt-2 ">
        {loading && WETH.length + ETH.length === 0 && (
          <center>
            <CircularProgress />
          </center>
        )}
      </Box>
      {ETH.length > 0 && (
        <AppCard header={<Typography variant="h4">ETH Tokens</Typography>}>
          <Box className={`mt-1 grid grid-cols-2 sm:grid-cols-3  xl:grid-cols-5 gap-3`}>
            {ETH?.map((item: any, index: number) => (
              <Item
                key={index}
                item={item}
                action={(type: string, id: string) => {
                  if (type === "BUY") {
                    handleBuyToken(id);
                  } else {
                    removeFromCart(id);
                  }
                }}
              />
            ))}
          </Box>
          <Box className="border-t dark:border-bright-grey border-pale-silver mt-2 pt-2 flex justify-between  max-lg:gap-1 flex-wrap">
            <Box className="flex items-center">
              <Typography className="mr-2">Total Price :</Typography>
              <FormatEth amount={ePrice} maximumFractionDigits={2} />
            </Box>
            <AppButton
              onPress={() =>
                handleBuyMultipleToken(
                  ETH.map((i: any) => ({
                    token: i.id.replace("/", ":"),
                    quantity: 1,
                  }))
                )
              }
            >
              BUY
            </AppButton>
          </Box>
        </AppCard>
      )}
      {WETH.length > 0 && (
        <AppCard header={<Typography variant="h4">WETH Tokens</Typography>}>
          <Box className={`mt-1 grid grid-cols-2 sm:grid-cols-3  xl:grid-cols-5 gap-3`}>
            {WETH?.map((item: any, index: number) => (
              <Item
                key={index}
                item={item}
                action={(type: string, id: string) => {
                  if (type === "BUY") {
                    handleBuyToken(id);
                  } else {
                    removeFromCart(id);
                  }
                }}
              />
            ))}
          </Box>
          <Box className="border-t dark:border-bright-grey border-pale-silver mt-2 pt-2 flex justify-between  max-lg:gap-1 flex-wrap">
            <Box className="flex items-center">
              <Typography className="mr-2">Total Price :</Typography>
              <FormatWEth amount={wePrice} maximumFractionDigits={2} />
            </Box>
            <AppButton
              onPress={() =>
                handleBuyMultipleToken(
                  WETH.map((i: any) => ({
                    token: i.id.replace("/", ":"),
                    quantity: 1,
                  }))
                )
              }
            >
              BUY
            </AppButton>
          </Box>
        </AppCard>
      )}
    </Layout>
  );
};

export default MyCart;
