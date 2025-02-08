import Image from "next/image";
import React, { FC } from "react";
import ethereumIcon from "public/icons/card/ethereum.svg";
import growthUpIcon from "public/icons/growth/up.svg";
import Info from "../info/Info";

interface CardProps {
  variant?: number;
  hideEndDiv?: boolean;
}

const CustomCards: FC<CardProps> = ({ hideEndDiv }) => {
  return (
    <div className="dark:bg-secondary-dark bg-white rounded-xl p-5 flex flex-col gap-2">
      <div className="flex flex-col gap-[10px] items-start">
        <div className="flex flex-col gap-1">
          <div className="flex gap-2 items-center">
            <span className="font-semibold">NFT Asset</span>
            <Info height={5} weight={5} isTooltip={true} />
            {!hideEndDiv && (
              <Image height={24} width={24} src={ethereumIcon} alt="Etherum" />
            )}
          </div>
          {hideEndDiv ? (
            <div className="flex gap-[6px] items-center">
              <span className="text-black dark:text-white">350</span>
            </div>
          ) : (
            <div className="flex gap-[6px] items-center">
              <span className="text-indication-green">+60,770 (24h)</span>
              <Image height={24} width={24} src={growthUpIcon} alt="Etherum" />
            </div>
          )}
        </div>
        {!hideEndDiv && (
          <span className="text-[22px] font-semibold">146,604,426</span>
        )}
      </div>

      {!hideEndDiv && <div className="w-full h-20 bg-grey"></div>}
    </div>
  );
};

export default CustomCards;
