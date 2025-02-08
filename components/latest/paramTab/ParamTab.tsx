import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tab } from "@headlessui/react";
import { cn } from "lib/utils";
import { FC, Fragment, ReactNode, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

function classNames(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

interface Option {
  tabName: string;
  icon?: ReactNode;
  tabPanel: ReactNode;
}

interface ParamTabProps {
  categories: Option[];
  isBackground?: boolean;
  backgroundClass?: string;
  TabListClass?: string;
  TabClass?: string;
  slidesPerView?: number;
  responsiveSize?: number;
  defaultIndex?: number;
  allowDropdown?: boolean;
}

const ParamTab: FC<ParamTabProps> = ({
  categories,
  isBackground,
  backgroundClass,
  TabListClass,
  TabClass,
  slidesPerView,
  responsiveSize,
  defaultIndex,
  allowDropdown,
}) => {
  const [dropdownSelected, setDropdownSelected] = useState<Option>(
    categories[0]
  );
  const [isOpen, setIsOpen] = useState(false);
  const [isResponsiveScreen, setIsResponsiveScreen] = useState(false);

  const handleOptionClick = (option: Option) => {
    setDropdownSelected(option);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsResponsiveScreen(window.innerWidth <= (responsiveSize || 768));
    };

    // Initial setup
    handleResize();

    // Listen for window resize events
    window.addEventListener("resize", handleResize);

    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [responsiveSize]);

  return (
    <>
      {isBackground ? (
        <div className="flex">
          <Tab.Group
            as="div"
            className={backgroundClass}
            defaultIndex={defaultIndex}
          >
            <div className="flex gap-2 w-auto rounded-md">
              {isResponsiveScreen && allowDropdown ? (
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value={"Standard"}>Standard</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              ) : (
                <Tab.List
                  className={cn(
                    "w-full p-1 flex rounded-md bg-white-light dark:bg-dark-secondary-dark",
                    TabListClass
                  )}
                >
                  {categories?.map((category, index) => (
                    <Tab as={Fragment} key={index}>
                      {({ selected }) => (
                        <button
                          // className={`${selected
                          //   ? " bg-light-primary-light text-white-light dark:bg-dark-black-light"
                          //   : "text-grey bg-dark-black-01"
                          //   } text-sm w-full py-1.5 rounded-md focus-visible:ring-0`}
                          className={cn(
                            `${selected
                              ? "text-black dark:text-white-light bg-light-black-light dark:bg-dark-black-light"
                              : "text-grey"
                            } text-sm w-full py-1.5 rounded-md focus-visible:ring-0 focus:outline-none`,
                            TabClass
                          )}
                        >
                          {category?.tabName}
                        </button>
                      )}
                    </Tab>
                  ))}
                </Tab.List>
              )}
            </div>
            <Tab.Panels>
              {categories?.map((posts, idx) => (
                <Tab.Panel
                  key={idx}
                  className="text-light-white-light dark:text-white-light"
                >
                  {posts?.tabPanel}
                </Tab.Panel>
              ))}
            </Tab.Panels>
          </Tab.Group>
        </div>
      ) : (
        <div className="">
          <Tab.Group defaultIndex={defaultIndex}>
            {isResponsiveScreen ? (
              <Swiper
                slidesPerView={slidesPerView}
                watchSlidesProgress={true}
                className={`mySwiper overflow-hidden ${backgroundClass}`}
              >
                <Tab.List className={`flex flex-wrap space-x-1`}>
                  {categories?.map((category, index) => (
                    <SwiperSlide key={index} className="">
                      <Tab
                        key={index}
                        className={({ selected }) =>
                          classNames(
                            "px-3 py-4 text-base font-medium leading-5 focus:outline-none",
                            selected
                              ? " border-b-2 text-light-white-light dark:text-white-light border-dark-primary-light"
                              : "text-grey"
                          )
                        }
                      >
                        {category?.tabName}
                      </Tab>
                    </SwiperSlide>
                  ))}
                </Tab.List>
              </Swiper>
            ) : (
              <Tab.List
                className={`flex flex-wrap space-x-1 ${backgroundClass}`}
              >
                {categories?.map((category, index) => (
                  <Tab
                    key={index}
                    className={({ selected }) =>
                      classNames(
                        "px-3 py-4 text-base font-medium leading-5 focus:outline-none",
                        selected
                          ? " border-b-2 text-light-white-light dark:text-white-light border-dark-primary-light"
                          : "text-grey"
                      )
                    }
                  >
                    {category?.tabName}
                  </Tab>
                ))}
              </Tab.List>
            )}
            <Tab.Panels className="w-full">
              {categories?.map((posts, idx) => (
                <Tab.Panel
                  key={idx}
                  className="text-light-white-light dark:text-white-light"
                >
                  {posts?.tabPanel}
                </Tab.Panel>
              ))}
            </Tab.Panels>
          </Tab.Group>
        </div>
      )}
    </>
  );
};

export default ParamTab;
