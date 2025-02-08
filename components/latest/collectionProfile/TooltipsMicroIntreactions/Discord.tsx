import React, { FC } from "react";
import DiscordIcon from "components/Icon/DiscordIcon";
import ToolTip from "components/ToolTip";

interface DiscordProps {
    iconClass?: string;
}

const Discord: FC<DiscordProps> = ({ iconClass }) => {

    return (
        <div className="flex w-max h-fit">
            <ToolTip showText={['Discord']} list>
                <span
                    className={'cursor-pointer'}
                >
                    <DiscordIcon className={iconClass} />
                </span>
            </ToolTip>
        </div>
    );
};

export default Discord;
