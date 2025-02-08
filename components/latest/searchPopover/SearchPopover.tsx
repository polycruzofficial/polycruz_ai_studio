import React, { FC, ReactNode, RefObject } from "react";
import { Popover, Transition } from "@headlessui/react";
import { Fragment } from "react";
// import "assets/css/style.css";

type SearchPopoverProps = {
  children: ReactNode;
  PopupContent: any;
  inputRef: RefObject<HTMLInputElement>;
  position?: "left" | "middle" | "right";
  data?: any;
};

const SearchPopover: FC<SearchPopoverProps> = ({
  children,
  PopupContent,
  inputRef,
  position,
  data,
}) => {
  const panelPosition = position || "left"; // Default position is 'left'

  const openPopover = () => {
    inputRef?.current?.focus();
  };

  const getPositionClass = () => {
    switch (panelPosition) {
      case "left":
        return "left-0";
      case "middle":
        return "left-1/2 -translate-x-1/2";
      case "right":
        return "right-0";
      default:
        return "left-1/2";
    }
  };

  return (
    <div>
      <Popover>
        {({ open }) => (
          <>
            <Popover.Button onClick={openPopover} as="div">
              {children}
            </Popover.Button>
            <Transition
              as={Fragment}
              enter="transition ease-out duration-200"
              enterFrom="opacity-0 translate-y-1"
              enterTo="opacity-100 translate-y-0"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 translate-y-0"
              leaveTo="opacity-0 translate-y-1"
            >
              <Popover.Panel
                className={`absolute z-30 mt-3 max-w-[26rem] transform px-4 sm:px-0`}
              >
                <div className="overflow-hidden shadow-lg">
                  <div className="grid max-w-[26rem] rounded-lg border border-light-black-01 dark:border-dark-black-01 bg-light-black-light dark:bg-dark-black-light ">
                    <PopupContent data={data} />
                  </div>
                </div>
              </Popover.Panel>
            </Transition>
          </>
        )}
      </Popover>
    </div>
  );
};

export default SearchPopover;
