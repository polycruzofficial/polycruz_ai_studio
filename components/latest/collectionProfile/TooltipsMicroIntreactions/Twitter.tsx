import React, { FC } from "react";
import TwitterIcon from "components/Icon/TwitterIcon";
import ToolTip from "components/ToolTip";

interface TwitterProps {
    iconClass?: string;
}

const Twitter: FC<TwitterProps> = ({ iconClass }) => {

    return (
      <div className="flex w-max h-fit">
        <ToolTip showText={["Twitter"]} >
          <span
            className={"cursor-pointer"}
          >
            <TwitterIcon className={iconClass} />
          </span>
        </ToolTip>
      </div>
    );
};

export default Twitter;
