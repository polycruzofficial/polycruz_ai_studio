import React, { PropsWithChildren } from "react";

type Props = PropsWithChildren<{
  className?: string;
}>;

const CustomRow = ({ children, className }: Props) => {
  return (
    <div className="flex min-h-[40px] px-2 text-sm border-b border-light-black-01 dark:border-dark-secondary-dark bg-light-black-light hover:bg-white-light dark:bg-dark-black-light dark:hover:bg-dark-secondary-dark">
      {children}
    </div>
  );
};

export default CustomRow;
