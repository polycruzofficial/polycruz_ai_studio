import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "lib/utils";
import { FC, ReactNode, useEffect, useState } from "react";

interface Option {
  tabName: string;
  icon?: ReactNode;
  tabPanel?: ReactNode;
}

interface GraphFilterProps {
  categories: Option[];
  shouldApplyBorder?: boolean;
  isLeftBorder?: boolean;
  selectedTabRoundedStyle?: boolean;
  onTabChange: (option: Option) => void;
  placeholder?: any;
  TabsListClassName?: string;
  TabsTriggerClassName?: string;
  DropdownClassName?: string;
  responsiveWidth?: number;
  selectedValue?: any;
  setSelectedValue?: any;
  defaultValue?: any;
  align?: any;
  alignOffset?: number;
}

const GraphFilter: FC<GraphFilterProps> = ({
  categories,
  shouldApplyBorder = false,
  isLeftBorder,
  selectedTabRoundedStyle,
  onTabChange,
  placeholder,
  TabsListClassName,
  TabsTriggerClassName,
  DropdownClassName,
  responsiveWidth = 1220,
  selectedValue,
  setSelectedValue,
  defaultValue = categories[0]?.tabName,
  align = "end",  // "start" | "center" | "end"
  alignOffset = 0,
}) => {

  const [isResponsiveScreen, setIsResponsiveScreen] = useState(false);

  const handleOptionClick = (option: Option) => {
    onTabChange(option);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsResponsiveScreen(window.innerWidth <= responsiveWidth);
    };

    // Initial setup
    handleResize();

    // Listen for window resize events
    window.addEventListener("resize", handleResize);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="flex flex-wrap">
      <Tabs
        defaultValue={defaultValue
          .toLowerCase()
          .replace(/&/g, "")
          .replace(/ /g, "-")}
        // defaultValue={categories[0]?.tabName.toLowerCase()}
        className={`w-full gap-5 flex flex-col h-full justify-center ${isResponsiveScreen
          ? "px-0"
          : isLeftBorder ?
          "px-4 border-light-black-01 dark:border-dark-black-01 border-l" : "px-4"
          }`}
      >
        <div className={`flex flex-wrap rounded-md ${selectedTabRoundedStyle ? "gap-3" : "gap-2"}`}>
          {isResponsiveScreen ? (
            <Select
              defaultValue={defaultValue}
              onValueChange={setSelectedValue}
            >
              <SelectTrigger className={`${DropdownClassName}`}>
                <SelectValue placeholder={placeholder} />
              </SelectTrigger>
              <SelectContent
                align={align}
                alignOffset={alignOffset}
              >
                <SelectGroup>
                  {categories?.map((option, index) => (
                    <SelectItem value={option?.tabName} key={index}>
                      {option?.tabName}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
          ) : (
            <TabsList
              className={cn(
                "bg-transparent flex gap-1 items-center justify-center w-full flex-wrap",
                shouldApplyBorder &&
                "border border-light-black-01 dark:border-dark-black-01 p-1",
                TabsListClassName
              )}
            >
              {categories.map((category, index) => (
                <span key={index}>
                  <TabsTrigger
                    className={cn(
                      "px-1.5 text-base bg-transparent transition-all duration-100 ease-in-out rounded-md font-normal text-grey hover:text-primary-slight-light data-[state=active]:bg-primary10 data-[state=active]:text-primary-slight-light",
                      TabsTriggerClassName
                    )}
                    value={category?.tabName
                      .toLowerCase()
                      .replace(/&/g, "")
                      .replace(/ /g, "-")}
                    onClick={() => handleOptionClick(category)}
                  >
                    {category?.tabName}
                  </TabsTrigger>
                </span>
              ))}
            </TabsList>
            // categories?.map((category, index) => (
            //   <Tab as={Fragment} key={category?.tabName}>
            //     {({ selected }) => (
            //       <button
            //         className={`${
            //           selected
            //             ? `bg-primary bg-opacity-10 text-dark-primary-light ${
            //                 selectedTabRoundedStyle || "rounded-lg"
            //               } ${selectedTabRoundedStyle ? "px-3.5" : "px-1.5"}`
            //             : `${
            //                 shouldApplyBorder ? "dark:text-white" : "text-grey"
            //               }`
            //         } focus-visible:ring-0 px-1 py-1 font-normal`}
            //         onClick={() => handleOptionClick(category)}
            //       >
            //         {category?.tabName}
            //       </button>
            //     )}
            //   </Tab>
            // ))
          )}
        </div>
      </Tabs>
    </div>
  );
};

export default GraphFilter;
