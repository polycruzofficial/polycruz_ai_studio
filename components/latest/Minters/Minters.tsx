import * as React from "react";
import { CheckBadgeIcon } from "@heroicons/react/20/solid";
import EthIcon from "components/Icon/crypto-icon/EthIcon";

interface MintersProps {
  avatarSrc: string;
  title: string;
  mints: number;
  ethCount: number;
}

const Minters: React.FC<MintersProps> = ({
  avatarSrc,
  title,
  mints,
  ethCount,
}) => {
  return (
    <div className="flex gap-5 justify-between px-3 py-2 w-full last:border-b-0 
                      border-b-[1px] border-light-black-01 dark:border-dark-black-01 bg-white dark:bg-dark-secondary-dark hover:bg-light-black-light dark:hover:bg-dark-black-light">
      <div className="flex gap-2 text-sm font-medium whitespace-nowrap text-black dark:text-white">
        <img
          loading="lazy"
          src={avatarSrc}
          alt={`Avatar for ${title}`}
          className="shrink-0 aspect-square h-10 rounded-full"
        />
        <div className="flex items-center my-auto">
          {title}
          <CheckBadgeIcon className="h-5 w-5 text-light-primary-light dark:text-dark-primary-light mx-2" />
        </div>
      </div>
      <div className="flex flex-col self-start text-right">
        <div className="flex gap-0.5 justify-center self-end text-sm font-medium whitespace-nowrap text-black dark:text-white">
          <div className="grow">{mints} Mints</div>

        </div>
        <div className="flex items-center gap-1 text-xs leading-5 text-slate-500">
          {ethCount} <EthIcon className="fill-grey w-4 h-4" /> Transactions
        </div>
      </div>
    </div>
  );
};

export default Minters;
