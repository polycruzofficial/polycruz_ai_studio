import React, { useCallback, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Market from "./TabContents/Market";
import Sales from "./TabContents/Sales";

const homeTabsList = ["Sales", "Market", "Sweeps"];

const ChartTabSection = () => {

    const [pos, setPos] = useState(1);

    const getView = useCallback(() => {
        return pos === 1 ? (
            <Sales />
        ) : pos === 2 ? (
            <Market />
        ) : pos === 3 ? (
            <>Sweeps</>
        ) : null;
    }, [pos]);

    return (
        <div className="bg-white dark:bg-dark-secondary-dark rounded-xl w-full flex flex-col gap-5 p-3">
            <Tabs defaultValue="sales">
                <TabsList className=" rounded-none flex justify-start gap-[10px] w-full flex-wrap bg-transparent">
                    {homeTabsList.map((item, index) => (
                        <TabsTrigger
                            key={index}
                            className="h-full cursor-pointer text-grey hover:text-primary-slight-light hover:bg-white data-[state=active]:bg-white dark:hover:bg-dark-secondary-dark dark:data-[state=active]:bg-dark-secondary-dark dark:data-[state=active]:text-white data-[state=active]:text-dark-secondary-dark data-[state=active]:border-b-2 border-b-primary-light rounded-none"
                            value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "-")}
                            onClick={() => {
                                setPos(index + 1);
                            }}
                        >
                            {item}
                        </TabsTrigger>
                    ))}
                </TabsList>

                {homeTabsList.map((item, index) => (
                    <TabsContent
                        key={index}
                        className="h-full"
                        value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "-")}
                    >
                        {getView()}
                    </TabsContent>
                ))}
            </Tabs>
        </div>
    )
}

export default ChartTabSection;