import React, { FC, ReactNode } from "react";

interface Category {
  tabName: any;
  tabPanel?: string;
  // Add other properties as needed
}

interface ViewProps {
  className?: string;
  categories?: Category[];
  children?: ReactNode;
  setSelectedTab: (index: number) => void;
  selectedTab: number;
}

const View: FC<ViewProps> = ({
  className,
  categories,
  children,
  setSelectedTab,
  selectedTab,
}) => {
  return (
    <>
      <div className="flex flex-wrap">
        <div
          className={`flex justify-center items-center border-light-black-01  dark:border-dark-black-01 border rounded`}
        >
          {categories?.map((category, index) => (
            <div
              key={index}
              className={`asd h-full flex items-center cursor-pointer ${className} ${
                selectedTab === index &&
                "py-1.5  dark:text-white bg-violet-400 bg-opacity-20  text-dark-primary-light h-full flex justify-center items-center"
              }`}
              onClick={() => setSelectedTab(index)}
            >
              <button className="flex justify-center items-center">
                {category?.tabName}
              </button>
            </div>
          ))}
        </div>
      </div>
      <div>{children}</div>
    </>
  );
};

export default View;
