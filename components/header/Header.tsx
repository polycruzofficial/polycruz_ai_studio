import React, { useState } from "react";
import { ConnectWalletButton } from "components/ConnectWalletButton";
import Image from "next/image";
import { useCustomCart } from "../../components/CartContext";
import { useActiveAccount } from "thirdweb/react";
import notificationIcons from "public/icons/header/notification.svg";
import cartIcon from "public/icons/header/cart.svg";
import navLogo from "public/icons/logo.svg";
import { useRouter } from "next/router";
import { Bars3Icon } from "@heroicons/react/20/solid";
import ThemeSwitcher from "./ThemeSwitcher";
import ChainSelection from "./ChainSelection";
import GlobalSearch from "./GlobalSearch";
import SwapTokens from "components/SwapTokens";

type TopHeaderProps = {
  isMenuExpanded: boolean;
  setIsMenuExpanded: React.Dispatch<React.SetStateAction<boolean>>;
};

const Header: React.FC<TopHeaderProps> = ({
  isMenuExpanded,
  setIsMenuExpanded,
}) => {
  const router = useRouter();
  const pathName = router.pathname.split("/");
  const { cartItems, removeFromCart, updateCartItem } = useCustomCart();
  const activeAccount = useActiveAccount();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSwapModalOpen, setIsSwapModalOpen] = useState(false);

  const getTotalPrice = () => {
    return cartItems
      .filter((item) => item.selected)
      .reduce((total, item) => total + item.price * item.quantity, 0)
      .toFixed(4);
  };

  const handleQuantityChange = (
    contract: string,
    tokenId: string,
    change: number
  ) => {
    const item = cartItems.find(
      (item) => item.contract === contract && item.tokenId === tokenId
    );
    if (item) {
      const newQuantity = Math.max(1, item.quantity + change);
      updateCartItem(contract, tokenId, { quantity: newQuantity });
    }
  };

  const handleItemSelect = (contract: string, tokenId: string) => {
    const item = cartItems.find(
      (item) => item.contract === contract && item.tokenId === tokenId
    );
    if (item) {
      updateCartItem(contract, tokenId, { selected: !item.selected });
    }
  };

  const handleItemDelete = (contract: string, tokenId: string) => {
    removeFromCart(contract, tokenId);
  };

  const renderCartItem = (item: any) => {
    const price =
      item.market?.floorAsk?.price?.amount?.native || item.price || 0;
    const totalPrice = (price * item.quantity).toFixed(4);
    return (
      <div
        key={`${item.contract}-${item.tokenId}`}
        className="flex items-center p-3 mb-2 bg-stone-800 rounded-lg"
      >
        <div
          className={`w-5 h-5 mr-2 rounded-full border-2 cursor-pointer ${
            item.selected ? "bg-amber-500 border-amber-500" : "border-stone-500"
          }`}
          onClick={() => handleItemSelect(item.contract, item.tokenId)}
        />
        {item.image && (
          <img
            src={item.image}
            alt={item.name || "Item"}
            className="w-16 h-16 mr-3 object-cover rounded-md"
          />
        )}
        <div className="flex-grow">
          <p className="font-semibold text-stone-100 text-sm">
            {item.name || "Unnamed Item"}
          </p>
          <p className="text-stone-400 text-xs">
            {item.collection?.name || "Unknown Collection"}
          </p>
          <p className="text-amber-400 font-medium mt-1">
            {price > 0 ? `${totalPrice} ETH` : "Price not available"}
          </p>
          <div className="flex items-center mt-2">
            <button
              onClick={() =>
                handleQuantityChange(item.contract, item.tokenId, -1)
              }
              className="text-stone-400 hover:text-stone-100 px-2 py-1 bg-stone-700 rounded-l"
            >
              -
            </button>
            <span className="mx-2 text-stone-100 bg-stone-700 px-3 py-1">
              {item.quantity}
            </span>
            <button
              onClick={() =>
                handleQuantityChange(item.contract, item.tokenId, 1)
              }
              className="text-stone-400 hover:text-stone-100 px-2 py-1 bg-stone-700 rounded-r"
            >
              +
            </button>
          </div>
        </div>
        <button
          onClick={() => handleItemDelete(item.contract, item.tokenId)}
          className="text-stone-400 hover:text-stone-100 ml-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
      </div>
    );
  };

  return (
    <div className="bg-light-black-light dark:bg-dark-black-light dark:border-dark-black-01 border-light-black-01 h-[61px] z-[10] px-4 md:px-6 py-1.5 flex sticky top-0 max-w-full justify-between items-center border-b-[1px]">
      <div className="flex items-center gap-4 xs:gap-6 lg:gap-4 xl:gap-6">
        {/* <ChainSelection /> */}
        <Bars3Icon
          className="h-9 w-9 text-grey lg:hidden cursor-pointer"
          onClick={() => {
            setIsMenuExpanded(!isMenuExpanded);
          }}
        />
        <div className="flex lg:hidden w-full items-center justify-center group-hover:justify-start gap-2">
          <Image
            src={navLogo}
            alt="logo"
            className="w-7 h-7 xs:w-8.5 xs:h-8.5 lg:w-10 lg:h-10"
          />
          <span className="font-sans-serif text-base xs:text-xl font-extrabold dark:text-white">
            Polycruz
          </span>
        </div>
      </div>

      <div className="flex gap-4 xs:gap-6 lg:gap-4 xl:gap-6 items-center justify-center">
        {/* <GlobalSearch /> */}
        <div className="bg-transparent px-[1.17px] pt-[0.92px] pb-[1.42px] flex-col justify-center items-center inline-flex cursor-pointer">
          <ThemeSwitcher />
        </div>
        <button className="px-3 py-1 rounded-md text-xs font-medium bg-[#A49BFF] text-black">
          Share
        </button>
        {/* <div className="bg-transparent px-[1.17px] pt-[0.92px] pb-[1.42px] flex-col justify-center items-center inline-flex cursor-pointer">
          <Image
            src={notificationIcons}
            height={24}
            width={24}
            alt="notifications"
          />
        </div> */}
        {/* <button
          onClick={() => setIsSwapModalOpen(true)}
          className="bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-all duration-300"
        >
          Swap Coins
        </button> */}
        {/* <div className="justify-start items-center gap-2.5 hidden lg:flex">
          <ConnectWalletButton />
        </div> */}

        {/* <div className="relative py-2">
          <button
            className="relative"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            <Image src={cartIcon} height={24} width={24} alt="cart" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
              {cartItems.length}
            </span>
          </button>
          {isCartOpen && (
            <div className="absolute right-0 mt-2 w-96 bg-stone-900 border-solid border-2 border-stone-600 rounded-md shadow-lg z-50">
              <div className="p-4 flex flex-col h-[480px]">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-stone-100">Cart</h3>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="text-stone-400 hover:text-stone-100 text-2xl"
                  >
                    ×
                  </button>
                </div>
                {cartItems.length === 0 ? (
                  <div className="flex-grow flex flex-col items-center justify-center text-stone-400">
                    <svg
                      className="w-16 h-16 mb-4"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                    </svg>
                    <p className="text-lg">No items in your cart</p>
                  </div>
                ) : (
                  <>
                    <div className="flex-grow overflow-y-auto pr-2">
                      {cartItems.map(renderCartItem)}
                    </div>
                    <div className="mt-4 border-t border-stone-700 pt-4">
                      <div className="flex justify-between text-stone-100 mb-2">
                        <span>Total:</span>
                        <span className="font-bold">{getTotalPrice()} ETH</span>
                      </div>
                    </div>
                  </>
                )}
                <button className="mt-4 w-full bg-gradient-to-r from-amber-500 to-amber-600 text-stone-900 py-3 rounded-md hover:from-amber-600 hover:to-amber-700 transition-all duration-300 font-medium shadow-lg transform hover:scale-105">
                  Buy Selected Items
                </button>
                <div className="mt-4 text-center text-xs text-stone-500"></div>
              </div>
            </div>
          )}
        </div> */}
      </div>
      {isSwapModalOpen && <SwapTokens onClose={() => setIsSwapModalOpen(false)} />}
    </div>
  );
};

export default Header;
