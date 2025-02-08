import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import brandPlaceHolder from "assets/brands/brandPlaceHolder.svg";
import worldIcon from "public/icons/brands/world.svg";
import discordIcon from "public/icons/social/discord.svg";
import { useParams } from "next/navigation";
import axios from "axios";
import { useBlockChain } from "context/BlockChainContext";

const NFTBrandInfo = () => {
  const { chainId } = useBlockChain();

  const [showMore, setShowMore] = useState(false);
  const toggleShowMore = () => setShowMore(!showMore);
  const [data, setData] = useState<any>([]);

  // const collectionId = useParams();
  const params = useParams();
  const collectionId = params?.id;

  const getBaseURL = (chainId: any) => {
    switch (chainId) {
      case 1:
        return "https://api.reservoir.tools";
      case 137:
        return "https://api-polygon.reservoir.tools";
      case 56:
        return "https://api-bsc.reservoir.tools";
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
        console.error("Error fetching data", error);
      }
    };

    if (collectionId) {
      fetchData();
    }
  }, [collectionId, chainId]);

  return (
    <div className="p-3 sm:p-5">
      <div className="bg-[#271D88] rounded-xl p-4">
        <div className="md:flex">
          <div className="md:shrink-0">
            {/* <img className="h-56 w-full object-cover md:h-full md:w-52 rounded-xl" src={GucciGail} alt="Modern building architecture" /> */}

            {data?.image && (
              <Image
                src={data?.image}
                width={212}
                height={225}
                alt="banner 1"
                className="rounded-xl"
              />
            )}
          </div>
          <div className="flex justify-between w-full">
            <div className="px-2 md:pl-8 flex flex-col justify-center text-black dark:text-white w-full">
              <div className="flex justify-between items-center">
                <div className="text-2xl md:text-4xl font-semibold truncate max-w-[46rem]">
                  {data?.name}
                </div>
                {/* <div className="flex gap-5 p-4">
                  {/* <Website iconClass='w-5 h-5 fill-black dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light' />
                    <Discord iconClass='w-5 h-5 fill-black dark:fill-white hover:fill-light-primary-light dark:hover:fill-dark-primary-light' /> 

                  <Image
                    src={worldIcon}
                    alt="World Icon"
                    height={22}
                    width={22}
                  />
                  <Image
                    src={discordIcon}
                    alt="Discord Icon"
                    height={24}
                    width={24}
                  />
                </div> */}
              </div>
              <div className="max-w-[46rem] flex flex-col justify-center">
                <p className="text-sm">by {data?.symbol}</p>
                <p
                  className={`mt-2 text-sm overflow-hidden ${
                    showMore && "-webkit-line-clamp-2"
                  }`}
                  style={{
                    display: "-webkit-box",
                    WebkitLineClamp: showMore ? "unset" : 2,
                    WebkitBoxOrient: "vertical",
                  }}
                >
                  {data?.description}
                </p>
                <button
                  className="mt-2 w-max text-sm underline"
                  onClick={toggleShowMore}
                >
                  {showMore ? "Read Less" : "Read More"}
                </button>
                <span className="mt-3">
                  {/* <Button
                      btnColorType="BlackToWhite"
                      text="View All Collections"
                    /> */}
                  <Button className="mt-[6px] bg-secondary-dark px-[10px] py-[12px] rounded-[6px] text-white hover:bg-primary-dark">
                    View All Collections
                  </Button>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTBrandInfo;
