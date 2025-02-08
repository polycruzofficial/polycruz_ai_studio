import React, { useState } from "react";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import NftXIcon from "components/Icon/crypto-icon/NftXIcon";
import CartIcon from "components/Icon/CartIcon";
import CopyIcon from "components/Icon/CopyIcon";
import { PlusIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { useCustomCart } from "../../CartContext";
import { useActiveAccount } from "thirdweb/react";
import Link from "next/link";
import { useParams } from "next/navigation";
import FormatWEth from "components/FormatWEth";
import FormatEth from "components/FormatEth";

const NftCard = ({ selectedTab, data }: any) => {
  const contractId = useParams();

  const [hovered, setHovered] = useState(false);
  const { addToCart } = useCustomCart();
  const activeAccount = useActiveAccount();

  const handleAddToCart = () => {
    if (activeAccount?.address) {
      addToCart({
        contract: data.token.contract,
        tokenId: data.token.tokenId,
        name: data.token.name,
        image: data.token.image,
        price: data.market?.floorAsk?.price?.amount?.native || 0,
        collection: data.token.collection,
        quantity: 1,
        selected: true,
      });
    } else {
      alert("Please connect your wallet to add items to cart.");
    }
  };

  return (
    <div
      className="relative rounded-xl border group overflow-hidden max-w-xs w-auto card-shadow cursor-pointer bg-white dark:bg-dark-secondary-dark dark:border-dark-black-01 border-light-black-01"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="absolute z-20 right-2 top-2">
        <div className="rounded-full w-7 h-7 hidden group-hover:flex items-center justify-center bg-dark-black-light/[0.50]">
          <PlusIcon className="h-5 w-5 text-white" />
        </div>
      </div>
      <Link
        href={`/trendingCollections/asset/${contractId?.id}:${data?.token_id}`}
      >
        <div className="relative overflow-hidden flex-shrink-0">
          <Image
            className={`${
              selectedTab === 2 ? "h-[170px]" : "h-[240px]"
            } z-1 relative w-full transform transition-transform duration-200 group-hover:scale-110`}
            src={data.image}
            width={100}
            height={selectedTab === 2 ? 170 : 240}
            alt={data.token_id}
          />
        </div>
      </Link>
      <div>
        <div className="p-2">
          {/* <p
            className={`${
              selectedTab === 2 ? "text-sm" : "text-md"
            }  truncate text-black dark:text-white mb-2`}
          >
            # {data.token_id}
          </p> */}

          <div className="flex justify-between items-center mb-2">
            <span className={`${selectedTab === 2 ? "text-sm" : "text-md"} `}>
              # {data.token_id}
            </span>
            <div
              className={`${
                selectedTab === 2 ? "text-sm" : "text-md"
              }  text-grey  flex items-center`}
            >
              <span>Rarity #</span>
              <span>{data?.rarity?.rank}</span>
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center">
              <span className={`${selectedTab === 2 ? "text-sm" : "text-md"} `}>
                Last Sale
              </span>
              <span className={`${selectedTab === 2 ? "text-sm" : "text-md"} `}>
                {data.last_sale?.price.payment_token.symbol == "WETH" ? (
                  <FormatWEth
                    amount={data.last_sale?.price.payment_token.decimals}
                  />
                ) : (
                  <FormatEth
                    amount={data.last_sale?.price.payment_token.decimals}
                  />
                )}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className={`${selectedTab === 2 ? "text-sm" : "text-md"} `}>
                Listing
              </span>
              <span className={`${selectedTab === 2 ? "text-sm" : "text-md"} `}>
                <FormatEth amount={data?.best_listing?.value} />
              </span>
            </div>
          </div>
        </div>
        {hovered ? (
          <div className="flex mt-4">
            <div className="group/btn flex w-full">
              <button
                className="w-full flex justify-center items-center font-medium gap-1 sm:gap-2 px-2 py-1.5 text-xs sm:text-sm bg-primary text-white group-hover/btn:bg-white group-hover/btn:text-primary"
                onClick={handleAddToCart}
              >
                <CartIcon
                  className={`h-5 w-5 fill-white group-hover/btn:fill-primary`}
                />
                Add to Cart
              </button>
            </div>
            <button className="bg-light-black-light dark:bg-black px-2.5 py-2">
              <CopyIcon className="w-5 h-5 fill-grey" />
            </button>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
};

export default NftCard;
