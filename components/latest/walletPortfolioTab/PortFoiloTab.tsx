import React from "react";
import Info from "../info/Info";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import { Card } from "@/components/ui/card";

interface PortfolioItem {
  title: string;
  value: string;
  iconSrc: string;
  arrowSrc: string;
}

const CardComp = ({ item, ...props }: { item: PortfolioItem } & React.HTMLAttributes<HTMLDivElement>) => {
  return (
    <Card
      className="grow shrink basis-0 p-5 gap-2.5 flex-col justify-start items-start inline-flex rounded-xl
                  border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-secondary-dark bg-white-light"
      {...props}
    >
      <div className="flex gap-2 w-full justify-between items-center">
        <div className="grow my-auto text-base font-semibold whitespace-nowrap text-light-white-light dark:text-white-light">
          {item?.title}
        </div>
        <div className="flex gap-1 justify-between items-center">
          <Info iconType="questionMark" height={5} weight={5} isTooltip={true} />
          <EthIcon className="fill-grey w-5 h-5" />
        </div>
      </div>
      <div className="mt-2.5 text-2xl font-semibold leading-7 text-black dark:text-white">
        {item?.value}
      </div>
    </Card>
  )
}

const PortFoiloTab: React.FC<{ collectionsValue: string, totalSpend: string, totalSales: string, totalTransfers: string, totalBuys: string, totalSells: string, totalMints: string }> = ({ collectionsValue, totalSpend, totalSales, totalTransfers, totalBuys, totalSells, totalMints }) => {
  const topItems: PortfolioItem[] = [
    {
      title: "Collections Value",
      value: collectionsValue,
      iconSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/639bba8ed2ed1bd5556037772db103f5eb9052849143cce71b89ff197bd97c86?",
      arrowSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/268aca6b5f09d8126f77931463d153f1245a4145b5c2d8eaf0394d8e63b5056c?",
    },
    {
      title: "Total Spend",
      value: totalSpend,
      iconSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/fe0af695c8f60cda2bb81e420279029e2ca58321a52050fb9e95303f8ad6c6ab?",
      arrowSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/fc5869c78298b93a223fe057ab967c60fe16a52d0e24bf103ede749beb143efa?",
    },
    {
      title: "Total Sales",
      value: totalSales,
      iconSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/639bba8ed2ed1bd5556037772db103f5eb9052849143cce71b89ff197bd97c86?",
      arrowSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/9be535d66dab932574eabdcf277cce7ceee31f41de7e4c36c1207719ea80a7b1?",
    },
  ];

  const bottomItems: PortfolioItem[] = [
    {
      title: "Transfers",
      value: totalTransfers,
      iconSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/fa2a1efa6ccb202a8a0ffa527c72b67ce7509d5a25f9555d6ca95ecd19f1903b?",
      arrowSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/98b5311665f4015a0ed6fe226d19a03fbd6c9bef6675da04bc98f91ec918812a?",
    },
    {
      title: "Buys",
      value: totalBuys,
      iconSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/fe0af695c8f60cda2bb81e420279029e2ca58321a52050fb9e95303f8ad6c6ab?",
      arrowSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/106efa1a59f3dd572714f7df85c7d38591330a4d153f6f74962033f46441ff75?",
    },
    {
      title: "Mints",
      value: totalMints,
      iconSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/b0f20476f407cd0947b36fe3ae67a023923646bf1064c9a5d4f8b05df63638f2?",
      arrowSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/5995ede75b70cb04634f957c23278c2ae9c7e40c321f591b0dc855d734b4db95?",
    },
    {
      title: "Sells",
      value: totalSells,
      iconSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/fa2a1efa6ccb202a8a0ffa527c72b67ce7509d5a25f9555d6ca95ecd19f1903b?",
      arrowSrc: "https://cdn.builder.io/api/v1/image/assets/TEMP/106efa1a59f3dd572714f7df85c7d38591330a4d153f6f74962033f46441ff75?",
    },
  ];

  return (
    <div className="flex flex-col items-center p-5">
      <div className="flex gap-2.5 self-stretch overflow-auto max-md:max-w-full mb-4">
        {topItems?.map((item, index) => (
          <CardComp key={index} item={item} />
        ))}
      </div>
      <div className="flex gap-2.5 self-stretch overflow-auto max-md:max-w-full">
        {bottomItems?.map((item, index) => (
          <CardComp key={index} item={item} />
        ))}
      </div>
    </div>
  );
};

export default PortFoiloTab;
