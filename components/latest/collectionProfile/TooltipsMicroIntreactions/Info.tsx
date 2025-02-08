import React, { FC, useState } from "react";
import InfoQuestionIcon from "components/Icon/InfoQuestionIcon";
import InfoIcon from "components/Icon/InfoIcon";
import ToolTip from "components/ToolTip";

interface InfoProps {
  height?: number;
  weight?: number;
  iconType?: "questionMark" | "default";
  iconColor?: string;
}

const Info: FC<InfoProps> = ({ height, weight, iconType, iconColor }) => {
  const [isInfo] = useState(false);

  return (
    <div className="flex w-max">
      <ToolTip showText={"Info"}>
        <span className={"cursor-pointer"}>
          {iconType === "questionMark" ? (
            <InfoQuestionIcon
              className={`h-${height || 6} w-${weight || 6} 
                  ${
                    !iconColor &&
                    (isInfo
                      ? "fill-light-primary-light dark:fill-dark-primary-light"
                      : "fill-grey hover:fill-light-primary-light dark:hover:fill-dark-primary-light")
                  }
                  ${iconColor && iconColor}
                `}
            />
          ) : (
            <InfoIcon
              className={`h-${height || 6} w-${weight || 6} 
                  ${
                    !iconColor &&
                    (isInfo
                      ? "fill-light-primary-light dark:fill-dark-primary-light"
                      : "fill-grey hover:fill-light-primary-light dark:hover:fill-dark-primary-light")
                  }
                  ${iconColor && iconColor}
                `}
            />
          )}
        </span>
      </ToolTip>
    </div>
  );
};

export default Info;
