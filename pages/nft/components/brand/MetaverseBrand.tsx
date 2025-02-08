import React, { useState } from "react";
import CategoriesGraph from "./CategoriesGraph";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import Banner from "components/latest/Banner";
import Layout from "components/ui/Layout";
import banner1 from "public/banners/nftBrands.svg";
import CollectionItem from "components/latest/brands/CollectionItem";
import { brands } from "data/BrandData";

const CollectionCategory = [
  { tabName: "IP Brands" },
  { tabName: "Gamefi Brands" },
  { tabName: "Metaverse Brands" },
  { tabName: "RWA Brands" },
  { tabName: "DePIN Brands" },
];

const MetaverseBrand = () => {
  const [selectedTab, _] = useState(CollectionCategory[2]);

  const filteredBrands = brands?.filter((brand) => {
    if (typeof selectedTab === "string") {
      return brand.brand === selectedTab;
    } else {
      return brand.brand === selectedTab.tabName;
    }
  });

  return (
    <div className="w-full p-6 flex flex-col">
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

export default MetaverseBrand;
