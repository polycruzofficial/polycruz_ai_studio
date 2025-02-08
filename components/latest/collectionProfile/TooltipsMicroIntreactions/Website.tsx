import React, { FC } from "react";
import WebIcon from "components/Icon/WebIcon";
import ToolTip from "components/ToolTip";

interface WebsiteProps {
    iconClass?: string;
}

const Website: FC<WebsiteProps> = ({ iconClass }) => {

    return (
      <div className="flex w-max h-fit">
        <ToolTip showText={["Website"]} list>
          <span
            className={"cursor-pointer"}
          >
            <WebIcon className={iconClass} />
          </span>
        </ToolTip>
      </div>
    );
};

export default Website;
