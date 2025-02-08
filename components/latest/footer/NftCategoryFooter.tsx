import { useState } from "react";
import BrushIcon from "components/Icon/BrushIcon";
import BullsEyeArrowIcon from "components/Icon/BullsEyeArrowIcon";
import DragSlider from "../dragSlider/DragSlider";
import Switch from "components/latest/switch/Switch";
import SettingIcon from "components/Icon/SettingIcon";
import { ConnectWalletButton } from "components/ConnectWalletButton";
import { Button } from "@/components/ui/button";
import { XMarkIcon } from "@heroicons/react/20/solid";
import InsightTab from "pages/trendingCollections/rightSidebar/insightTab/InsightTab";
import OffersTab from "pages/trendingCollections/rightSidebar/offersTab/OffersTab";

const FooterContent = () => {

    const [selectedTab, setSelectedTab] = useState(0);
    const [values, setValues] = useState(30);
    const [isSettingExpanded, setIsSettingExpanded] = useState(false);
    const [skipPending, setSkipPending] = useState(false);
    const [skipFlagged, setSkipFlagged] = useState(false);

    const handleSkipPendingSwitch = () => {
        setSkipPending(!skipPending);
    };

    const handleSkipFlaggedSwitch = () => {
        setSkipFlagged(!skipFlagged);
    };

    return (
        <div className="w-full flex flex-col md:flex-row items-center p-4 md:p-2 gap-3">
            <div className="flex flex-col sm:flex-row w-full md:w-auto gap-3">
                <div className="flex flex-col md:flex-row gap-3">

                    <div className="flex w-auto md:w-fit rounded-md border border-light-black-01 dark:border-dark-black-01">
                        <button
                            className={`flex justify-center items-center w-full px-2 py-2 md:py-1 rounded-l-md ${selectedTab === 0 ? "bg-light-primary-light dark:bg-dark-primary-light" : ""}`}
                            onClick={() => { setSelectedTab(0) }}
                        >
                            <BrushIcon className={`h-6 w-6 md:h-5 md:w-5 ${selectedTab === 0 ? 'fill-white-light dark:fill-dark-secondary-dark' : 'fill-grey'}`} />
                        </button>
                        <button
                            className={`flex justify-center items-center w-full px-2 py-2 md:py-1 rounded-r-md ${selectedTab === 1 ? "bg-light-primary-light dark:bg-dark-primary-light" : ""}`}
                            onClick={() => { setSelectedTab(1) }}
                        >
                            <BullsEyeArrowIcon className={`h-6 w-6 md:h-5 md:w-5 ${selectedTab === 1 ? 'stroke-white-light dark:stroke-dark-secondary-dark' : 'stroke-grey'}`} />
                        </button>
                    </div>

                    <div className="flex gap-3 justify-between items-center mt-5 md:mt-auto flex-wraps">
                        <DragSlider
                            values={values}
                            setValues={setValues}
                            // step={10}
                            // min={0}
                            // max={100}
                            // isMark={isMark}
                            // disabled={disabled}
                            rangeSelectorBox={true}
                        />
                        <div className="relative inline-block">
                            {isSettingExpanded && (
                                <div className="absolute mt-12 md:-mt-32 w-max p-3 -left-[80%] md:left-1/2 -translate-x-1/2 rounded-md transition-opacity duration-300 ease-in-out border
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
                                className="flex p-2 rounded-md border border-light-black-01 dark:border-dark-black-01"
                                onClick={() => { setIsSettingExpanded(!isSettingExpanded) }}
                            >
                                <SettingIcon className={`h-5 w-5 fill-grey hover:fill-light-primary-light dark:hover:fill-dark-primary-light`} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-between w-full overflow-hidden mt-5 md:mt-auto flex-wrap">
                <ConnectWalletButton />
                <Button
                    className="px-[10px] py-[8px] rounded-[6px]"
                    variant={"secondary"}
                >
                    Buy 5 Items 128657.07
                </Button>
            </div>
        </div>
    )
};

const NftCategoryFooter = () => {

    const [drawerType, setDrawerType] = useState("");

    return (
        <footer className={`block sticky bottom-0 left-navbar right-0 
                            text-grey bg-light-black-light dark:bg-dark-black-light border-t dark:border-dark-black-01 border-light-black-01`}>
            <nav className="mx-auto px-0 lg:px-4">

                <div className="hidden md:flex">
                    <FooterContent />
                </div>
                <div className="w-full flex items-center justify-between py-2 px-6 md:hidden">
                    <button onClick={() => setDrawerType('insight')}>Insight</button>
                    <button onClick={() => setDrawerType('sweep')}>sweep</button>
                    <button onClick={() => setDrawerType('offer')}>offer</button>
                </div>

            </nav>

            {drawerType && (
                <div className="fixed flex justify-center items-center z-50 bg-black bg-opacity-50">
                    <div className="w-full pt-[60px] p-4 overflow-auto fixed top-0 left-0 flex flex-col gap-3 inset-0 bg-light-black-light dark:bg-dark-black-light">
                        <div className="flex justify-end mt-3">
                            <XMarkIcon className="h-6 w-6 cursor-pointer dark:text-white text-black" onClick={() => setDrawerType("")} />
                        </div>
                        {
                            drawerType === 'sweep' &&
                            <div className="flex gap-3 flex-col">
                                <FooterContent />
                            </div>
                        }
                        {
                            drawerType === 'insight' &&
                            <div className="flex gap-3 flex-col">
                                <InsightTab />
                            </div>
                        }
                        {
                            drawerType === 'offer' &&
                            <div className="flex gap-3 flex-col">
                                <OffersTab />
                            </div>
                        }
                    </div>
                </div>
            )}
        </footer>
    );
};

export default NftCategoryFooter;
