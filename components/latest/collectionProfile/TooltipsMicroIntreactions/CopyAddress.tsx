import React, { FC, useState } from "react";
import CopyIcon from "components/Icon/CopyIcon";
import CheckIcon from "components/Icon/CheckIcon";
import ToolTip from "components/ToolTip";

interface CopyAddressProps {
    height?: number;
    weight?: number;
}

const CopyAddress: FC<CopyAddressProps> = ({ height, weight }) => {

    const [isCopied, setIsCopied] = useState(false);

    const handleCopyIconClick = () => {
        setIsCopied(true);

        setTimeout(() => {
            setIsCopied(false);
        }, 2000);
    };

    return (
        <div className="flex w-max">
            <ToolTip showText={[`${isCopied ? 'Copied !' : 'Copy address'}`]} list >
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
                            <CopyIcon
                                className={`h-${height || 6} w-${weight || 6} fill-grey hover:fill-light-primary-light dark:hover:fill-dark-primary-light`}
                            />
                    }
                </span>
            </ToolTip>
        </div>
    );
};

export default CopyAddress;
