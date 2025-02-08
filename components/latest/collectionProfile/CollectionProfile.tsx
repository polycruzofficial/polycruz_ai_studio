import React, { useCallback, useEffect, useMemo, useState } from "react";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import CopyAddress from "components/latest/collectionProfile/TooltipsMicroIntreactions/CopyAddress";
import RefreshData from "components/latest/collectionProfile/TooltipsMicroIntreactions/RefreshData";
import Chip from "components/latest/chip/Chip";
import { CheckBadgeIcon } from "@heroicons/react/20/solid";
import Website from "components/latest/collectionProfile/TooltipsMicroIntreactions/Website";
import Discord from "components/latest/collectionProfile/TooltipsMicroIntreactions/Discord";
import OpenSea from "components/latest/collectionProfile/TooltipsMicroIntreactions/OpenSea";
import EtherScan from "components/latest/collectionProfile/TooltipsMicroIntreactions/EtherScan";
import Twitter from "components/latest/collectionProfile/TooltipsMicroIntreactions/Twitter";
import Instagram from "components/latest/collectionProfile/TooltipsMicroIntreactions/Instagram";
import Share from "components/latest/collectionProfile/TooltipsMicroIntreactions/Share";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import CollectionProfileBg from "assets/images/explore/CollectionProfileBg.png";
import Profile from "assets/images/gif/Profile.gif";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Item from "pages/nft/Item/Item";
import Market from "pages/nft/market/Market";
import View from "../view/View";
import ListMore from "components/Icon/ListMore";
import GridMore from "components/Icon/GridMore";
import Grid from "components/Icon/Grid";
import List from "components/Icon/List";
import ListBlockIcon from "components/Icon/ListBlockIcon";
import Switch from "components/latest/switch/Switch";
import liveData from "assets/images/gif/live.gif";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import arrowIcon from "public/icons/header/arrow.svg";
import Overview from "pages/nft/overview/Overview";
import StandOut from "pages/nft/standOut/StandOut";
import Activity from "pages/nft/activity/Activity";
import { useParams } from "next/navigation";
import axios from "axios";
import PercentView from "components/ui/PercentView";
import { GetDate } from "lib/date";
import AIValuation from "pages/nft/AIValuation/AIValuation";
import { useBlockChain } from "context/BlockChainContext";
import ToolTip from "components/ToolTip";

interface DataItem {
  title: string;
  value: string;
  subValue?: any;
}
interface ChipItem {
  label: string;
  text: string;
}

interface CollectionProfileProps {
  categories: any;
}

const CollectionProfile: React.FC<CollectionProfileProps> = ({
  categories,
}) => {
  
  const { chainId } = useBlockChain();
  const { id: collectionId } = useParams<{ id: string }>();

  const [isResponsiveScreen, setIsResponsiveScreen] = useState<boolean>(false);
  const [isSwiper, setIsSwiper] = useState<boolean>(false);
  const [isBgImage, setIsBgImage] = useState<boolean>(true);
  const [pos, setPos] = useState(1);
  const [itemSelectedTab, setItemSelectedTab] = useState(2);
  const [activitySelectedTab, setActivitySelectedTab] = useState(1);
  const [enabled, setEnabled] = useState(false);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const [chips, setChips] = useState<ChipItem[]>([
    { label: "Rank", text: "" },
    { label: "Contract Kind", text: "" },
    { label: "On Sale", text: "" },
    { label: "Owner", text: "" },
    { label: "Total Supply", text: "" },
  ]);

  const [data, setData] = useState<any>([]);

  const params = useParams();

  const getBaseURL = (chainId: any) => {
    switch (chainId) {
      case 1:
        return "https://api.reservoir.tools";
      case 137:
        return "https://api-polygon.reservoir.tools";
      case 56:
        return "https://api-bsc.reservoir.tools";
      case 42161:
        return "https://api-arbitrum.reservoir.tools";
      case 42170:
        return "https://api-arbitrum-nova.reservoir.tools";
      case 43114:
        return "https://api-avalanche.reservoir.tools";
      case 8453:
        return "https://api-base.reservoir.tools";
      case 59144:
        return "https://api-linea.reservoir.tools";
      case 10:
        return "https://api-optimism.reservoir.tools";
      case 1101:
        return "https://api-polygon-zkevm.reservoir.tools";
      case 324:
        return "https://api-zksync.reservoir.tools";
      case 7777777:
        return "https://api-zora.reservoir.tools";
      case 1502:
        return "https://api-apechain.reservoir.tools";
      case 175177:
        return "https://api-astar-zkevm.reservoir.tools";
      case 81457:
        return "https://api-blast.reservoir.tools";
      case 12340001:
        return "https://api-flow.reservoir.tools";
      case 180:
        return "https://api-sei.reservoir.tools";
      default:
        return "https://api-avalanche.reservoir.tools";
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      if (!chainId || !collectionId) {
        return;
      }

      const baseURL = getBaseURL(chainId);

      try {
        const res = await axios.get(
          `${baseURL}/collections/v7?contract=${collectionId}`
        );
        setData(res?.data?.collections?.[0]);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [collectionId, chainId]);

  useEffect(() => {
    const handleResize = () => {
      setIsResponsiveScreen(window.innerWidth <= 1280);
      setIsSwiper(window.innerWidth <= 870);
    };

    handleResize();

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    if (data) {
      setChips([
        { label: "Rank", text: data?.rank?.["1day"] || "" },
        { label: "Contract Kind", text: data?.contractKind || "" },
        { label: "On Sale", text: data?.onSaleCount || "" },
        { label: "Owner", text: data?.ownerCount || "" },
        { label: "Total Supply", text: data?.supply || "" },
      ]);
    }
  }, [data]);

  const dataArray: DataItem[] = [
    {
      title: "Floor Price",
      value: `${data?.floorAsk?.price?.amount?.decimal}`,
    },
    {
      title: "Top Bid",
      value: "5.08",
    },
    {
      title: "Best Offer",
      value: "3.27",
    },
    {
      title: "Contract Type",
      value: `${data?.contractKind}`,
    },
    {
      title: "Total Vol",
      value: `${data?.volume?.["1day"]}`,
      subValue: <PercentView value={data?.volumeChange?.["1day"]} />,
    },
    {
      title: "Market Cap",
      value: "30.69K",
    },
    {
      title: "Owners",
      value: `${data?.ownerCount}`,
    },
    {
      title: "Supply",
      value: `${data?.tokenCount}`,
    },
    {
      title: "Rank",
      value: `${data?.rank?.["1day"]}`,
    },
    {
      title: "Holders",
      value: "3,537",
    },
    {
      title: "Royalty",
      value: `${data?.royalties}`,
    },
    {
      title: "Floor Sale",
      value: `${data?.floorSale?.["1day"]}`,
      subValue: <PercentView value={data?.floorSaleChange?.["1day"]} />,
    },
    {
      title: "Minted Time",
      value: `${GetDate(new Date(data?.mintedTimestamp).getTime())}`,
    },
  ];

  const getView = useCallback(() => {
    return pos === 1 ? (
      <Overview />
    ) : pos === 2 ? (
      <Item selectedTab={itemSelectedTab} />
    ) : pos === 3 ? (
      <AIValuation />
    ) : pos === 4 ? (
      <StandOut />
    ) : pos === 5 ? (
      <Activity selectedTab={activitySelectedTab} />
    ) : null;
      
    
  }, [pos, itemSelectedTab, activitySelectedTab]);

  const handleToggle = (value: boolean | ((prevState: boolean) => boolean)) => {
    setEnabled(value);
  };

  const handleCopyClick = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setTooltipVisible(true);
      setTimeout(() => setTooltipVisible(false), 1000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const SocialMediaIconClass =
    "w-5 h-5 fill-grey md:fill-white dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light";

  return (
    <>
      <div className=" md:top-0 md:z-40">
        <img
          src={data?.banner}
          alt="CollectionProfileBg"
          className="w-full h-[50vh]"
        />
        <div className="bg-white dark:bg-dark-secondary-dark flex flex-col -mt-[1px]">
          <div
            className={`px-5 pb-2 flex flex-col md:flex-row md:justify-between ${
              isBgImage ? "pt-0" : "pt-5"
            }`}
          >
            <div className="flex flex-col">
              <div className="flex">
                <Image
                  className={`rounded-full ${
                    isBgImage
                      ? "h-22 w-22 md:h-16 md:w-16 xl:h-24 xl:w-24 -mt-6 xl:-mt-10"
                      : "h-22 w-22"
                  }`}
                  src={data?.image}
                  width={212}
                  height={225}
                  alt="user"
                />
                <div className="flex basis-[0%] flex-col py-px items-start pl-3">
                  <div className="flex items-center flex-col xs:flex-row">
                    <span className="flex items-center text-xl sm:text-2xl font-semibold leading-8 whitespace-nowrap text-black dark:text-white">
                      {data?.name}
                      <CheckBadgeIcon className="h-5 w-5 text-light-primary-light dark:text-dark-primary-light mx-2" />
                    </span>
                    <div className="flex flex-row justify-start items-center xs:mt-2 xs:pl-3 xs:border-l border-solid border-dark-black-01 self-start gap-3 h-8">
                      <div className="rounded flex gap-1">
                        <AddToWatchList height={4} weight={4} />
                        <div className="text-grey text-center text-xs font-medium">
                          467
                        </div>
                      </div>
                      <ToolTip
                        showText={
                          tooltipVisible
                            ? "Address Copied"
                            : "Click to Copy Address"
                        }
                        onClick={() => handleCopyClick(collectionId)}
                      >
                        <CopyAddress height={4} weight={4} />
                      </ToolTip>
                      <RefreshData height={4} weight={4} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="self-stretch flex items-center gap-3 lg:ml-[100px] mt-5 lg:-mt-2 max-md:pr-5 w-fit">
                {data && (
                  <Chip
                    chips={chips}
                    setChips={setChips}
                    className="flex-wrap"
                  />
                )}
                <div className="border-l border-solid border-dark-black-01">
                  <div
                    className={`justify-end items-center self-stretch flex gap-0 py-2 lg:pr-5 order-1 flex-wrap`}
                  >
                    {dataArray?.slice(0, 2)?.map((data, index) => {
                      return (
                        <div
                          key={index}
                          className="hidden xl:flex flex-row px-3 h-fit gap-3 items-center"
                        >
                          <div className="text-grey text-sm">{data?.title}</div>
                          <div className="flex items-end gap-1">
                            <div className="flex items-center gap-1">
                              <div className="text-sm font-medium text-black dark:text-white">
                                {data?.value}
                              </div>
                              <EthIcon className="fill-grey w-3 h-3" />
                            </div>
                            <div className="text-[10px] text-light-red dark:text-dark-red">
                              {data?.subValue}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                    <div className="w-max ml-4 xl:ml-0 border border-solid border-dark-black-01 h-8 rounded-md bg-light-black-01 group-hover:bg-dark-primary-light/[0.30] dark:bg-dark-black-01">
                      <DropdownMenu>
                        <DropdownMenuTrigger className="h-auto px-[14px] py-[5px] flex gap-2 text-light-text-color items-center bg-secDark rounded-[6px]">
                          <div className="flex items-center">
                            <Image
                              src={arrowIcon}
                              height={10}
                              width={14}
                              alt="logo"
                            />
                          </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent>
                          {dataArray?.map((data, index) => {
                            return (
                              <div
                                key={index}
                                className="bg-light-black-01 group-hover:bg-dark-primary-light/[0.30] dark:bg-dark-black-01"
                              >
                                <DropdownMenuItem>
                                  <div className="text-grey text-sm">
                                    {data?.title}
                                  </div>
                                  <div className="flex items-end gap-1">
                                    <div className="flex items-center gap-1">
                                      <div className="text-sm font-medium text-black dark:text-white ml-2">
                                        {data?.value}
                                      </div>
                                      <EthIcon className="fill-grey w-3 h-3" />
                                    </div>
                                    <div className="text-[10px] text-light-red dark:text-dark-red">
                                      {data?.subValue}
                                    </div>
                                  </div>
                                </DropdownMenuItem>
                              </div>
                            );
                          })}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div
              className={`flex gap-2.5 my-auto justify-end pr-3 ${
                isBgImage ? "mt-5 " : "mt-5 md:mt-auto"
              }`}
            >
              <div className="flex gap-4 border-r border-grey pr-3">
                <OpenSea iconClass={SocialMediaIconClass} />
                <EtherScan iconClass={SocialMediaIconClass} />
                <Website iconClass={SocialMediaIconClass} />
                <Discord iconClass={SocialMediaIconClass} />
                <Twitter iconClass={SocialMediaIconClass} />
                <Instagram iconClass={SocialMediaIconClass} />
              </div>
              <Share iconClass={SocialMediaIconClass} />
            </div>
          </div>
          {pos === 2 && (
            <div
              className={`md:mt-auto my-3 md:mb-auto justify-end flex items-center flex-row gap-2 sm:gap-5`}
            >
              {/* <div className="justify-center items-start inline-flex gap-1">
                <Image className="w-5 h-5" alt="Live-data" src={liveData} />
                <span className="text-grey text-sm">1,186 results</span>
              </div>
              <span className="text-grey text-sm">My Items</span>
              <Switch
                enabled={enabled}
                onChange={handleToggle}
                disabled={false}
                icon={""}
                large={false}
              /> */}
              <View
                className="px-2"
                categories={[
                  {
                    tabName: (
                      <ListMore
                        className={
                          itemSelectedTab === 0
                            ? "stroke-dark-primary-light"
                            : "stroke-grey"
                        }
                      />
                    ),
                    tabPanel: "ListMore",
                  },
                  {
                    tabName: (
                      <List
                        className={
                          itemSelectedTab === 1
                            ? "stroke-dark-primary-light"
                            : "stroke-grey"
                        }
                      />
                    ),
                    tabPanel: "List",
                  },
                  {
                    tabName: (
                      <GridMore
                        className={
                          itemSelectedTab === 2
                            ? "fill-dark-primary-light "
                            : "fill-grey"
                        }
                      />
                    ),
                    tabPanel: "Grid",
                  },
                  {
                    tabName: (
                      <Grid
                        className={
                          itemSelectedTab === 3
                            ? "fill-dark-primary-light "
                            : "fill-grey"
                        }
                      />
                    ),
                    tabPanel: "Grid",
                  },
                ]}
                selectedTab={itemSelectedTab}
                setSelectedTab={setItemSelectedTab}
              ></View>
            </div>
          )}

          {pos === 5 && (
            <div
              className={`md:mt-auto my-3 md:mb-auto justify-end flex items-center flex-row gap-2 sm:gap-5`}
            >
              <View
                className="px-2"
                categories={[
                  {
                    tabName: (
                      <ListMore
                        className={`h-full ${
                          activitySelectedTab === 0
                            ? "fill-dark-primary-light stroke-dark-primary-light"
                            : "fill-grey stroke-grey"
                        }`}
                      />
                    ),
                    tabPanel: "ListMore",
                  },
                  {
                    tabName: (
                      <ListBlockIcon
                        className={
                          activitySelectedTab === 1
                            ? "fill-dark-primary-light stroke-dark-primary-light"
                            : "fill-grey stroke-grey"
                        }
                      />
                    ),
                    tabPanel: "List",
                  },
                ]}
                selectedTab={activitySelectedTab}
                setSelectedTab={setActivitySelectedTab}
              ></View>
            </div>
          )}
        </div>

        <Tabs
          defaultValue="overview"
          className={`${pos === 2 || pos === 5 ? "mt-[-2%]" : ""} w-full`}
        >
          <TabsList className="h-auto rounded-none flex justify-start gap-[10px] w-full overflow-x-auto pl-3 bg-white dark:bg-dark-secondary-dark ">
            {categories?.map((item: any, index: any) => (
              <span key={index}>
                <TabsTrigger
                  className="p-3 h-full cursor-pointer text-grey hover:text-primary-slight-light hover:bg-white data-[state=active]:bg-white dark:hover:bg-dark-secondary-dark dark:data-[state=active]:bg-dark-secondary-dark dark:data-[state=active]:text-white data-[state=active]:text-dark-secondary-dark data-[state=active]:border-b-2 border-b-primary-light rounded-none"
                  value={item
                    .toLowerCase()
                    .replace(/&/g, "")
                    .replace(/ /g, "-")}
                  onClick={() => {
                    setPos(index + 1);
                  }}
                  // disabled={index === 4 ? true : false} // uncomment after develop it or work on it | market tab
                >
                  {item}
                </TabsTrigger>
              </span>
            ))}
          </TabsList>

          {/* {categories?.map((item: string, index: any) => (
          <span key={index}>
            <TabsContent
              className="h-full"
              value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "-")}
            >
              {getView()}
            </TabsContent>
          </span>
        ))} */}
        </Tabs>
        <div className="p-1.5 bg-light-black-light dark:bg-dark-black-light"></div>
      </div>
      <div className="md:pr-4">{getView()}</div>
    </>
  );
};

export default CollectionProfile;
