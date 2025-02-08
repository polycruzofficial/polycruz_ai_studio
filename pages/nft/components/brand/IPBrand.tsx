import React, { useState } from "react";
import CategoriesGraph from "./CategoriesGraph";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import Banner from "components/latest/Banner";
import Layout from "components/ui/Layout";
import banner1 from "public/banners/nftBrands.svg";
import CollectionItem from "components/latest/brands/CollectionItem";
import { brands } from "data/BrandData";

const CollectionCategoryTab = [
  { tabName: "Automitive" },
  { tabName: "Entertainment & Media" },
  { tabName: "Fashion" },
  { tabName: "Food & Beverage" },
  { tabName: "Proffetional & Acedemia" },
  { tabName: "Skincare & Cosmetic" },
  { tabName: "Sports" },
  { tabName: "Technology" },
  { tabName: "Travel" },
  { tabName: "Watch" },
];
const CollectionCategory = [
  { tabName: "IP Brands" },
  { tabName: "Gamefi Brands" },
  { tabName: "Metaverse Brands" },
  { tabName: "RWA Brands" },
  { tabName: "DePIN Brands" },
];

const IPBrand = () => {
  const [selectedTab, setSelectedTab] = useState(CollectionCategoryTab[0]);
  const [selectedCategory, setSelectedCategory] = useState(
    CollectionCategory[0]
  );

  const handleTabChange = (tab: any) => {
    setSelectedTab(tab);
  };
  const handleCategoryChange = (tab: any) => {
    setSelectedCategory(tab);
  };

  const filteredBrands = brands?.filter((brand) => {
    if (typeof selectedTab === "string") {
      return brand.category === selectedTab;
    } else {
      return brand.category === selectedTab.tabName;
    }
  });

  return (
    <div className="w-full p-6 flex flex-col">
      <GraphFilter
        categories={CollectionCategoryTab}
        isLeftBorder={false}
        selectedTabRoundedStyle={true}
        onTabChange={handleTabChange}
        TabsListClassName="gap-x-5 gap-y-2"
        TabsTriggerClassName="rounded-full px-3 text-sm"
        DropdownClassName="w-full"
        responsiveWidth={640}
        setSelectedValue={setSelectedTab}
        selectedValue={selectedTab}
      />

      <div className="p-3 sm:p-10 relative z-10">
        <div className="grid grid-cols-1 xxs:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 2lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {filteredBrands?.map((item, index) => (
            <CollectionItem
              key={index}
              image={item?.logo}
              // image={BrandPlaceHolder}
              title={item?.name}
              subtitle={item?.collections?.length + " Collections"}
              itemCollection={item?.collections}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default IPBrand;
