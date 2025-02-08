import React, { Dispatch, FC, SetStateAction } from "react";
import Chip from "../chip/Chip";

interface FilterProps {
    // chips: Array<{ label?: string; text?: string }>;
    // setChips: Dispatch<SetStateAction<Array<{ label?: string; text?: string }>>>;
    // chips: Array<{ label: string; text: string }>;
    // setChips: React.Dispatch<React.SetStateAction<Array<{ label: string; text: string }>>>;
    chips?: Array<any>;
    setChips?: Dispatch<SetStateAction<Array<any>>>;
}

const Filter: FC<FilterProps> = ({ chips, setChips }) => {
    return (
        <div className="flex flex-wrap items-center">
            <div className="inline-flex gap-2 items-start">
                <div className="text-grey">Filter:</div>
                <Chip chips={chips} setChips={setChips} isIcon clearable className="items-center flex-wrap" />
            </div>
        </div>
    );
};

export default Filter;
