import Layout from "components/ui/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Banner from "components/latest/Banner";
import banner1 from "assets/images/home-new-benner-1.svg";
import BlueChip from "components/screen/nft/BlueChip";
import TopLeaderboard from "./components/whale-tracker/TopLeaderboard";
import TopWhales from "./components/whale-tracker/TopWhales";
import WhaleRanking from "./components/whale-tracker/WhaleRanking";
import WhaleMint from "./components/whale-tracker/WhaleMint";

type Props = {};

const icon = process.env.NEXT_PUBLIC_DARK_MODE ? "/eth-dark.svg" : "/eth.svg";

const NFTMasterTabsList = [
  "Top Leaderboard",
  // "Top Whales",
  "Whale Top Trader",
  "Whale Buyer Seller",
];

const WhaleTracker = (props: Props) => {
  return (
    <Layout>
      <div className="self-stretch flex-col justify-center gap-5 flex">
        <Banner
          className="bg-gradient-to-r from-primary to-purple-01 m-3 sm:5"
          titleClass="text-xs xs:text-2xl text-white"
          image={banner1}
          title="Whale Tracker"
        />
      </div>

      <Tabs defaultValue="top-leaderboard" className="w-full">
        <TabsList className="h-12 rounded-none flex justify-start gap-[10px] w-full flex-wrap pl-3 bg-white-light dark:bg-dark-secondary-dark border-b border-light-black-01 dark:border-dark-black-01">
          {NFTMasterTabsList.map((item, index) => (
            <TabsTrigger
              className="h-full cursor-pointer text-[#777E90] hover:text-primary-slight-light hover:bg-[#1C1C1C] data-[state=active]:bg-[#1C1C1C] data-[state=active]:text-white data-[state=active]:border-b-2 border-b-[#A49BFF] rounded-none"
              value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "-")}
              key={index}
              // disabled={index ===  1 ? true : false}
            >
              {item}
            </TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="top-leaderboard" className="p-2 sm:p-5">
          <TopLeaderboard />
        </TabsContent>
        {/* <TabsContent value="top-whales" className="p-2 sm:p-5">
          <TopWhales />
        </TabsContent> */}
        <TabsContent value="whale-top-trader" className="p-2 sm:p-5">
          <WhaleRanking />
        </TabsContent>
        <TabsContent value="whale-buyer-seller" className="p-2 sm:p-5">
          <WhaleMint />
        </TabsContent>
      </Tabs>
    </Layout>
  );
};

export default WhaleTracker;
