import { Card } from "@/components/ui/card";
import Info from "components/latest/info/Info";
import EthIcon from "assets/icons/others/EthIcon";
import TrendingUpIcon from "assets/icons/others/TrendingUpIcon";

interface ExploreCardNames {
  cardName: string;
  amount: any;
  value: any;
  time: any;
}
const CardComp = ({
  item,
  ...props
}: { item: ExploreCardNames } & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <Card
      className="grow shrink basis-0 p-5 gap-2.5 dark:bg-dark-secondary-dark dark:border-dark-black-01 bg-white-light rounded-xl border border-light-black-01 flex-col justify-start items-start inline-flex"
      {...props}
    >
      <div className="w-full justify-between items-center gap-1.5 inline-flex">
        <div className="text-light-white-light dark:text-white-light text-base font-semibold">
          {item.cardName}
        </div>
        <div className="justify-start items-center gap-1.5 flex">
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
        </div>
      </div>
      <div className="self-stretch flex-col justify-center items-start gap-2.5 flex">
        <div className="text-black dark:text-white text-[22px] font-semibold">
          {item?.amount}
        </div>
        <div className="justify-start items-center gap-2.5 inline-flex">
          <div className="dark:text-dark-green text-light-green text-sm font-normal leading-snug">
            {item?.value} ({item?.time})
          </div>
          <TrendingUpIcon className=" dark:fill-dark-green fill-light-green" />
        </div>
      </div>
    </Card>
  );
};

export default CardComp;
