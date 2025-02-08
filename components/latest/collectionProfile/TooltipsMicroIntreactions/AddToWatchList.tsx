import React, { FC, useState } from "react";
import FilledHeartIcon from "components/Icon/FilledHeartIcon";
import UnFilledHeartIcon from "components/Icon/UnFilledHeartIcon";
import { StarIcon as FilledStarIcon } from "@heroicons/react/20/solid";
import { StarIcon as UnFilledStarIcon } from "@heroicons/react/24/outline";
import ToolTip from "components/ToolTip";
import { useCompare } from "context/CompareContext";

interface AddToWatchListProps {
  disabled?: boolean;
  height?: number;
  weight?: number;
  icon?: string;
  contractAddress?: any;
  compareTab?: any;
}

const AddToWatchList: FC<AddToWatchListProps> = ({
  disabled,
  height,
  weight,
  icon,
  contractAddress,
  compareTab,
}) => {
  const { addToCompareList, gamefiAddToCompareList } = useCompare();
  const [isFilled, setIsFilled] = useState(false);

  const handleHeartIconClick = () => {
    if (!disabled) {
      setIsFilled(!isFilled);
    }
  };

  const comparisionTabs = (compareTab: any) => {
    switch (compareTab) {
      case "homeTab":
        addToCompareList(contractAddress);
        break;
      case "gamefiTab":
        gamefiAddToCompareList(contractAddress);
        break;
      default:
        break;
    }
  };

  const addToCompare = () => {
    if (!disabled) {
      comparisionTabs(compareTab);
    }
  };

  return (
    <div className="flex w-max">
      <ToolTip
        showText={[
          `${
            icon === "star"
              ? isFilled
                ? "Remove from Compare"
                : "Add to Compare"
              : isFilled
              ? "Remove from Favourite"
              : "Add to Favourite"
          }`,
        ]}
        list
      >
        <span
          className={`${!disabled && "cursor-pointer"}`}
          onClick={handleHeartIconClick}
        >
          {icon === "star" ? (
            disabled ? (
              <FilledStarIcon
                className={`h-${height || 6} w-${
                  weight || 6
                } fill-grey dark:fill-dark-black-01`}
              />
            ) : isFilled ? (
              <FilledStarIcon
                className={`h-${height || 6} w-${weight || 6} fill-yellow`}
              />
            ) : (
              <span onClick={addToCompare}>
                <UnFilledStarIcon
                  className={`h-${height || 6} w-${
                    weight || 6
                  } stroke-grey fill-transparent`}
                />
              </span>
            )
          ) : disabled ? (
            <FilledHeartIcon
              className={`h-${height || 6} w-${
                weight || 6
              } fill-grey dark:fill-dark-black-01`}
            />
          ) : isFilled ? (
            <FilledHeartIcon
              className={`h-${height || 6} w-${weight || 6} fill-dark-red`}
            />
          ) : (
            <UnFilledHeartIcon
              className={`h-${height || 6} w-${
                weight || 6
              } stroke-grey fill-transparent`}
            />
          )}
        </span>
      </ToolTip>
    </div>
  );
};

export default AddToWatchList;
