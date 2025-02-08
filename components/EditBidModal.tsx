import React, { useState, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { ethers } from 'ethers';

interface EditBidModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEditBid: (bidIndex: number, newBidAmount: string) => Promise<void>;
  currentBid: { index: number; amount: string } | undefined;
  currentHighestBid: string;
  listingPrice: string;
  nftName: string;
}

const EditBidModal: React.FC<EditBidModalProps> = ({ 
  isOpen, 
  onClose, 
  onEditBid, 
  currentBid,
  currentHighestBid, 
  listingPrice,
  nftName
}) => {
  const [newBidAmount, setNewBidAmount] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (isOpen && currentBid) {
      setNewBidAmount(currentBid.amount);
      setError('');
      setIsLoading(false);
    }
  }, [isOpen, currentBid]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    const minBid = Math.max(parseFloat(currentHighestBid), parseFloat(listingPrice));

    if (parseFloat(newBidAmount) <= minBid) {
      setError(`New bid must be higher than ${minBid} ETH`);
      setIsLoading(false);
      return;
    }

    try {
      if (currentBid) {
        await onEditBid(currentBid.index, newBidAmount);
        onClose();
      } else {
        throw new Error("Current bid is undefined");
      }
    } catch (error: any) {
      console.error("Error editing bid:", error);
      if (error.message.includes("Bid too low")) {
        setError("Your new bid is too low. Please increase your bid amount.");
      } else if (error.code === "ACTION_REJECTED") {
        setError("Transaction rejected. Please try again.");
      } else {
        setError("An error occurred while editing the bid. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (!currentBid) {
    return null; 
  }

  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="relative z-10" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-25" />
        </Transition.Child>

        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                <Dialog.Title
                  as="h3"
                  className="text-lg font-medium leading-6 text-gray-900"
                >
                  Edit Bid for {nftName}
                </Dialog.Title>
                <form onSubmit={handleSubmit}>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Current Highest Bid: {currentHighestBid} ETH
                    </p>
                    <p className="text-sm text-gray-500 mb-2">
                      Listing Price: {listingPrice} ETH
                    </p>
                    <p className="text-sm text-gray-500 mb-2">
                      Your Current Bid: {currentBid.amount} ETH
                    </p>
                    <input
                      type="number"
                      step="0.000000000000000001"
                      value={newBidAmount}
                      onChange={(e) => setNewBidAmount(e.target.value)}
                      placeholder="Enter new bid amount in ETH"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                      disabled={isLoading}
                    />
                    {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
                  </div>

                  <div className="mt-4">
                    <button
                      type="submit"
                      className="inline-flex justify-center rounded-md border border-transparent bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900 hover:bg-blue-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                      disabled={isLoading}
                    >
                      {isLoading ? 'Updating Bid...' : 'Update Bid'}
                    </button>
                  </div>
                </form>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default EditBidModal;