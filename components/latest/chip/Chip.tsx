import React, { FC } from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

interface ChipProps {
  // chips: Array<{ label?: string; text?: string }>;
  // setChips?: Dispatch<SetStateAction<Array<{ label?: string; text?: string }>>>;
  // chips: Array<{ label: string; text: string }>;
  // setChips: React.Dispatch<React.SetStateAction<Array<{ label: string; text: string }>>>;
  chips?: Array<any>;
  setChips?: React.Dispatch<React.SetStateAction<Array<any>>>;
  isIcon?: boolean;
  clearable?: boolean;
  chipClass?: string;
  className?: string;
}

const Chip: FC<ChipProps> = ({
  chips = [],
  setChips,
  isIcon,
  clearable,
  chipClass = "",
  className = "",
}) => {
  const handleRemoveChip = (index: number) => {
    if (setChips) {
      const newChips = [...chips];
      newChips.splice(index, 1);
      setChips(newChips);
    }
  };

  return (
    <div className={`flex gap-2 ${className}`}>
      {chips?.map((chip, index) => (
        <div className="group w-max" key={index}>
          <div
            className={`${chipClass} cursor-default rounded-full px-2 py-1 flex items-center text-xs bg-light-black-01 group-hover:bg-dark-primary-light/[0.30] dark:bg-dark-black-01`}
          >
            {chip?.label && (
              <span className="text-grey font-medium">{chip?.label}</span>
            )}
            {chip?.text && (
              <span className="text-black dark:text-white ml-2">
                {chip?.text}
              </span>
            )}
            {isIcon && (
              <XMarkIcon
                className="h-4 w-4 ml-2 text-grey cursor-pointer"
                onClick={() => handleRemoveChip(index)}
              />
            )}
          </div>
        </div>
      ))}
      {chips?.length !== 0 && clearable && setChips && (
        <button
          className="inline-block text-sm text-light-primary-light dark:text-dark-primary-light"
          onClick={() => setChips([])}
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default Chip;
