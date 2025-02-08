import React, { useState } from 'react';
import { Dialog } from '@headlessui/react';
import FormatEth from 'components/FormatEth';

interface CustomBidModalProps {
  isOpen: boolean;
  onClose: () => void;
  collectionId: string;
  tokenId: string;
  onBidComplete: (data: any) => void;
  onBidError: (error: any, data: any) => void;
}

const CustomBidModal: React.FC<CustomBidModalProps> = ({
  isOpen,
  onClose,
  collectionId,
  tokenId,
  onBidComplete,
  onBidError,
}) => {
  const [bidAmount, setBidAmount] = useState('');

  const handleBid = async () => {
    try {
    
      const bidData = { collectionId, tokenId, amount: bidAmount };
     
      onBidComplete(bidData);
      onClose();
    } catch (error) {
      onBidError(error, { collectionId, tokenId, amount: bidAmount });
    }
  };

  return (
    <Dialog open={isOpen} onClose={onClose} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-sm rounded bg-white p-6 dark:bg-secondary-dark">
          <Dialog.Title className="text-lg font-medium text-black dark:text-white mb-4">Make an Offer</Dialog.Title>
          <div className="mb-4">
            <label htmlFor="bidAmount" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              Bid Amount (ETH)
            </label>
            <input
              type="number"
              id="bidAmount"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
              placeholder="0.00"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancel
            </button>
            <button
              onClick={handleBid}
              className="px-4 py-2 text-sm font-medium text-white bg-primary rounded-md hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Place Bid
            </button>
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};

export default CustomBidModal;