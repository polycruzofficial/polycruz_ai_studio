import StarBorderIcon from "@mui/icons-material/StarBorder";
import { Box, Checkbox, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import ToolTip from "components/ToolTip";
import { useCart } from "hooks/cart"; // Removed useBuyToken import
import { optimizeImage } from "hooks/optmizeImage";
import Link from "next/link";
import { useRouter } from "next/router";

type Props = {
  list: any;
  filterVisible: boolean;
  collectionImage: string;
  loading: boolean;
  selectedItems: number[];
  setSelected: (v: number) => void;
  onScrollEnd: () => void;
};

const Item = ({ item, onAction, collectionImage, children }: any) => {
  const router = useRouter();
  return (
    <Box className="flex relative items-center flex-col rounded dark:bg-light-blue bg-white mt-1 overflow-hidden min-h-[340px]">
      <img
        src={item?.image}
        alt=""
        className="object-top min-h-[210px] w-full cursor-pointer"
        onClick={() =>
          router.push(`/${item.contract_address}/${item.token_id}`)
        }
      />
      <Box className="rounded-t-xl mt-[-20px] dark:bg-dark-mode bg-light-mode w-full py-1 px-3">
        <Box className="flex justify-between mt-[-20px] px-1">
          <Box className="h-[30px] w-[30px] rounded-full object-cover dark:bg-light-blue bg-white flex justify-center items-center">
            <img src={collectionImage} alt="" className="rounded-full border" />
          </Box>
        </Box>
        <Box className="flex justify-between">
          <ToolTip showText={item?.name}>
            <Typography className="mt-1">
              {item?.name.slice(0, 18)}...
            </Typography>
          </ToolTip>
          {children}
        </Box>
        <Box className="flex justify-between mt-2">
          <Typography>Last Price</Typography>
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
        <Box className="flex justify-between mt-1">
          <Typography>Rarity Rank</Typography>
          <Box className="dark:bg-light-blue bg-white py-[2px] px-2 rounded-md">
            {`#${item.rarity?.rank ?? 0}`}
          </Box>
        </Box>
        <Box className="flex justify-between">
          <Box
            className="text-center text-light-purple pt-2 mb-2 cursor-pointer"
            onClick={() => onAction("CART", item)}
          >
            Add to Cart
          </Box>
          <Box
            className="text-center text-light-purple pt-2 mb-2 cursor-pointer"
            onClick={() =>
              onAction("BUY", `${item.contract_address}:${item.token_id}`)
            }
          >
            Buy Now
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

const NFTItemCard = ({
  list,
  filterVisible,
  loading,
  collectionImage,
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
    <Box>
      <Box
        className={`nft-list-box-card border-t dark:border-bright-grey border-pale-silver pt-2 grid grid-cols-2 sm:grid-cols-3 ${
          filterVisible ? "xl:grid-cols-3" : " xl:grid-cols-4 2xl:grid-cols-5"
        } gap-1`}
        onScroll={onScroll}
        id="list-box-main"
      >
        {list?.map((item: any, index: number) => (
          <Item
            key={index}
            item={item}
            collectionImage={collectionImage}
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
              defaultChecked={selectedItems.includes(index)}
              checked={selectedItems.includes(index)}
              onClick={() => setSelected(index)}
              sx={{
                "&.Mui-checked": {
                  color: "#7367f0",
                },
              }}
            />
          </Item>
        ))}
      </Box>
    </Box>
  );
};

export default NFTItemCard;
