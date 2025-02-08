import EthIcon from "components/Icon/crypto-icon/EthIcon";
import * as React from "react";

interface PerformerProps {
  data: any;
}

const Performer: React.FC<PerformerProps> = ({ data }) => {
  return (
    <div
      className="flex gap-5 justify-between px-3 py-2 w-full last:border-b-0 
                      border-b-[1px] border-light-black-01 dark:border-dark-black-01 bg-white dark:bg-dark-secondary-dark hover:bg-light-black-light dark:hover:bg-dark-black-light"
    >
      <div className="flex gap-2 text-sm font-medium whitespace-nowrap text-black dark:text-white">
        {/* <img
          loading="lazy"
          src={avatarSrc}
          alt={`Avatar for ${address}`}
          className="shrink-0 aspect-square h-10 rounded-full"
        /> */}
        <div className="my-auto">{data?.address?.slice(0, 8)}</div>
      </div>
      <div className="flex flex-col self-start text-right">
        <div className="flex gap-0.5 justify-center items-center self-end text-sm font-medium whitespace-nowrap text-black dark:text-white">
          <div className="grow">{data?.volume?.toFixed(3)}</div>
          <EthIcon className="fill-grey w-4 h-4" />
        </div>
        <div className="text-xs leading-5 text-slate-500">
          {/* {transactionCount} Transactions */}
          {data?.count} Transactions
        </div>
      </div>
    </div>
  );
};

export default Performer;
