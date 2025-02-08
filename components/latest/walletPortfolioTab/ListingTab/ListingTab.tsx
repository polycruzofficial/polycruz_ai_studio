import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import Image from "next/image";
import nftListingABI from "../../../../contracts/nftListingABI";
import { useAccount } from "wagmi";
import EditListingModal from "../../../EditListingModal";
import CancelListingModal from "../../../CancelListingModal";
import { toast } from "react-hot-toast";
import { formatDistanceToNow } from "date-fns";

const ListingTab = () => {
  const [listings, setListings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const contractAddress = "0x5d41b5282c77cb95d0b64c308e6b2baf06afebbb";
  const { address } = useAccount();
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [cancelModalOpen, setCancelModalOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState<any>(null);

  useEffect(() => {
    if (address) {
      fetchListings();
    }
  }, [address]);

  const fetchListings = async () => {
    if (typeof window !== "undefined" && window.ethereum && address) {
      setIsLoading(true);
      setError(null);
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const contract = new ethers.Contract(
          contractAddress,
          nftListingABI,
          provider
        );

        const filter = contract.filters.Listed(address);
        const events = await contract.queryFilter(filter);
        const currentBlock = await provider.getBlock('latest');
        const currentTimestamp = currentBlock ? Number(currentBlock.timestamp) : Math.floor(Date.now() / 1000);

        const currentListings = await Promise.all(
          events.map(async (event: any) => {
            const [
              owner,
              nftContract,
              tokenId,
              price,
              endTime,
              isAuction,
              platformTag,
            ] = event.args;
            
            const isListed = await contract.isNFTListedCheck(nftContract, tokenId);
            
            if (isListed) {
              try {
                const nftContract = new ethers.Contract(
                  event.args.nftContract,
                  ["function tokenURI(uint256) view returns (string)"],
                  provider
                );
                const tokenURI = await nftContract.tokenURI(tokenId);
                const response = await fetch(tokenURI);
                const metadata = await response.json();
                const block = await provider.getBlock(event.blockNumber);
                const timestamp = block ? Number(block.timestamp) : currentTimestamp;
                
                return {
                  owner,
                  nftContract: event.args.nftContract,
                  tokenId,
                  price,
                  endTime,
                  isAuction,
                  platformTag,
                  image: metadata.image,
                  name: metadata.name,
                  listingTime: timestamp
                };
              } catch (err) {
                return {
                  owner,
                  nftContract: event.args.nftContract,
                  tokenId,
                  price,
                  endTime,
                  isAuction,
                  platformTag,
                  image: "/placeholder-nft.png",
                  name: `NFT #${tokenId}`,
                  listingTime: currentTimestamp
                };
              }
            }
            return null;
          })
        );

        setListings(currentListings.filter((listing) => listing !== null));
      } catch (err) {
        setError("Failed to fetch listings. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    }
  };

  const formatTimeDistance = (timestamp: number | undefined) => {
    if (!timestamp) return "Unknown time";
    try {
      return formatDistanceToNow(timestamp * 1000, { addSuffix: true });
    } catch (error) {
      return "Invalid date";
    }
  };

  const handleEditListing = async (newPrice: string, newDuration: string) => {
    if (!window.ethereum || !selectedListing) return;
    
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        contractAddress,
        nftListingABI,
        signer
      );

      const priceInWei = ethers.parseEther(newPrice);
      const durationInSeconds = parseInt(newDuration) * 24 * 60 * 60;
      
      toast.loading("Updating listing...");
      const transaction = await contract.editListing(
        selectedListing.nftContract,
        selectedListing.tokenId,
        priceInWei,
        durationInSeconds
      );
      
      await transaction.wait();
      toast.success("Listing updated successfully!");
      
      fetchListings();
      setEditModalOpen(false);
    } catch (error: any) {
      toast.error(error.reason || "Failed to update listing");
    }
  };

  const handleCancelListing = async () => {
    if (!window.ethereum || !selectedListing) return;
    
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(
        contractAddress,
        nftListingABI,
        signer
      );

      toast.loading("Cancelling listing...");
      const transaction = await contract.delistNFT(
        selectedListing.nftContract,
        selectedListing.tokenId
      );
      
      await transaction.wait();
      toast.success("Listing cancelled successfully!");
      
      fetchListings();
      setCancelModalOpen(false);
    } catch (error: any) {
      toast.error(error.reason || "Failed to cancel listing");
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-[200px] text-white">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center py-10 bg-dark-secondary rounded-lg">
        {error}
      </div>
    );
  }

  return (
    <div className="p-5 bg-dark-primary">
      {listings.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {listings.map((listing, index) => (
            <div key={index} className="bg-dark-secondary rounded-xl overflow-hidden border border-dark-border">
              <div className="relative aspect-square">
                <Image
                  src={listing.image}
                  alt={listing.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2">
                  <Image
                    src="https://pbs.twimg.com/profile_images/1720442489851846656/3gL1RWXc_400x400.jpg"
                    alt="PolyCruz"
                    width={24}
                    height={24}
                    className="rounded-full"
                  />
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="text-white font-medium truncate">{listing.name}</h3>
                
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-grey">Price:</span>
                    <span className="text-primary font-medium">
                      {ethers.formatEther(listing.price)} ETH
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-grey">Listed:</span>
                    <span className="text-grey">{formatTimeDistance(listing.listingTime)}</span>
                  </div>

                  <div className="text-xs text-primary-light mt-1">Listed on PolyCruz</div>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => {
                      setSelectedListing(listing);
                      setEditModalOpen(true);
                    }}
                    className="flex-1 bg-primary hover:bg-primary-dark text-white rounded-lg py-2 transition-colors text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      setSelectedListing(listing);
                      setCancelModalOpen(true);
                    }}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white rounded-lg py-2 transition-colors text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center bg-dark-secondary rounded-lg">
          <div className="text-2xl mb-2">🏷</div>
          <div className="text-white font-medium">No Items Listed for Sale</div>
          <div className="text-grey mt-2">
            Go to your items to start selling on the marketplace.
          </div>
        </div>
      )}

      <EditListingModal
        isOpen={editModalOpen}
        onClose={() => setEditModalOpen(false)}
        listing={selectedListing}
        onEdit={handleEditListing}
      />

      <CancelListingModal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        onConfirm={handleCancelListing}
        listing={selectedListing}
      />
    </div>
  );
};

export default ListingTab;