import React from "react";
import { cn } from "lib/utils";
import Info from "components/latest/info/Info";

interface NFTBrandDetailCardProps {
  className?: string;
  children?: React.ReactNode;
  title?: string;
  subtitle?: string;
  headingVersion?: number;
}

const NFTBrandDetailCard = ({
  className,
  children,
  title,
  subtitle,
  headingVersion,
}: NFTBrandDetailCardProps) => {
  return (
    <div
      className={cn(
        "flex flex-col flex-1 p-5 rounded-xl bg-primary-light bg-opacity-20",
        className
      )}
    >
      <div className="flex flex-col gap-[10px]">
        {title && (
          <div
            className={cn(
              "flex gap-1 items-center",
              headingVersion == 2 ? "justify-between" : ""
            )}
          >
            <span
              className={cn(
                "text-[18px] font-semibold text-white",
                headingVersion == 2
                  ? "justify-between text-grey text-[16px] font-medium"
                  : ""
              )}
            >
              {title}
            </span>
            <Info height={5} weight={5} isTooltip={true} />
            {/* <Image src={infoIcon} height={24} width={24} alt="Info Icon" /> */}

            {/* <InfoIcon height={24} width={24} /> */}
          </div>
        )}
        {subtitle && <span className="text-grey font-medium">{subtitle}</span>}
      </div>
      {children}
    </div>
  );
};

export default NFTBrandDetailCard;
