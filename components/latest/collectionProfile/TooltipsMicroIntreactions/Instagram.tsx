import React, { FC } from "react";
import InstagramIcon from "components/Icon/InstagramIcon";
import ToolTip from "components/ToolTip";

interface InstagramProps {
    iconClass?: string;
}

const Instagram: FC<InstagramProps> = ({ iconClass }) => {

    return (
        <div className="flex w-max h-fit">
            <ToolTip showText={['Instagram']} list>
                <span
                    className={'cursor-pointer'}
                >
                    <InstagramIcon className={iconClass} />
                </span>
            </ToolTip>
        </div>
    );
};

export default Instagram;
