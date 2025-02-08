import React, { useCallback, useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Switch from "components/latest/switch/Switch";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import SettingIcon from "components/Icon/SettingIcon";
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import ItemImg from "assets/images/Items.png";
import Image from "next/image";
import Chip from "components/latest/chip/Chip";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import RefreshData from "components/latest/collectionProfile/TooltipsMicroIntreactions/RefreshData";
import OpenInFullOutlinedIcon from "components/Icon/OpenInFullOutlinedIcon";

interface DataPoint {
    x: number;
    y: number;
    z: number;
}

function generateData(length: number): DataPoint[] {
    const data: DataPoint[] = [];
    for (let i = 0; i < length; i++) {
        const point: DataPoint = {
            x: Math.floor(Math.random() * 99),
            y: Math.floor(Math.random() * 81),
            z: Math.floor(Math.random() * 81),
        };
        data.push(point);
    }
    return data;
}

const data01: DataPoint[] = generateData(12);
const data02: DataPoint[] = generateData(24);
const data03: DataPoint[] = generateData(18);

interface DropdownOption {
    label: string;
}

const dropdownOptions: DropdownOption[] = [
    { label: "5m" },
    { label: "30m" },
    { label: "1hr" },
    { label: "6hr" },
    { label: "24hr" },
    { label: "7d" },
    { label: "30d" },
];

const ActivityDropdownOptions: DropdownOption[] = [
    { label: "Top Floor" },
    { label: "Highest Floor Change" },
    { label: "Highest Offer" },
    { label: "Top Volume" },
    { label: "Highest Volume Change" },
    { label: "Top Sales" },
    { label: "Highest Sales Change" },
    { label: "Most Owners" },
];

const InsightTab = () => {

    const homeTabsList = ["Sales", "Market"];
    const customTicks = [0, 20, 40, 60, 80, 100];

    const [pos, setPos] = useState(1);
    const [outliers, setOutliers] = useState(false);
    const [isSettingExpanded, setIsSettingExpanded] = useState(false);
    const [skipPending, setSkipPending] = useState(false);
    const [skipFlagged, setSkipFlagged] = useState(false);
    const [selectedValue, setSelectedValue] = useState(dropdownOptions[0]?.label);
    const [activityValue, setActivityValue] = useState(ActivityDropdownOptions[0]?.label);

    const handleSkipPendingSwitch = () => {
        setSkipPending(!skipPending);
    };

    const handleSkipFlaggedSwitch = () => {
        setSkipFlagged(!skipFlagged);
    };

    const getView = useCallback(() => {
        return pos === 1 ? (
            '<Sales />'
        ) : pos === 2 ? (
            '<Market />'
        ) : null;
    }, [pos]);

    return (
        <>
            <div className="flex mt-3 justify-between items-center">
                <Tabs defaultValue="sales">
                    <TabsList className="rounded-none flex justify-start gap-[5px] w-full flex-wrap bg-transparent">
                        {homeTabsList?.map((item, index) => (
                            <TabsTrigger
                                key={index}
                                className="h-full cursor-pointer text-light-white-light dark:text-white data-[state=active]:shadow-none hover:bg-transparent data-[state=active]:bg-transparent dark:hover:bg-transparent dark:data-[state=active]:bg-transparent dark:data-[state=active]:text-dark-primary-light data-[state=active]:text-light-primary-light rounded-none"
                                value={item?.toLowerCase().replace(/&/g, "").replace(/ /g, "-")}
                                onClick={() => {
                                    setPos(index + 1);
                                }}
                            >
                                {item}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                </Tabs>
                <div className="flex items-center gap-2">
                    <Switch
                        enabled={outliers}
                        onChange={(v: any) => setOutliers((e: any) => !e)}
                        disabled={false}
                        icon={""}
                        large={false}
                    />
                    <span className="text-grey text-sm">Outliers</span>
                    <Select
                        defaultValue={selectedValue}
                        onValueChange={setSelectedValue}
                    >
                        <SelectTrigger className="bg-white dark:bg-dark-secondary-dark">
                            <SelectValue />
                        </SelectTrigger>
                        <SelectContent
                            className="bg-white dark:bg-dark-secondary-dark"
                            align="end"  // "start" | "center" | "end"
                            alignOffset={0}
                        >
                            <SelectGroup>
                                {dropdownOptions?.map((option, index) => (
                                    <SelectItem value={option?.label} key={index}>
                                        {option?.label}
                                    </SelectItem>
                                ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    <div className="relative inline-block">
                        {isSettingExpanded && (
                            <div className="absolute z-40 mt-12 w-max p-3 -left-[80%] -translate-x-1/2 rounded-md transition-opacity duration-300 ease-in-out border
                                                    border-light-black-01 dark:border-dark-black-01 bg-white-light dark:bg-dark-black-light">
                                <span className="text-sm text-black dark:text-white">Optimize Sweep</span>
                                <div className="flex mt-3 gap-2">
                                    <Switch
                                        enabled={skipPending}
                                        onChange={handleSkipPendingSwitch}
                                    />
                                    <span className="text-xs text-light-grey">Skip Pending</span>
                                </div>
                                <div className="flex mt-3 gap-2">
                                    <Switch
                                        enabled={skipFlagged}
                                        onChange={handleSkipFlaggedSwitch}
                                    />
                                    <span className="text-xs text-light-grey">Skip Flagged</span>
                                </div>
                            </div>
                        )}
                        <button
                            className="flex p-2 rounded-md border border-light-black-01 dark:border-dark-black-01 bg-white dark:bg-dark-secondary-dark"
                            onClick={() => { setIsSettingExpanded(!isSettingExpanded) }}
                        >
                            <SettingIcon className={`h-5 w-5 fill-grey hover:fill-light-primary-light dark:hover:fill-dark-primary-light`} />
                        </button>
                    </div>
                </div>
            </div>

            <div className="mt-5 p-1 rounded-lg border dark:border-dark-black-01 border-light-black-01 bg-white dark:bg-dark-secondary-dark">
                <div className="relative">
                    <div className="absolute right-2 top-2 z-10 flex items-center gap-2">
                        <button
                            className="p-2 flex items-center justify-center rounded-md w-fit bg-light-black-01 dark:bg-dark-black-01"
                        >
                            <RefreshData height={4} weight={4} />
                        </button>
                        <button
                            className="p-2 flex items-center justify-center rounded-md w-fit bg-light-black-01 dark:bg-dark-black-01"
                        >
                            <OpenInFullOutlinedIcon
                                className="h-4 w-4 stroke-grey"
                            />
                        </button>
                    </div>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                    <ScatterChart
                        margin={{
                            top: 30,
                            right: 0,
                            left: -30,
                            bottom: 0,
                        }}
                    >
                        <CartesianGrid
                            strokeDasharray="0 0"
                            className="stroke-1 stroke-tremor-border dark:stroke-dark-tremor-border"
                        />
                        <XAxis
                            type="number"
                            dataKey="x"
                            name="stature"
                            // unit="cm"
                            axisLine={false}
                            tickLine={false}
                            fontSize={12}
                            ticks={customTicks}
                            className="stroke-1 stroke-tremor-border dark:stroke-dark-tremor-border"
                        />
                        <YAxis
                            type="number"
                            dataKey="y"
                            name="weight"
                            // unit="kg"
                            axisLine={false}
                            tickLine={false}
                            fontSize={12}
                        />
                        <Tooltip
                            cursor={{ strokeDasharray: '3 3', stroke: '#A49BFF' }}
                        />
                        <Scatter name="A school" data={data01} fill="#4836FF" />
                        <Scatter name="A school" data={data02} fill="#A49BFF" />
                        <Scatter name="A school" data={data03} fill="transparent" stroke="#A49BFF" />
                    </ScatterChart>
                </ResponsiveContainer>
            </div>

            <div className="flex mt-5 justify-between items-center">
                <span className="text-xl text-black dark:text-white">Activity</span>
                <Select
                    defaultValue={activityValue}
                    onValueChange={setActivityValue}
                >
                    <SelectTrigger className="bg-white dark:bg-dark-secondary-dark">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                        className="bg-white dark:bg-dark-secondary-dark"
                        align="end"  // "start" | "center" | "end"
                        alignOffset={0}
                    >
                        <SelectGroup>
                            {ActivityDropdownOptions?.map((option, index) => (
                                <SelectItem value={option?.label} key={index}>
                                    {option?.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <div className="mt-5">
                {Array.from({ length: 10 }).map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-2 bg-white dark:bg-dark-secondary-dark">
                        <div className="flex items-center gap-2">
                            <span className="text-xs text-grey">
                                2d
                            </span>
                            <Image src={ItemImg} alt="building" className="rounded w-7 h-7" />
                            <span className="text-sm text-black dark:text-white">#4457</span>
                            <Chip
                                chips={[{ label: '#4,589' }]}
                                chipClass="py-[2px]"
                            />
                        </div>
                        <div className="flex items-center">
                            <span className="text-sm text-black dark:text-white">0.7096</span>
                            <EthIcon className="h-4 w-4 fill-grey" />
                            <span className="text-sm text-grey">
                                0x90B839
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </>
    )
}

export default InsightTab;