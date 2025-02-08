import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Banner from "components/latest/Banner";
import TrendingTab from "components/latest/HomeTabs/TrendingTab/TrendingTab";
import Layout from "components/ui/Layout";
import { useCallback, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import axios from "axios";
import TrendingCard from "components/TrendingCards";
import { useBlockChain } from "context/BlockChainContext";
import NFTSales from "./nft/components/master/NFTSales";
import TopSales from "./nft/components/master/TopSales";
import TopMintsRanking from "./nft/components/master/TopMintsRanking";

const homeTabsList = ["Trending", "NFT Sales", "Top Sales", "Top Mint Ranking"];

interface ExploreCardNames {
  cardName: string;
  amount: any;
  value: any;
  time: any;
}

interface NFTData {
  name: string;
  description: string;
  ownerAddress: string;
  transactionHash: string;
  price: string;
  image: string;
  createdAt: any;
  status: string;
}

const Home = () => {
  const { chainId, chainCurrency } = useBlockChain();
  const [pos, setPos] = useState(1);
  const [isResponsiveScreen, setIsResponsiveScreen] = useState<boolean>(false);
  const [oneDayStats, setOneDayStats] = useState<any>(null);
  const [sevenDayStats, setSevenDayStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      let baseURL;
      switch (chainId) {
        case 1:
          baseURL = "https://api.reservoir.tools";
          break;
        case 137:
          baseURL = "https://api-polygon.reservoir.tools";
          break;
        case 56:
          baseURL = "https://api-bsc.reservoir.tools";
          break;
        case 42161:
          baseURL = "https://api-arbitrum.reservoir.tools";
          break;
        case 42170:
          baseURL = "https://api-arbitrum-nova.reservoir.tools";
          break;
        case 43114:
          baseURL = "https://api-avalanche.reservoir.tools";
          break;
        case 8453:
          baseURL = "https://api-base.reservoir.tools";
          break;
        case 59144:
          baseURL = "https://api-linea.reservoir.tools";
          break;
        case 10:
          baseURL = "https://api-optimism.reservoir.tools";
          break;
        case 1101:
          baseURL = "https://api-polygon-zkevm.reservoir.tools";
          break;
        case 324:
          baseURL = "https://api-zksync.reservoir.tools";
          break;
        case 7777777:
          baseURL = "https://api-zora.reservoir.tools";
          break;
        case 1502:
          baseURL = "https://api-apechain.reservoir.tools";
          break;
        case 175177:
          baseURL = "https://api-astar-zkevm.reservoir.tools";
          break;
        case 81457:
          baseURL = "https://api-blast.reservoir.tools";
          break;
        case 12340001:
          baseURL = "https://api-flow.reservoir.tools";
          break;
        case 180:
          baseURL = "https://api-sei.reservoir.tools";
          break;
        default:
          baseURL = "https://api-avalanche.reservoir.tools";
      }

      try {
        const response = await axios.get(
          `${baseURL}/chain/stats/v1`,
          {
            headers: {
              accept: '*/*',
              'x-api-key': 'demo-api-key'
            }
          }
        );

        console.log('Chain Stats Response:', response.data);
        setOneDayStats(response.data.stats['1day']);
        setSevenDayStats(response.data.stats['7day']);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching chain stats:', error);
        setLoading(false);
      }
    };

    fetchData();
  }, [chainId]);

  useEffect(() => {
    const handleResize = () => {
      setIsResponsiveScreen(window.innerWidth <= 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const getView = useCallback(() => {
    switch(pos) {
      case 1:
        return <TrendingTab />;
      case 2:
        return <NFTSales />;
      case 3:
        return <TopSales />;
      case 4:
        return <TopMintsRanking />;
      default:
        return <TrendingTab />;
    }
  }, [pos]);

  const calculateChange = (oneDayValue: number, sevenDayValue: number) => {
    if (!oneDayValue || !sevenDayValue) return 0;
    return ((oneDayValue - (sevenDayValue/7)) / (sevenDayValue/7)) * 100;
  };

  return (
    <Layout>

      <div className="">
        
      </div>

      {/* <div className="p-3 sm:p-5 self-stretch flex-col justify-center gap-5 flex">
        <Banner
          className="bg-gradient-to-r from-primary to-purple-01"
          titleClass="text-sm sm:text-2xl text-white"
          title=""
        />
      </div>

      <Tabs defaultValue="trending" className="w-full">
        <TabsList className="h-12 rounded-none flex justify-start gap-[10px] w-full flex-wrap pl-3 bg-white-light dark:bg-dark-secondary-dark border-b border-light-black-01 dark:border-dark-black-01">
          {homeTabsList.map((item, index) => (
            <TabsTrigger
              key={index}
              className="h-full cursor-pointer text-[#777E90] hover:text-primary-slight-light hover:bg-[#1C1C1C] data-[state=active]:bg-[#1C1C1C] data-[state=active]:text-white data-[state=active]:border-b-2 border-b-[#A49BFF] rounded-none"
              value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "-")}
              onClick={() => setPos(index + 1)}
            >
              {item}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="p-2 sm:p-5">
          <TabsContent value="trending" className="m-0">
            <TrendingTab />
          </TabsContent>
          
          <TabsContent value="nft-sales" className="m-0">
            <NFTSales />
          </TabsContent>
          
          <TabsContent value="top-sales" className="m-0">
            <TopSales />
          </TabsContent>
          
          <TabsContent value="top-mint-ranking" className="m-0">
            <TopMintsRanking />
          </TabsContent>
        </div>
      </Tabs>

      <style jsx global>{`
        .swiper-slide {
          height: auto !important;
        }
        .main-card-div .swiper {
          padding: 0.5rem;
        }
        @media (max-width: 640px) {
          .main-card-div .swiper {
            padding: 0;
          }
        }
        .tabs-content {
          margin: 0;
          padding-top: 1rem;
        }
        .dark .tabs-content {
          background-color: transparent;
        }
        .swiper-wrapper {
          padding: 1rem 0;
        }
      `}</style> */}
    </Layout>
  );
};

export default Home;