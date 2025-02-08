import React, { FC, useState } from "react";
import CheckIcon from "components/Icon/CheckIcon";
import RefreshIcon from "components/Icon/RefreshIcon";
import ToolTip from "components/ToolTip";

interface RefreshDataProps {
    height?: number;
    weight?: number;
}

const RefreshData: FC<RefreshDataProps> = ({ height, weight }) => {

    const [isCopied, setIsCopied] = useState(false);

    const handleCopyIconClick = () => {
        setIsCopied(true);

        setTimeout(() => {
            setIsCopied(false);
        }, 2000);
    };

    return (
        <div className="flex w-max">
            <ToolTip showText={["Refresh Metadata"]} list>
                <span
                    className={'cursor-pointer'}
                    onClick={handleCopyIconClick}
                >
                    {
                        isCopied ?
                            <CheckIcon
                                className={`h-${height || 6} w-${weight || 6} fill-light-primary-light dark:fill-dark-primary-light`}
                            />
                            :
                            <RefreshIcon
                                className={`h-${height || 6} w-${weight || 6} fill-grey hover:fill-light-primary-light dark:hover:fill-dark-primary-light`}
                            />
                    }
                </span>
            </ToolTip>
        </div>
    );
};

export default RefreshData;
