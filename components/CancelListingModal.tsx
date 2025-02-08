import React from 'react';

interface CancelListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  listing?: {
    name?: string;
    price?: string;
  };
}

const CancelListingModal: React.FC<CancelListingModalProps> = ({ isOpen, onClose, onConfirm, listing }) => {
  if (!isOpen) return null;

  const defaultName = 'Unnamed NFT';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center">
      <div className="bg-[#1A1D1E] p-8 rounded-lg w-[500px] text-white relative">
        <button className="absolute top-2 right-2 text-white" onClick={onClose}>
          ✖
        </button>

        <h2 className="text-2xl font-bold mb-6">Cancel Listing</h2>
        
        <div className="mb-6">
          <h3 className="font-semibold text-xl">{listing?.name || defaultName}</h3>
          <p className="text-sm text-gray-400">Cool Cats NFT | Sepolia Testnet</p>
        </div>

        <p className="mb-6 text-lg">Are you sure you want to cancel this listing?</p>

        <div className="flex justify-end">
          <button onClick={onClose} className="mr-4 px-6 py-3 text-sm font-medium text-gray-300 bg-gray-800 rounded-md hover:bg-gray-700">
            No, Keep Listing
          </button>
          <button onClick={onConfirm} className="px-6 py-3 text-sm font-medium text-white bg-red-600 rounded-md hover:bg-red-700">
            Yes, Cancel Listing
          </button>
        </div>
      </div>
    </div>
  );
};

export default CancelListingModal;