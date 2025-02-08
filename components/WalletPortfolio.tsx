import axios from "axios";
import React, { useEffect, useState } from "react";
import {
  useAccount,
  useBalance,
  useEnsAvatar,
  useEnsName,
  useChainId,
  useSwitchChain,
} from "wagmi";
import EthAccount from "components/EthAccount";
import Layout from "components/ui/Layout";
import { truncateAddress } from "@/utils";
import ItemsTab from "components/latest/walletPortfolioTab/ItemsTab";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Chip from "components/latest/chip/Chip";
import ListingTab from "components/latest/walletPortfolioTab/ListingTab/ListingTab";
import { CheckBadgeIcon } from "@heroicons/react/24/solid";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import CopyAddress from "components/latest/collectionProfile/TooltipsMicroIntreactions/CopyAddress";
import RefreshData from "components/latest/collectionProfile/TooltipsMicroIntreactions/RefreshData";
import OpenSea from "components/latest/collectionProfile/TooltipsMicroIntreactions/OpenSea";
import EtherScan from "components/latest/collectionProfile/TooltipsMicroIntreactions/EtherScan";
import Website from "components/latest/collectionProfile/TooltipsMicroIntreactions/Website";
import Discord from "components/latest/collectionProfile/TooltipsMicroIntreactions/Discord";
import Twitter from "components/latest/collectionProfile/TooltipsMicroIntreactions/Twitter";
import Instagram from "components/latest/collectionProfile/TooltipsMicroIntreactions/Instagram";
import Share from "components/latest/collectionProfile/TooltipsMicroIntreactions/Share";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import PortFolioTab from "components/latest/walletPortfolioTab/PortfolioTab/PortFolioTab";
import OverviewTab from "components/latest/walletPortfolioTab/OverviweTab/OverViewTab";
import ToolTip from "components/ToolTip";
import ActivityTab from "components/latest/walletPortfolioTab/ActivityTab/ActivityTab";

const WalletPortfolio: React.FC = () => {
  const [isResponsiveScreen, setIsResponsiveScreen] = useState(false);
  const [isSwiper, setIsSwiper] = useState(false);
  const [pos, setPos] = useState(1);
  const { address, isConnected } = useAccount();
  const { data: ensName, isError: ensNameError } = useEnsName({ address });
  const { data: ensAvatar, isError: ensAvatarError } = useEnsAvatar({
    name: ensName || address,
  });
  const { data: balanceData } = useBalance({ address });
  const [nfts, setNfts] = useState([]);
  const [chips, setChips] = useState([{ label: "Not Connected" }]);
  const [collectionsValue, setCollectionsValue] = useState("0.0000");
  const [listings, setListings] = useState([]);
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const [tooltipVisible, setTooltipVisible] = useState(false);

  useEffect(() => {
    if (address) {
      setChips([{ label: truncateAddress(address) }]);
    } else {
      setChips([{ label: "Not Connected" }]);
    }
  }, [address]);

  useEffect(() => {
    if (address && chainId) {
      fetchUserNFTs(address, chainId);
    }
  }, [address, chainId]);

  const fetchUserNFTs = async (userAddress: string, chainId: number) => {
    try {
      const apiUrl = getReservoirApiUrl(chainId);
      const response = await axios.get(
        `${apiUrl}/users/${userAddress}/tokens/v10`,
        {
          headers: { "x-api-key": "2fb57ee0-63ec-53bb-9311-5a0cc6b8bc49" },
        }
      );
      setNfts(response.data.tokens || []);
    } catch (error) {
      console.error("Error fetching Ethereum NFTs:", error);
    }
  };

  const getReservoirApiUrl = (chainId: number) => {
    switch (chainId) {
      case 1:
        return "https://api.reservoir.tools";
      case 137:
        return "https://api-polygon.reservoir.tools";
      case 43114:
        return "https://api-avalanche.reservoir.tools";
      case 11155111:
        return "https://api-sepolia.reservoir.tools";
      default:
        return "https://api.reservoir.tools";
    }
  };

  const connectedDataArray = [
    {
      title: "Portfolio Value",
      value: isConnected ? balanceData?.formatted || "0" : "0.00",
      subValue: "-0%",
    },
    { title: "Collections", value: collectionsValue },
    { title: "NFTs", value: isConnected ? nfts.length : "0" },
  ];

  const defaultDataArray = [
    { title: "Portfolio Value", value: "0.00", subValue: "-0%" },
    { title: "Collections", value: "0.00" },
    { title: "NFTs", value: "0" },
  ];

  const dataArray = isConnected ? connectedDataArray : defaultDataArray;

  const transformedTokens = (nfts || []).map((token: any) => ({
    token: {
      image: token.token?.image || "",
      name: token.token?.name || "Unknown",
      collection: { id: token.token?.collection?.id || "Unknown" },
      tokenId: token.token?.tokenId || "Unknown",
    },
  }));

  const getView = () => {
    return pos === 1 ? (
      <OverviewTab />
    ) : pos === 2 ? (
      <ItemsTab
        nfts={transformedTokens}
        onListingComplete={onListingComplete}
        chainId={chainId}
      />
    ) : pos === 3 ? (
      <ListingTab />
    ) : pos === 4 ? (
      <ActivityTab />
    ) : null;
  };

  const onListingComplete = () => {
    if (address && chainId) {
      fetchUserNFTs(address, chainId);
    }
  };

  const handleCopyClick = async (text: any) => {
    try {
      await navigator.clipboard.writeText(text);
      setTooltipVisible(true);
      setTimeout(() => setTooltipVisible(false), 1000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };
  return (
    <Layout>
      <div className="bg-light-black-light dark:bg-dark-black-light h-auto">
        <div className="bg-white dark:bg-dark-secondary-dark flex flex-col">
          <div className="px-5 pb-2 flex flex-col md:flex-row md:justify-between pt-5">
            <div className="flex flex-wrap">
              <div className="flex">
                {isConnected ? (
                  <EthAccount
                    address={address}
                    ens={{
                      avatar: ensAvatarError ? null : ensAvatar,
                      name: ensNameError ? null : ensName,
                    }}
                  />
                ) : (
                  <div className="flex items-center">
                    <span className="text-sm font-medium">Not connected</span>
                  </div>
                )}
                <div className="flex basis-[0%] flex-col py-px items-start pl-3">
                  <div className="flex items-center text-xl sm:text-2xl font-semibold leading-8 whitespace-nowrap text-black dark:text-white">
                    {isConnected
                      ? ensName || truncateAddress(address)
                      : "Not Connected"}
                    <CheckBadgeIcon className="h-5 w-5 text-light-primary-light dark:text-dark-primary-light mx-2" />
                  </div>
                  <div className="self-stretch flex gap-3 mt-1.5 pr-20 items-start max-md:pr-5">
                    <div className="rounded flex gap-1">
                      <AddToWatchList height={4} weight={4} />
                      <div className="text-grey text-center text-xs font-medium">
                        467
                      </div>
                    </div>
                    {/* address */}
                    <ToolTip
                      showText={
                        tooltipVisible
                          ? "Address Copied"
                          : "Click to Copy Address"
                      }
                      onClick={() => handleCopyClick(address)}
                    >
                      <CopyAddress height={4} weight={4} />
                    </ToolTip>
                    <RefreshData height={4} weight={4} />
                  </div>
                </div>
              </div>
              <div className="flex flex-col justify-center mt-2 pl-3 border-l border-solid border-dark-black-01 self-start">
                <Chip chips={chips} setChips={setChips} />
              </div>
            </div>
            <div className="flex gap-2.5 my-auto justify-end pr-3 mt-5 md:mt-auto">
              <div className="flex gap-4 border-r border-grey pr-3">
                <OpenSea iconClass="w-5 h-5 fill-grey dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light" />
                <EtherScan iconClass="w-5 h-5 fill-grey dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light" />
                <Website iconClass="w-5 h-5 fill-grey dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light" />
                <Discord iconClass="w-5 h-5 fill-grey dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light" />
                <Twitter iconClass="w-5 h-5 fill-grey dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light" />
                <Instagram iconClass="w-5 h-5 fill-grey dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light" />
              </div>
              <Share iconClass="w-5 h-5 fill-grey dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light" />
            </div>
          </div>

          <div
            className={`md:mt-auto justify-end flex items-start ${
              isResponsiveScreen ? "flex-wrap sm:flex-col" : "flex-row"
            }`}
          >
            {isResponsiveScreen && isSwiper ? (
              <div className="main-card-div justify-end items-stretch w-full self-stretch gap-0 py-2 pt-4 order-1 overflow-hidden mb-5">
                <Swiper
                  slidesPerView={1.3}
                  spaceBetween={10}
                  watchSlidesProgress={true}
                  className="overflow-hidden"
                  breakpoints={{
                    350: { slidesPerView: 3 },
                    400: { slidesPerView: 3.5 },
                    480: { slidesPerView: 4.5 },
                    560: { slidesPerView: 5 },
                    699: { slidesPerView: 5.5 },
                    700: { slidesPerView: 6 },
                  }}
                >
                  {dataArray.map((data, index) => (
                    <SwiperSlide
                      key={index}
                      className="flex flex-col px-3 h-fit border-r border-dark-black-01 last:border-0"
                      style={{ width: "100%" }}
                    >
                      <div className="text-grey text-sm">{data.title}</div>
                      <div className="flex items-end mt-2 gap-1">
                        <div className="flex items-center gap-1">
                          <div className="text-sm font-medium text-black dark:text-white">
                            {data.value}
                          </div>
                          <EthIcon className="fill-grey w-3 h-3" />
                        </div>
                        <div className="text-[10px] text-light-red dark:text-dark-red">
                          {data.subValue}
                        </div>
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>
            ) : (
              <div
                className={`justify-end items-stretch self-stretch flex gap-0 py-2 lg:pr-5 order-1 flex-wrap ${
                  !isResponsiveScreen && "ml-[350px]"
                } ${isResponsiveScreen && "mb-5"}`}
              >
                {dataArray.map((data, index) => (
                  <div
                    key={index}
                    className="flex flex-col px-3 h-fit border-r border-dark-black-01 last:border-0"
                  >
                    <div className="text-grey text-sm">{data.title}</div>
                    <div className="flex items-end mt-2 gap-1">
                      <div className="flex items-center gap-1">
                        <div className="text-sm font-medium text-black dark:text-white">
                          {data.value}
                        </div>
                        <EthIcon className="fill-grey w-3 h-3" />
                      </div>
                      <div className="text-[10px] text-light-red dark:text-dark-red">
                        {data.subValue}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <Tabs defaultValue="overview" className="mt-[-3%]">
          <TabsList className="h-auto rounded-none flex justify-start gap-[10px] w-full overflow-x-auto pl-3 bg-white dark:bg-dark-secondary-dark">
            {["Overview", "Items", "Listing", "Activity"].map((item, index) => (
              <span key={index}>
                <TabsTrigger
                  className="p-3 h-full cursor-pointer text-grey hover:text-primary-slight-light hover:bg-white data-[state=active]:bg-white dark:hover:bg-dark-secondary-dark dark:data-[state=active]:bg-dark-secondary-dark dark:data-[state=active]:text-white data-[state=active]:text-dark-secondary-dark data-[state=active]:border-b-2 border-b-primary-light rounded-none"
                  value={item
                    .toLowerCase()
                    .replace(/&/g, "")
                    .replace(/ /g, "-")}
                  onClick={() => setPos(index + 1)}
                >
                  {item}
                </TabsTrigger>
              </span>
            ))}
          </TabsList>
        </Tabs>
      </div>
      <div>{getView()}</div>
    </Layout>
  );
};

export default WalletPortfolio;
