import Layout from "components/ui/Layout";
import React, { useCallback, useState } from "react";
import banner1 from "public/banners/nftBrands.svg";
import BrandPlaceHolder from "assets/brands/brandPlaceHolder.svg";
import Banner from "components/latest/Banner";
import CollectionItem from "components/latest/brands/CollectionItem";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import { brands } from "data/BrandData";
import { Bold } from "lucide-react";
import CategoriesGraph from "./components/brand/CategoriesGraph";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import IPBrand from "./components/brand/IPBrand";
import MetaverseBrand from "./components/brand/MetaverseBrand";
import GamefiBrand from "./components/brand/GamefiBrand";
import RWABrand from "./components/brand/RWABrand";
import DePINBrand from "./components/brand/DePINBrand";

const homeTabsList = [
  "IP Brands",
  "Gamefi Brands",
  "Metaverse Brands",
  "RWA Brands",
  "DePIN Brands"
];

const NftBrands = () => {
  const [pos, setPos] = useState(1);

  const getView = useCallback(() => {
    return pos === 1 
      ? <IPBrand />
      : pos === 2
      ? <GamefiBrand />
      : pos === 3
      ? <MetaverseBrand />
      : pos === 4
      ? <RWABrand />
      : pos === 5
      ? <DePINBrand />
      : null;
  }, [pos]);

  return (
    <Layout>
      <div className="p-3 sm:p-5 self-stretch flex-col justify-center gap-5 flex">
        <Banner
          className="bg-white dark:bg-black"
          image={banner1}
          title="NFT Brand"
          subtitle="Discover, Collect, and Explore the Unique NFTs Brand Collection."
          buttonText="Explore More"
          titleClass="text-2xl"
        />
      </div>
      <div className="w-full p-6 flex flex-col">
        <Tabs defaultValue="ip-brands">
          <TabsList className="h-12 rounded-none flex justify-center gap-[10px] w-full flex-wrap pl-3 dark:bg-dark-secondary-dark border-b border-light-black-01 dark:border-dark-black-01">
            {homeTabsList.map((item, index) => (
              <TabsTrigger
                key={index}
                className="h-full cursor-pointer rounded-none data-[state=active]:border-b-2 data-[state=active]:border-dark-primary-light data-[state=active]:text-light-white-light text-grey dark:data-[state=active]:text-white-light data-[state=active]:bg-transparent"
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
    </Layout>
  );
};

export default NftBrands;