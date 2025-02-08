import { Dialog } from "@mui/material";
import { cn } from "lib/utils";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

type CollectionType = {
  title: string;
  image: any;
  subtitle?: string;
  className?: string;
  itemCollection?: any;
};

const CollectionItem = ({
  title,
  subtitle,
  image,
  className,
  itemCollection,
  ...props
}: CollectionType) => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [data, setData] = useState<any>([]);

  const handleDialog = () => {
    setIsDialogOpen(true);
    setData(itemCollection);
  };

  return (
    <>
      <Dialog open={isDialogOpen} onClose={() => setIsDialogOpen(false)}>
        <div
          className={
            data.length <= 1
              ? "flex p-5 gap-5 bg-[#D2CDFF]"
              : "flex flex-wrap p-5 gap-5 bg-[#D2CDFF]"
          }
        >
          {/* <div className="flex flex-wrap p-5 gap-5 bg-[#D2CDFF]"> */}
          {data.map((item: any) => (
            <Link
              key={item.contract} // Use contract as key since link is sometimes empty
              href={item?.link || "#"} // Provide a default value for href
              className={cn(
                "rounded-xl gap-5 flex flex-col overflow-hidden cursor-pointer p-4 transition-all duration-300 ease-in-out bg-white dark:bg-secondary-dark dark:hover:bg-[black]",
                // className,
                "w-full" // Adjust width for responsiveness
              )}
              {...props}
            >
              <div className="flex flex-col">
                <span className="text-[19px] md:text-[22px] font-semibold leading-8 text-black dark:text-white">
                  {item?.name}
                </span>
                <span className="text-sm md:text-base text-light-grey">
                  Chain: {item?.chain}
                </span>
              </div>
              <div className="flex">
                <Image
                  src={item.logo}
                  alt="logo"
                  className="w-full h-56 object-cover rounded-xl"
                />
              </div>
            </Link>
          ))}
        </div>
      </Dialog>

      <div
        onClick={handleDialog}
        className={cn(
          "rounded-xl gap-5 flex flex-col overflow-hidden cursor-pointer p-4 transition-all duration-300 ease-in-out bg-white dark:bg-secondary-dark hover:bg-dark-primary-dark-01 dark:hover:bg-dark-primary-dark-01",
          className
        )}
        {...props}
      >
        <div className="flex flex-col">
          <span className="text-[19px] md:text-[22px] font-semibold leading-8 text-black dark:text-white">
            {title}
          </span>
          <span className="text-sm md:text-base text-light-grey">
            {subtitle}
          </span>
        </div>
        <div className="flex">
          <Image
            src={image}
            alt="logo1"
            className="w-full h-56 object-cover rounded-xl"
          />
        </div>
      </div>
    </>
  );
};

export default CollectionItem;
