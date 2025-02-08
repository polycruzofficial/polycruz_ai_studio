import React, { useState } from 'react';
import { ChevronRightIcon } from '@heroicons/react/20/solid';
import GrowthIcon from 'components/Icon/GrowthIcon';
import MarketingIcon from 'components/Icon/MarketingIcon';
import ParamTab from 'components/latest/paramTab/ParamTab';
import InsightTab from './insightTab/InsightTab';
import OffersTab from './offersTab/OffersTab';

const RightSidebar: React.FC = () => {

    const [isNftCategorySidebarOpen, setIsNftCategorySidebarOpen] = useState<boolean>(false);
    const [activeIndex, setActiveIndex] = useState<number>(0);

    return (
        <div className={`fixed z-50 hidden md:flex transition-all duration-300 ease-in-out h-screen right-0 flex-col overflow-auto
                            ${isNftCategorySidebarOpen ? 'w-[450px]' : 'w-12'}
                            border-l border-light-black-01 dark:border-dark-black-01 bg-light-black-light dark:bg-dark-black-light
                        `}>
            {
                isNftCategorySidebarOpen ? (
                    <div className="flex mt-6 mb-20">
                        <button
                            className="mt-2 rounded-r-sm h-fit border border-l-0 py-1
                                        border-light-black-01 dark:border-dark-black-01 bg-white-light dark:bg-dark-secondary-dark"
                            onClick={() => setIsNftCategorySidebarOpen(!isNftCategorySidebarOpen)}
                        >
                            <ChevronRightIcon className="h-5 w-5 text-grey focus:outline-none" />
                        </button>
                        <div className="mr-6 w-full">
                            <ParamTab
                                categories={[
                                    { tabName: "Insight", tabPanel: <InsightTab /> },
                                    { tabName: "Offers", tabPanel: <OffersTab /> },
                                ]}
                                isBackground={true}
                                backgroundClass="w-full"
                                TabListClass="rounded-full mx-1"
                                TabClass="rounded-full font-medium py-2.5"
                                defaultIndex={activeIndex}
                            />
                        </div>
                    </div>
                ) : (
                    <div className="flex flex-col justify-center items-center">
                        <button className='focus:outline-none' onClick={() => { setIsNftCategorySidebarOpen(!isNftCategorySidebarOpen), setActiveIndex(0) }}>
                            <GrowthIcon className={`h-6 w-6 mt-5 fill-grey`} />
                        </button>
                        <button className='focus:outline-none' onClick={() => { setIsNftCategorySidebarOpen(!isNftCategorySidebarOpen), setActiveIndex(1) }}>
                            <MarketingIcon className={`h-9 w-9 mt-5 fill-grey`} />
                        </button>
                    </div>
                )
            }
        </div>
    )
}

export default RightSidebar;