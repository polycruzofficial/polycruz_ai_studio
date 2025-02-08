import { Card } from "@/components/ui/card";
import Info from "components/latest/info/Info";
import EthIcon from "assets/icons/others/EthIcon";
import TrendingUpIcon from "assets/icons/others/TrendingUpIcon";
import PercentView from "./ui/PercentView";

interface ExploreCardNames {
  name: any;
  amount: any;
  value: any;
  time: any;
  subAmount: any;
  currency: any;
}
const TrendingCard = ({
  name,
  amount,
  value,
  time,
  subAmount,
  currency,
}: ExploreCardNames) => {
  return (
    <Card className="grow shrink basis-0 p-5 gap-2.5 dark:bg-dark-secondary-dark dark:border-dark-black-01 bg-white-light rounded-xl border border-light-black-01 flex-col justify-start items-start inline-flex">
      <div className="w-full justify-between items-center gap-1.5 inline-flex">
        <div className="text-light-white-light dark:text-white-light text-base font-semibold">
          {name}
        </div>
        {/* <div className="justify-start items-center gap-1.5 flex">
          <div className="flex-col justify-start items-start inline-flex">
            <Info
              height={5}
              weight={5}
              isTooltip={true}
              iconType="questionMark"
            />
          </div>
          <div className="flex-col justify-start items-start inline-flex">
            <EthIcon className="fill-grey w-5 h-5" />
          </div>
        </div> */}
      </div>
      <div className="self-stretch  flex-col justify-start items-start gap-2.5 flex">
        <div className="text-black dark:text-white text-xl md:text-[1.1rem] font-semibold">
          {currency === "USD"
            ? `$${(+amount).toLocaleString()}`
            : (+amount).toLocaleString()}
        </div>
        <div className="justify-center items-center gap-2.5 flex-column">
          <div className="flex justify-start items-center dark:text-dark-green text-light-green text-sm font-normal leading-snug">
            {currency === "USD"
              ? `$${(+subAmount).toLocaleString()}`
              : (+subAmount).toLocaleString()}
          </div>
          <div className="flex justify-center items-center dark:text-dark-green text-light-green text-sm font-normal leading-snug gap-1">
            <PercentView
              value={+value * 100}
              className="text-sm font-normal leading-snug"
            />
            ({time})
            <TrendingUpIcon className=" dark:fill-dark-green fill-light-green" />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TrendingCard;
