import React, { useEffect, useState } from "react";
import axios from "axios";
import { useBlockChain } from "context/BlockChainContext";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import { useParams } from "next/navigation";
import tick from "assets/icons/tick.svg";
import Image from "next/image";
import ToolTip from "components/ToolTip";
import CopyIcon from "components/Icon/CopyIcon";
import Twitter from "components/latest/collectionProfile/TooltipsMicroIntreactions/Twitter";
import Instagram from "components/latest/collectionProfile/TooltipsMicroIntreactions/Instagram";
import Discord from "components/latest/collectionProfile/TooltipsMicroIntreactions/Discord";
import Link from "next/link";

interface InfoData {
  collection_name: string;
  address?: string;
  token_id?: string;
  token_image_url?: any;
  thumbnail_url?: any;
  verified: boolean;
  social_media: [
    {
      platform: any;
      url: any;
    }
  ];
}

const AssetInfo = () => {
  const { chainId, chainCurrency } = useBlockChain();
  const contractId = useParams();

  const [data, setData] = useState<InfoData | null>(null);
  const [tooltipVisible, setTooltipVisible] = useState(false);

  // ("https://api.unleashnfts.com/api/v1/");

  useEffect(() => {
    const id = contractId.assetId.toString().split(":");
    const fetchData = async () => {
      try {
        const [allTimeResponse] = await Promise.all([
          axios.get<any>(
            `/api/unleash/nft/${chainId}/${id[0]}/${id[1]}?currency=${chainCurrency}`,
            {
              headers: { "X-API-KEY": BITCRUNCH_API_KEY },
            }
          ),
        ]);

        setData(allTimeResponse?.data);

        // setData(allTimeResponse?.data?.metric_values);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  const handleCopyClick = async (text: any) => {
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
    data && (
      <div className="mt-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center  gap-2">
            <img
              src={data?.token_image_url}
              alt="Token Image"
              className="rounded-xl w-12 h-12"
            />
            <span className="text-xl text-black dark:text-white font-semibold flex gap-1">
              {data?.collection_name}

              {data?.verified ? (
                <Image height={16} width={16} src={tick} alt="verified-bedge" />
              ) : (
                <></>
              )}
            </span>
          </div>
          <div className={`flex gap-2.5 justify-center items-center`}>
            {data?.social_media[0]?.platform == "twitter" ? (
              <Link href={data?.social_media[0]?.url}>
                <Twitter iconClass={SocialMediaIconClass} />
              </Link>
            ) : (
              ""
            )}
            {/* {data?.social_media[0]?.platform == "discord" ? (
              <Link href={data?.social_media[0]?.url}>
                <Discord iconClass={SocialMediaIconClass} />
              </Link>
            ) : (
              ""
            )}
            {data?.social_media[0]?.platform == "instagram" ? (
              <Link href={data?.social_media[0]?.url}>
                <Instagram iconClass={SocialMediaIconClass} />
              </Link>
            ) : (
              ""
            )} */}
          </div>
        </div>
        <div className="w-2/3 ml-10 mt-5">
          <span className="flex text-lg items-center justify-between text-black dark:text-grey">
            <p className="">Name</p>
            <p className="dark:text-white font-medium">
              {data?.collection_name}
            </p>
          </span>
          <span className="flex text-lg items-center justify-between text-black dark:text-grey">
            <p className="">Token ID</p>
            <p className="dark:text-white font-medium">{data?.token_id}</p>
          </span>
          <span className="flex text-md text-white items-center justify-between">
            <p className="text-black dark:text-grey">Contract Address</p>
            <p className="flex items-center gap-1 text-black dark:text-white">
              {data?.address?.slice(0, 4)}...
              {data?.address?.slice(-4)}
              <ToolTip
                showText={
                  tooltipVisible ? "Address Copied" : "Click to Copy Address"
                }
                onClick={() => handleCopyClick(data?.address)}
                style={{ cursor: "pointer" }}
              >
                <CopyIcon className="h-4 w-4 fill-primary" />
              </ToolTip>
            </p>
          </span>
        </div>
      </div>
    )
  );
};

export default AssetInfo;
