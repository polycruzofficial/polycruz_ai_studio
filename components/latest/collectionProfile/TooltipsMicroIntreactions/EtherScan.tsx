import React, { FC } from "react";
import EtherScanIcon from "components/Icon/EtherScanIcon";
import ToolTip from "components/ToolTip";

interface EtherScanProps {
    iconClass?: string;
}

const EtherScan: FC<EtherScanProps> = ({ iconClass }) => {

    return (
        <div className="flex w-max h-fit">
            <ToolTip showText={['Etherscan']} list>
                <span
                    className={'cursor-pointer'}
                >
                    <EtherScanIcon className={iconClass} />
                </span>
            </ToolTip>
        </div>
    );
};

export default EtherScan;
