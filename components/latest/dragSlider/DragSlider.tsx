import React from 'react';
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/24/outline";
import { Slider } from '@mui/material';

interface DragSliderProps {
    values: number;
    setValues: React.Dispatch<React.SetStateAction<number>>;
    step?: number;
    min?: number;
    max?: number;
    isMark?: boolean;
    disabled?: boolean;
    rangeSelectorBox?: boolean;
}

const DragSlider: React.FC<DragSliderProps> = ({ values, setValues, step = 1, min = 0, max = 100, isMark, disabled, rangeSelectorBox }) => {

    const handleSliderChange = (event: Event, newValue: number | number[]) => {
        setValues && setValues(newValue as number);
    };

    const handleIncrement = () => {
        if (!disabled && values < max) {
            setValues(values + step);
        }
    };

    const handleDecrement = () => {
        if (!disabled && values > min) {
            setValues(values - step);
        }
    };

    return (
        <div className="flex">
            <div className="w-36 flex justify-center flex-wrap">
                <Slider
                    // defaultValue={values}
                    value={typeof values === 'number' ? values : 0}
                    onChange={handleSliderChange}
                    aria-label="Default"
                    valueLabelDisplay="auto"
                    className=''
                    step={step}
                    marks={isMark}
                    min={min}
                    max={max}
                    disabled={disabled}
                    sx={{
                        color: '#A49BFF',
                        '& .MuiSlider-track': {
                            backgroundColor: '#A49BFF',
                        },
                        '& .MuiSlider-thumb': {
                            backgroundColor: '#A49BFF',
                            '&:focus, &:hover, &.Mui-active': {
                                boxShadow: '0px 0px 0px 8px rgba(164, 155, 255, 0.16)',
                            },
                        },
                        '& .MuiSlider-rail': {
                            backgroundColor: '#353945',
                        },
                        '& .MuiSlider-valueLabel': {
                            lineHeight: 1.2,
                            fontSize: 12,
                            background: 'unset',
                            padding: 0,
                            width: 32,
                            height: 32,
                            color: '#4836FF',
                            borderRadius: '50% 50% 50% 0',
                            backgroundColor: '#A49BFF',
                            transformOrigin: 'bottom left',
                            transform: 'translate(50%, -100%) rotate(-45deg) scale(0)',
                            '&::before': { display: 'none' },
                            '&.MuiSlider-valueLabelOpen': {
                                transform: 'translate(50%, -100%) rotate(-45deg) scale(1)',
                            },
                            '& > *': {
                                transform: 'rotate(45deg)',
                            },
                        },
                    }}
                />
            </div>

            {
                rangeSelectorBox &&
                <div className="ml-5 flex border rounded-lg dark:border-dark-black-01 dark:bg-dark-black-light">
                    <div className="flex justify-center items-center px-3 py-1 border-r dark:border-dark-black-01">
                        <div className="dark:text-grey w-7 text-sm">{values}</div>
                        <div className="dark:text-light-grey font-semibold text-xs">
                            Items
                        </div>
                    </div>
                    <div className="flex flex-col justify-center">
                        <ChevronUpIcon
                            className={`h-4 w-6 px-1 text-grey ${!disabled &&
                                "cursor-pointer hover:text-dark-primary-light hover:bg-dark-primary-dark-01/[0.20]"
                                }`}
                            strokeWidth={2.63}
                            onClick={handleIncrement}
                        />
                        <ChevronDownIcon
                            className={`h-4 w-6 px-1 text-grey ${!disabled &&
                                "cursor-pointer hover:text-dark-primary-light hover:bg-dark-primary-dark-01/[0.20]"
                                }`}
                            strokeWidth={2.63}
                            onClick={handleDecrement}
                        />
                    </div>
                </div>
            }
        </div>
    )
}

export default DragSlider;