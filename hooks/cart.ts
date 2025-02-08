import api from "pages/api/api";
import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getClient } from "@reservoir0x/reservoir-sdk";
import { useAccount, useWalletClient } from "wagmi";
import { GlobalContext } from "context/GlobalState";

type CartItem = {
  id: string;
  image: string;
  name: string;
  rarity: string;
};

type BuyItemType = {
  token: string;
  quantity: number;
};

export const useCart = () => {
  const { dispatch } = useContext(GlobalContext);
  const [nftList, setNftList] = useState<CartItem[]>([]);

  useEffect(() => {
    setNftList(
      localStorage
        .getItem("nft-cart")
        ?.split("|")
        .map((i) => JSON.parse(i)) || []
    );
  }, []);

  const addNFtToCart = useCallback(
    (item: any) => {
      if (item) {
        const cart = [...nftList];
        if (
          !cart.find(
            (e) => e.id === `${item.contract_address}/${item.token_id}`
          )
        ) {
          const list = [
            ...cart,
            {
              id: `${item.contract_address}/${item.token_id}`,
              image: item.image,
              name: item.name,
              rarity: item.rarity.rank,
            },
          ];

          setNftList(list);
          localStorage.setItem(
            "nft-cart",
            list
              .map((i) => JSON.stringify(i))
              .join("|")
              .toString()
          );

          dispatch({
            type: "SHOW_TOAST",
            payload: {
              type: "success",
              message: "Nft Added to Cart!! ",
            },
          });
        } else {
          dispatch({
            type: "SHOW_TOAST",
            payload: {
              message: "Nft already exist in cart",
            },
          });
        }
      } else {
        dispatch({
          type: "SHOW_TOAST",
          payload: {
            message: "Invalid Nft",
          },
        });
      }
    },
    [nftList]
  );

  const removeFromCart = (item: string) => {
    const list = nftList.filter((i) => i.id !== item);
    localStorage.setItem(
      "nft-cart",
      list
        .map((i) => JSON.stringify(i))
        .join("|")
        .toString()
    );
    setNftList(list);
  };
  return { nftList, addNFtToCart, removeFromCart };
};

export const useMyCartList = (nftList: CartItem[]) => {
  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(false);

  const viewData = useMemo(
    () =>
      data.reduce(
        (obj: any, itm: any) => {
          const type = itm.last_price.token_symbol;
          return { ...obj, [type]: [...obj[type], itm] };
        },
        { ETH: [], WETH: [] }
      ),
    [data]
  );

  const totalPrice = useMemo(
    () => ({
      ETH: viewData.ETH.reduce(
        (t: number, i: any) => t + (+i?.last_price?.price?.value || 0),
        0
      ).toFixed(2),
      WETH: viewData.WETH.reduce(
        (t: number, i: any) => t + (+i?.last_price?.price?.value || 0),
        0
      ).toFixed(2),
    }),
    [viewData]
  );

  useEffect(() => {
    const fetchNftCart = async () => {
      setLoading(true);

      const cartList = nftList.map((item) => `/nft/${item.id}/metrics`);

      const delay = (time: number) =>
        new Promise((resolve) => setTimeout(resolve, time));

      const chunks = [];
      for (let i = 0; i < cartList.length; i += 3) {
        chunks.push(cartList.slice(i, i + 3));
      }

      const results: any = [];
      await chunks.reduce(async (previousPromise, currentChunk) => {
        await previousPromise;

        const apiCalls = currentChunk.map((url) => api.get(url));
        const batchResults = await Promise.all(apiCalls);
        results.push(...batchResults);

        await delay(500);

        return Promise.resolve();
      }, Promise.resolve());
      setLoading(false);

      setData(
        results.map((data: any, i: number) => ({ ...data, ...nftList[i] }))
      );
    };

    if (data.length < nftList.length) {
      fetchNftCart();
    } else {
      setData([...data.filter((i: any) => nftList.find((e) => i.id === e.id))]);
    }
  }, [nftList]);

  return { data, loading, totalPrice, viewData };
};


