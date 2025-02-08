import React, { useEffect, useState } from "react";
import CategoriesGraph from "./CategoriesGraph";
import GraphFilter from "components/latest/HomeTabs/GraphFilter";
import Banner from "components/latest/Banner";
import Layout from "components/ui/Layout";
import banner1 from "public/banners/nftBrands.svg";
import CollectionItem from "components/latest/brands/CollectionItem";
import { brands } from "data/BrandData";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";

const CollectionCategory = [
  { tabName: "IP Brands" },
  { tabName: "Gamefi Brands" },
  { tabName: "Metaverse Brands" },
  { tabName: "RWA Brands" },
  { tabName: "DePIN Brands" },
];

const GamefiBrand = () => {
  const [selectedTab, _] = useState(CollectionCategory[1]);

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

export default GamefiBrand;

// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import CollectionItem from "components/latest/brands/CollectionItem";
// import { BITCRUNCH_API_KEY } from "hooks/constants";

// const CollectionCategory = [
//   { tabName: "IP Brands" },
//   { tabName: "Gamefi Brands" },
//   { tabName: "Metaverse Brands" },
//   { tabName: "RWA Brands" },
//   { tabName: "DePIN Brands" },
// ];

// const GamefiBrand = () => {
//   const [selectedTab, setSelectedTab] = useState(CollectionCategory[1]);
//   const [data, setData] = useState<any>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const response = await axios.get(
//           `https://api.unleashnfts.com/api/v1/collections?currency=eth&blockchain=1&metrics=assets&metrics=volume&sort_by=sales&sort_order=desc&offset=0&limit=30&time_range=24h&category=games`,
//           { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
//         );
//         setData(response.data.collections);
//       } catch (error) {
//         console.error("Error fetching data", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   return (
//     <div className="w-full p-6 flex flex-col">
//       <div className="p-3 sm:p-10 relative z-10">
//         {loading ? (
//           <p>Loading...</p>
//         ) : (
//           <div className="grid grid-cols-1 xxs:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2lg:grid-cols-5 xl:grid-cols-6 gap-3">
//             {data.map(({item, index}:any) => (
//               <CollectionItem
//                 key={index}
//                 image={item?.thumbnail_url}
//                 title={item?.name}
//               />
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default GamefiBrand;
