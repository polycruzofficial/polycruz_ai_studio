import { Box, Checkbox, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import { optimizeImage } from "hooks/optmizeImage";
import { GetDate } from "lib/date";
import Link from "next/link";
import React from "react";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import AppButton from "components/AppButton";
import { useCart } from "hooks/cart"; // Removed useBuyToken import

type Props = {
  list: any;
  loading: boolean;
  selectedItems: number[];
  setSelected: (v: number) => void;
  onScrollEnd: () => void;
};

const Item = ({ item, children, onAction }: any) => (
  <Box className="flex items-center border-b dark:border-bright-grey border-pale-silver py-1 mt-1 min-h-[40px]">
    <Box className="flex-[0.15]">{children}</Box>
    <Link
      href={`/${item.contract_address}/${item.token_id}`}
      className="flex-[1.5] flex gap-2 items-center px-4"
    >
      <img
        src={optimizeImage(item.image, 140)}
        alt="img"
        className="h-[30px] w-[30px] rounded-full object-cover"
      />
      <Typography>{item.name}</Typography>
    </Link>
    <Box className="flex-1 flex justify-center">
      {`#${item.rarity?.rank ?? 0}`}
    </Box>

    <Box className="flex-1 flex justify-center">
      {item?.last_sale ? (
        item?.last_sale?.token_symbol === "ETH" ? (
          <FormatEth
            amount={+item?.last_sale?.price.value.toFixed(2)}
            maximumFractionDigits={2}
          />
        ) : (
          <FormatWEth
            amount={+item?.last_sale?.price.value.toFixed(2)}
            maximumFractionDigits={2}
          />
        )
      ) : (
        <Typography>--</Typography>
      )}
    </Box>
    <Box className="flex-1 flex justify-center">{item.traits.length}</Box>
    <Box className="flex-1 flex justify-start whitespace-nowrap">
      {GetDate(item?.last_sale?.time) || "--"}
    </Box>
    <Box className="flex gap-2 items-center">
      <Box
        className="text-center text-light-purple cursor-pointer"
        onClick={() => onAction("CART", item)}
      >
        <ShoppingCartIcon />
      </Box>
      <Box
        className="bg-light-purple px-2 text-white rounded border-2 border-light-purple cursor-pointer text-center"
        onClick={() =>
          onAction("BUY", `${item.contract_address}:${item.token_id}`)
        }
      >
        Buy
      </Box>
    </Box>
  </Box>
);

const NFTItemRow = ({
  list,
  loading,
  selectedItems,
  setSelected,
  onScrollEnd,
}: Props) => {
  const { addNFtToCart } = useCart();

  const onScroll = ({ target }: any) => {
    if (
      target.scrollHeight - target.scrollTop < target.clientHeight + 100 &&
      !loading
    ) {
      onScrollEnd();
    }
  };

  const handleBuyToken = (data: any) => {
    console.log(`Buying token: ${data}`); // Placeholder for buy token functionality
    // dispatch({
    //   type: "SHOW_TOAST",
    //   payload: {
    //     message: "Buy function is not implemented yet",
    //   },
    // });
  };

  return (
    <Box className="overflow-hidden">
      <Box className="flex py-2 dark:bg-table-heading bg-light-table-heading border dark:border-bright-grey border-pale-silver px-2">
        <Typography className="flex-[0.15]"></Typography>
        <Typography className="flex-[1.5] pl-10 px-4">NFT</Typography>
        <Typography className="flex-1 text-center">Rarity</Typography>
        <Typography className="flex-1 text-center whitespace-nowrap">
          Last Price
        </Typography>
        <Typography className="flex-1 text-center">Owner</Typography>
        <Typography className="flex-1 text-center whitespace-nowrap">
          Holding Time
        </Typography>
        <Typography className="flex-1"></Typography>
      </Box>
      <Box className="nft-list-box-row" onScroll={onScroll} id="list-box-main">
        {list?.map((item: any, index: number) => (
          <Item
            key={index}
            item={item}
            onAction={(type: string, data: any) => {
              if (type == "BUY") {
                handleBuyToken(data);
              } else {
                addNFtToCart(data);
              }
            }}
          >
            <Checkbox
              className="p-0 text-light-purple"
              sx={{
                "&.Mui-checked": {
                  color: "#7367f0",
                },
              }}
              defaultChecked={selectedItems.includes(index)}
              checked={selectedItems.includes(index)}
              onClick={() => setSelected(index)}
            />
          </Item>
        ))}
      </Box>
    </Box>
  );
};

export default NFTItemRow;
