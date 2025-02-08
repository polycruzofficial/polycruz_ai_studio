import React, { useState } from "react";
import Image from "next/image";
import { resolveIPFSUri } from "../../../utils/ipfs";

interface NFT {
  token: {
    image: string;
    name: string;
    collection: { id: string };
    tokenId: string;
  };
}

interface ListNFTCardProps {
  selectedTab: number;
  nft: NFT;
  setSelectedToken: (token: NFT["token"]) => void;
  setCustomModalOpen: (isOpen: boolean) => void;
  isListing?: boolean;
}

const ListNFTCard: React.FC<ListNFTCardProps> = ({
  selectedTab,
  nft,
  setSelectedToken,
  setCustomModalOpen,
  isListing = false
}) => {
  const [hovered, setHovered] = useState(false);
  const imageUrl = resolveIPFSUri(nft.token.image);

  const handleListClick = (token: NFT["token"]) => {
    setSelectedToken(token);
    setCustomModalOpen(true);
  };

  return (
    <div
      className="relative rounded-xl border group overflow-hidden h-full bg-dark-secondary border-dark-border hover:border-primary transition-colors duration-200"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative overflow-hidden aspect-square">
        <Image
          className="object-cover w-full h-full transform transition-transform duration-200 group-hover:scale-110"
          src={imageUrl}
          alt={nft.token.name || "NFT Image"}
          fill
          unoptimized={imageUrl.startsWith('https://ipfs.io')}
          loader={({ src }) => src}
        />
        {isListing && (
          <div className="absolute inset-0 bg-black/70 flex items-center justify-center flex-col">
            <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary"></div>
            <p className="text-white mt-4 text-sm font-medium">Listing in progress...</p>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <div className="text-white font-medium truncate">
            {nft.token.name || "Unnamed NFT"}
          </div>
        </div>
        
        <div className="text-sm text-grey truncate mb-2">
          Token ID: #{nft.token.tokenId}
        </div>

        {!isListing && hovered && (
          <button
            className="w-full py-2.5 px-4 bg-primary hover:bg-primary-dark text-white rounded-lg transition-colors duration-200 text-sm font-medium"
            onClick={() => handleListClick(nft.token)}
          >
            List Item
          </button>
        )}
      </div>
    </div>
  );
};

export default ListNFTCard;