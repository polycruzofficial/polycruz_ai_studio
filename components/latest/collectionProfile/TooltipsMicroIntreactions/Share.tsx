import React, { FC, useState } from "react";
import ShareIcon from "components/Icon/ShareIcon";
import ToolTip from "components/ToolTip";

interface ShareProps {
    iconClass?: string;
}

const Share: FC<ShareProps> = ({ iconClass }) => {

    return (
        <div className="flex w-max h-fit">
            <ToolTip showText={['Share']} list>
                <span
                    className={'cursor-pointer'}
                >
                    <ShareIcon className={iconClass} />
                </span>
            </ToolTip>
        </div>
    );
};

export default Share;
