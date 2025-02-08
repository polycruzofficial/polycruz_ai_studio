import React from "react";
import OpenSeaIcon from "components/Icon/OpenSeaIcon";
import ToolTip from "components/ToolTip";

interface OpenSeaProps {
    iconClass?: string;
}

const OpenSea: React.FC<OpenSeaProps> = ({ iconClass }) => {

    return (
        <div className="flex w-max h-fit">
            <ToolTip showText={['OpenSea']} list>
                <span
                    className={'cursor-pointer'}
                >
                    <OpenSeaIcon className={iconClass} />
                </span>
            </ToolTip>
        </div>
    );
};

export default OpenSea;
