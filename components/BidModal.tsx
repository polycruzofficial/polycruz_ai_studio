import React, { useState, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';

interface BidModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlaceBid: (bidAmount: string) => Promise<void>;
  currentHighestBid: string;
  listingPrice: string;
  nftName: string;
}

const BidModal: React.FC<BidModalProps> = ({
  isOpen,
  onClose,
  onPlaceBid,
  currentHighestBid,
  listingPrice,
  nftName,
}) => {
  const [bidAmount, setBidAmount] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [bgOpacity, setBgOpacity] = useState<number>(0); 

  useEffect(() => {
    if (isOpen) {
      setBgOpacity(0); 
      setTimeout(() => setBgOpacity(0.6), 100); 
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const minBid = Math.max(
      parseFloat(currentHighestBid),
      parseFloat(listingPrice)
    );

    if (parseFloat(bidAmount) <= minBid) {
      setError(`Bid must be higher than ${minBid} ETH`);
      setIsLoading(false);
      return;
    }

    try {
      await onPlaceBid(bidAmount);
      onClose();
    } catch (error: any) {
      console.error('Error placing bid:', error);
      if (error.message.includes('Bid too low')) {
        setError('Your bid is too low. Please increase your bid amount.');
      } else if (error.code === 'ACTION_REJECTED') {
        setError('Transaction rejected. Please try again.');
      } else {
        setError('An error occurred while placing the bid. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        {/* Background opacity transition */}
        <div
          className="fixed inset-0 flex items-center justify-center z-50"
          style={{ backgroundColor: `rgba(0, 0, 0, ${bgOpacity})`, transition: 'background-color 0.5s ease' }}
        >
          <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-[#1A1D1E] p-6 text-left align-middle shadow-xl transition-all relative border border-solid border-gray-700">
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-400 hover:text-white text-2xl"
            >
              &times;
            </button>

            <h3 className="text-2xl font-bold text-gray-200">Place a Bid</h3>
            <p className="text-md text-gray-400 mt-1">For {nftName}</p>

            <form onSubmit={handleSubmit}>
              <div className="mt-4 border border-gray-600 p-4 rounded-lg">
                <div className="mb-4">
                  <h4 className="text-md text-gray-400 font-semibold">
                    🏆 Current Highest Bid
                  </h4>
                  <p className="text-2xl text-white font-bold">
                    {currentHighestBid} <span className="text-gray-400 text-sm">ETH</span>
                  </p>
                </div>
                <div>
                  <h4 className="text-md text-gray-400 font-semibold">
                    🔖 Listing Price
                  </h4>
                  <p className="text-2xl text-white font-bold">
                    {listingPrice} <span className="text-gray-400 text-sm">ETH</span>
                  </p>
                </div>
              </div>

              <div className="mt-4">
                <input
                  type="number"
                  step="0.000000000000000001"
                  value={bidAmount}
                  onChange={(e) => setBidAmount(e.target.value)}
                  placeholder="Enter bid amount in ETH"
                  className="w-full px-3 py-2 border border-gray-600 rounded-md bg-[#2C2F31] text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                  disabled={isLoading}
                />
                {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
              </div>

              <div className="mt-4">
                <button
                  type="submit"
                  className="inline-flex justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                  disabled={isLoading}
                >
                  {isLoading ? 'Placing Bid...' : 'Place Bid'}
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
};

export default BidModal;
