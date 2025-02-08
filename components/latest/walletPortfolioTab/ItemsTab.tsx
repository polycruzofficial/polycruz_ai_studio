import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import Switch from "components/latest/switch/Switch";
import View from "components/latest/view/View";
import searchIcon from "public/icons/header/search.svg";
import ListMore from "components/Icon/ListMore";
import ListBlockIcon from "components/Icon/ListBlockIcon";
import Info from "../info/Info";
import { useAccount } from "wagmi";
import { ethers } from "ethers";
import nftListingABI from "../../../contracts/nftListingABI";
import CustomListModal from "../../CustomListModal";
import tick from "assets/icons/tick.svg";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import ListNFTCard from "./ListNFTCard";
import CustomTables from "components/ui/tables/CustomTables";
import { toast } from "react-hot-toast";

interface NFT {
  token: {
    image: string;
    name: string;
    collection: { id: string };
    tokenId: string;
  };
}

interface ItemsTabProps {
  nfts: NFT[];
  onListingComplete: () => void;
  chainId: number;
}

const ItemsTab: React.FC<ItemsTabProps> = ({
  nfts,
  onListingComplete,
  chainId,
}) => {
  const [displayedNFTs, setDisplayedNFTs] = useState<NFT[]>(nfts);
  const [activitySelectedTab, setActivitySelectedTab] = useState(1);
  const [enabled, setEnabled] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { address } = useAccount();
  const [selectedToken, setSelectedToken] = useState<NFT["token"] | null>(null);
  const [isCustomModalOpen, setCustomModalOpen] = useState(false);
  const [listingNFT, setListingNFT] = useState<string | null>(null);

  useEffect(() => {
    const checkListedNFTs = async () => {
      if (typeof window.ethereum === "undefined" || !address) return;

      const provider = new ethers.BrowserProvider(window.ethereum);
      const contract = new ethers.Contract(
        "0x5d41b5282c77cb95d0b64c308e6b2baf06afebbb",
        nftListingABI,
        provider
      );

      const filteredNFTs = await Promise.all(
        nfts.map(async (nft) => {
          const isListed = await contract.isNFTListedCheck(
            nft.token.collection.id,
            nft.token.tokenId
          );
          return !isListed ? nft : null;
        })
      );

      setDisplayedNFTs(filteredNFTs.filter((nft): nft is NFT => nft !== null));
    };

    checkListedNFTs();
  }, [nfts, address]);

  const filteredNFTs = displayedNFTs.filter(nft => 
    nft.token.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleListingComplete = async ({
    price,
    currency,
    duration,
    dateTime,
  }: {
    price: string;
    currency: string;
    duration: string;
    dateTime: string;
  }) => {
    if (!selectedToken || !price) return;

    try {
      if (typeof window.ethereum === "undefined") {
        throw new Error("No ethereum provider found. Please install MetaMask.");
      }

      setListingNFT(selectedToken.tokenId);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const marketplaceAddress = "0x5d41b5282c77cb95d0b64c308e6b2baf06afebbb";
      
      const nftContract = new ethers.Contract(
        selectedToken.collection.id,
        ["function setApprovalForAll(address operator, bool approved) public",
         "function isApprovedForAll(address owner, address operator) public view returns (bool)"],
        signer
      );

      const marketplaceContract = new ethers.Contract(
        marketplaceAddress,
        nftListingABI,
        signer
      );

      const weiPrice = ethers.parseEther(price);
      const tokenIdBigInt = ethers.getBigInt(selectedToken.tokenId);
      const durationInDays = parseInt(duration.split(" ")[0]) * 30;
      const durationInSeconds = durationInDays * 24 * 60 * 60;

      const isApproved = await nftContract.isApprovedForAll(
        await signer.getAddress(),
        marketplaceAddress
      );

      const tx = !isApproved ? 
        await nftContract.setApprovalForAll(marketplaceAddress, true) :
        await marketplaceContract.listNFT(
          selectedToken.collection.id,
          tokenIdBigInt,
          weiPrice,
          durationInSeconds,
          false,
          "polycruz"
        );

      await tx.wait();

      if (isApproved) {
        setDisplayedNFTs(prev => 
          prev.filter(nft => nft.token.tokenId !== selectedToken.tokenId)
        );
        toast.success("NFT listed successfully!");
        onListingComplete();
        setCustomModalOpen(false);
      } else {
        const listingTx = await marketplaceContract.listNFT(
          selectedToken.collection.id,
          tokenIdBigInt,
          weiPrice,
          durationInSeconds,
          false,
          "polycruz"
        );
        await listingTx.wait();
        setDisplayedNFTs(prev => 
          prev.filter(nft => nft.token.tokenId !== selectedToken.tokenId)
        );
        toast.success("NFT listed successfully!");
        onListingComplete();
        setCustomModalOpen(false);
      }
    } catch (error: any) {
      console.error("Transaction Error:", error);
      toast.error(error.reason || "Failed to list NFT");
    } finally {
      setListingNFT(null);
    }
  };

  const column = [
    {
      label: "",
      render: () => (
        <span className="flex items-center gap-2 justify-center min-w-[30px]">
          <AddToWatchList height={4} weight={4} />
        </span>
      ),
    },
    {
      label: "Collection Name",
      value: "name",
      css: "min-w-[140px]",
      render: (row: any) => (
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-3">
            <span className="truncate max-w-[8.5rem]">{row?.token?.name}</span>
          </div>
          {row?.name && <Image height={14} width={14} src={tick} alt="verified" />}
        </div>
      ),
    },
    {
      label: "Token ID",
      render: (row: any) => (
        <span className="min-w-[100px] flex-1 flex flex-col items-end justify-center">
          #{row?.token?.tokenId}
        </span>
      ),
    },
  ];

  return (
    <div className="p-5 bg-dark-primary">
      <div className="grid gap-4">
        <div className="flex gap-3 flex-col sm:flex-row items-center">
          <div className="relative w-full sm:w-fit">
            <div className="bg-dark-secondary flex items-center h-[40px] min-w-[271px] rounded-[8px] p-[8px] border-dark-border border">
              <Image src={searchIcon} height={19} width={19} alt="search" />
              <Input
                className="text-[14px] bg-transparent border-0 text-white"
                placeholder="Search NFTs"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex justify-between w-full items-center">
            <span className="text-grey text-sm">{filteredNFTs.length} items</span>
            <div className="flex gap-3">
              <div className="flex items-center gap-3">
                <div className="flex gap-1 items-center text-sm text-grey">
                  <span>Hide Spam</span>
                  <Info height={5} weight={5} isTooltip={true} />
                </div>
                <Switch enabled={enabled} onChange={setEnabled} />
                <View
                  className="p-2"
                  categories={[
                    {
                      tabName: <ListMore className={activitySelectedTab === 0 ? "fill-primary stroke-primary" : "fill-grey stroke-grey"} />,
                      tabPanel: "ListMore",
                    },
                    {
                      tabName: <ListBlockIcon className={activitySelectedTab === 1 ? "fill-primary stroke-primary" : "fill-grey stroke-grey"} />,
                      tabPanel: "List",
                    },
                  ]}
                  selectedTab={activitySelectedTab}
                  setSelectedTab={setActivitySelectedTab}
                />
              </div>
            </div>
          </div>
        </div>

        {filteredNFTs.length > 0 ? (
          activitySelectedTab === 1 ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3 py-5">
              {filteredNFTs.map((nft, index) => (
                <ListNFTCard
                  key={index}
                  selectedTab={3}
                  nft={nft}
                  setSelectedToken={setSelectedToken}
                  setCustomModalOpen={setCustomModalOpen}
                  isListing={listingNFT === nft.token.tokenId}
                />
              ))}
            </div>
          ) : (
            <CustomTables columns={column} list={filteredNFTs} />
          )
        ) : (
          <div className="text-center py-20 text-grey">
            🔎 No items found
          </div>
        )}

        {selectedToken && (
          <CustomListModal
            open={isCustomModalOpen}
            onClose={() => {
              setCustomModalOpen(false);
              setListingNFT(null);
            }}
            nft={{
              image: selectedToken.image,
              name: selectedToken.name
            }}
            onSubmit={handleListingComplete}
          />
        )}
      </div>
    </div>
  );
};

export default ItemsTab;