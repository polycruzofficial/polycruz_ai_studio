import Banner from "components/latest/Banner";
import TrendingTab from "components/latest/HomeTabs/TrendingTab/TrendingTab";
import Layout from "components/ui/Layout";
import React, { useState } from "react";
import banner1 from "assets/images/bannerImg/NftCategory.png";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";

const TrendingCollections = () => {

  const CollectionCategoryTab = [
    { tabName: "Skincare & Cosmetic" },
    { tabName: "Food & Beverage" },
    { tabName: "Entertainment & Media" },
    { tabName: "Automitive" },
    { tabName: "Sports" },
    { tabName: "Beauty & Cosmetic" },
    { tabName: "Games & metaverse" },
    { tabName: "Photography" },
    { tabName: "Media & Entertainment" },
    { tabName: "Music" },
    { tabName: "DeFi" },
    { tabName: "Cards" },
    { tabName: "Domain Names" },
    { tabName: "Fashion & Sports" },
    { tabName: "Metaverse" },
    { tabName: "Utility" },
    { tabName: "Games" },
    { tabName: "Avatar" },
    { tabName: "Others" },
  ];
  const [selectedTab, setSelectedTab] = useState(CollectionCategoryTab[0]);

  const handleTabChange = (tab: any) => {
    setSelectedTab(tab);
  };

  // const getView = useCallback(() => {
  //   return pos === 1 ? (
  //     <div className={`grid grid-cols-6 gap-3`}></div>
  //   ) : pos === 2 ? (
  //     <div className={`grid grid-cols-6 gap-3`}></div>
  //   ) : (
  //     // brand && <BrandItem data={brand} />
  //     <div>g</div>
  //   );
  // }, [pos]);

  return (
    <>
      <Layout>
        <div className="md:sticky md:top-0 md:z-40 bg-light-black-light dark:bg-dark-black-light">
          <div className="self-stretch flex-col justify-center gap-5 flex">
            <Banner
              className="bg-black m-3"
              titleClass="text-xl sm:text-2xl text-white"
              image={banner1}
              title="Trending Collections"
              // subtile="Discover, Collect, and Explore the Unique NFTs Brand Collection."
              buttonText="Explore Dashboard"
            />
          </div>
          <div className="w-full p-6 flex flex-col">
            <GraphFilter
              categories={CollectionCategoryTab}
              isLeftBorder={false}
              selectedTabRoundedStyle={true}
              onTabChange={handleTabChange}
              TabsListClassName="gap-5"
              TabsTriggerClassName="rounded-full px-3 text-sm"
              DropdownClassName="w-full"
              responsiveWidth={640}
              setSelectedValue={setSelectedTab}
              selectedValue={selectedTab}
            />
          </div>
        </div>
        <TrendingTab />
      </Layout>
    </>
  );
};

export default TrendingCollections;
