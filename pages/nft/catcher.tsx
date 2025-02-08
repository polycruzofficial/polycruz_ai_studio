import { useCallback, useState } from "react";
import Layout from "components/ui/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TopMints from "./components/TopMints";
import Banner from "components/latest/Banner";
import banner1 from "assets/images/home-new-benner-1.svg";

type Props = {};

const icon = process.env.NEXT_PUBLIC_DARK_MODE ? "/eth-dark.svg" : "/eth.svg";

const NFTMasterTabsList = ["Top Mints"];

const NFTCatcher = (props: Props) => {
  return (
    <Layout>
      <div className="self-stretch flex-col justify-center gap-5 flex">
        <Banner
          className="bg-gradient-to-r from-primary to-purple-01 m-3 sm:5"
          titleClass="text-xs xs:text-2xl text-white"
          image={banner1}
          title="NFT Catcher"
        />
      </div>

      <div className="m-5">
        <TopMints />
      </div>
      {/* <Tabs defaultValue="top-mints" className="w-full">
        <TabsList className="h-12 rounded-none flex justify-start gap-[10px] w-full flex-wrap pl-3 bg-white-light dark:bg-dark-secondary-dark border-b border-light-black-01 dark:border-dark-black-01">
          {NFTMasterTabsList.map((item, index) => (
            <TabsTrigger
              className="h-full cursor-pointer text-[#777E90] hover:text-primary-slight-light hover:bg-[#1C1C1C] data-[state=active]:bg-[#1C1C1C] data-[state=active]:text-white data-[state=active]:border-b-2 border-b-[#A49BFF] rounded-none"
              value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "-")}
              key={index}
              // onClick={() => {
              //   setPos(index + 1);
              // }}
            >
              {item}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="top-mints" className="p-2 sm:p-5">
          <TopMints />
        </TabsContent>
      </Tabs> */}
    </Layout>
  );
};

export default NFTCatcher;
