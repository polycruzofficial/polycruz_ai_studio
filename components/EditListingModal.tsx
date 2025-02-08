import React, { useState, useEffect } from 'react';
import { Input } from "@/components/ui/input";

interface EditListingModalProps {
  isOpen: boolean;
  onClose: () => void;
  listing: {
    name: string;
    price: string;
  } | null;
  onEdit: (newPrice: string, newDuration: string) => Promise<void>;
}

const EditListingModal: React.FC<EditListingModalProps> = ({ isOpen, onClose, listing, onEdit }) => {
  const [newPrice, setNewPrice] = useState('');
  const [duration, setDuration] = useState("1 Month");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (listing?.price) {
      setNewPrice(listing.price);
    } else {
      setNewPrice('');
    }
  }, [listing]);

  if (!isOpen || !listing) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);
    try {
      await onEdit(newPrice, duration);
      onClose();
    } catch (err) {
      setError('Failed to update listing. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const ethToUsd = (ethPrice: string): string => {
    const ethValue = parseFloat(ethPrice);
    if (isNaN(ethValue) || ethValue <= 0) return '0.00';
    const usdValue = ethValue * 2000;
    return usdValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  const isValidPrice = newPrice !== '' && !isNaN(parseFloat(newPrice)) && parseFloat(newPrice) > 0;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-70">
      <div className="bg-[#1A1D1E] rounded-lg p-8 w-[500px] text-white relative">
        <button className="absolute top-2 right-2 text-white" onClick={onClose}>
          ✖
        </button>
        
        <h2 className="text-2xl font-bold mb-6">Edit Listing</h2>
        
        <div className="mb-6">
          <h3 className="font-semibold text-xl">{listing.name}</h3>
          <p className="text-sm text-gray-400">Cool Cats NFT | Sepolia Testnet</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-6">
            <label className="block text-gray-300 mb-1">New Price (ETH)</label>
            <Input
              className="mt-1 block w-full bg-gray-800 text-white"
              placeholder="Enter new price in ETH"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              disabled={isSubmitting}
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-300 mb-1">New Expiration Duration</label>
            <select
              className="mt-1 block w-full bg-gray-800 text-white p-2 rounded"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              disabled={isSubmitting}
            >
              <option value="1 Month">1 Month</option>
              <option value="2 Months">2 Months</option>
              <option value="3 Months">3 Months</option>
              <option value="6 Months">6 Months</option>
            </select>
          </div>

          <div className="mb-6">
  <label className="block text-gray-300 mb-1">Total Earnings</label>
  <div className="flex items-center mt-1">
    <span className="mr-1">{isValidPrice ? newPrice : '0'}</span>
    <img src="https://cryptologos.cc/logos/ethereum-eth-logo.png" alt="Ethereum" className="h-5 w-5" />
  </div>
  {isValidPrice && (
    <div className="text-sm text-gray-400 mt-1">
      ${ethToUsd(newPrice)} USD
    </div>
  )}
</div>


          {error && (
            <div className="mb-4 text-red-500 text-sm">
              {error}
            </div>
          )}

          <div className="flex justify-center">
            <button
              type="submit"
              className={`bg-blue-600 text-white px-6 py-3 rounded-lg w-full ${isSubmitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Updating...' : 'Update Listing'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditListingModal;