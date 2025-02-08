import EthIcon from "components/Icon/crypto-icon/EthIcon";
import ToolTip from "components/ToolTip";
import { GetDate } from "lib/date";
import React from "react";

export interface HolderItemProps {
  data: any;
}

const HolderItem: React.FC<HolderItemProps> = ({ data }) => (
  <div
    className="flex gap-5 justify-between px-3 py-2 w-full last:border-b-0 
                      border-b-[1px] border-light-black-01 dark:border-dark-black-01 bg-white dark:bg-dark-secondary-dark hover:bg-light-black-light dark:hover:bg-dark-black-light"
  >
    <div className="flex gap-2 text-sm font-medium whitespace-nowrap text-black dark:text-white">
      <img
        loading="lazy"
        src={data?.token?.tokenImage}
        alt={data?.token?.tokenName}
        className="shrink-0 aspect-square h-10"
      />
      <div className="flex-1 gap-2 text-sm font-medium whitespace-nowrap text-zinc-50">
        <div className="my-auto">
          {data?.token?.tokenName?.length > 20 ? (
            <ToolTip showText={data?.token?.tokenName}>
              {data?.token?.tokenName.slice(0, 20)}...
            </ToolTip>
          ) : (
            data?.token?.tokenName
          )}
        </div>
        <div className="my-auto">{data?.token?.tokenId}</div>
      </div>
    </div>
    <div className="flex flex-col self-start text-right">
      <div className="flex gap-0.5 justify-center items-center text-sm font-medium whitespace-nowrap text-black dark:text-white">
        <div className="grow">{data?.price?.amount?.decimal?.toFixed(3)}</div>
        <EthIcon className="fill-grey w-4 h-4" />
      </div>
      <div className="text-xs leading-5 text-slate-500">
        {GetDate(new Date(data?.timestamp).getTime())}{" "}
      </div>
    </div>
  </div>
);

export default HolderItem;
