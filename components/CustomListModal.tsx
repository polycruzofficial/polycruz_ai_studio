import React, { useState } from "react";
import Image from "next/image";
import { Input } from "@/components/ui/input";

interface CustomListModalProps {
  open: boolean;
  onClose: () => void;
  nft: {
    image: string;
    name: string;
  };
  onSubmit: (data: { price: string; currency: string; duration: string; dateTime: string }) => void;
}

const CustomListModal: React.FC<CustomListModalProps> = ({
  open,
  onClose,
  nft,
  onSubmit,
}) => {
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("ETH");
  const [duration, setDuration] = useState("1 Month");
  const [dateTime, setDateTime] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-70">
      <div className="bg-[#1A1D1E] rounded-lg p-8 w-[500px] text-white relative">
        
        <button className="absolute top-2 right-2 text-white" onClick={onClose}>
          ✖
        </button>
        
        <h2 className="text-2xl font-bold mb-6">List Item for Sale</h2>
        
        <div className="flex items-center mb-6">
          <Image src={nft.image} alt={nft.name} width={50} height={50} />
          <div className="ml-4">
            <h3 className="font-semibold">{nft.name}</h3>
            <p className="text-sm text-gray-400">Cool Cats NFT | Sepolia Testnet</p>
          </div>
        </div>

      
        <div className="mb-6 flex items-center">
          <div className="flex-grow mr-2">
            <label className="block text-gray-300 mb-1">Enter a price</label>
            <Input
              className="mt-1 block w-full bg-gray-800 text-white"
              placeholder="Amount"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <div className="flex-shrink-0">
            <label className="block text-gray-300 mb-1">Currency</label>
            <select
              className="mt-1 block w-full bg-gray-800 text-white"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="ETH">ETH</option>
              <option value="USDC">USDC</option>
            </select>
          </div>
        </div>

     
        <div className="mb-6 flex items-center">
          <div className="flex-grow mr-2">
            <label className="block text-gray-300 mb-1">Expiration Duration</label>
            <select
              className="mt-1 block w-full bg-gray-800 text-white"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
            >
              <option value="1 Month">1 Month</option>
              <option value="2 Months">2 Months</option>
              <option value="3 Months">3 Months</option>
              <option value="6 Months">6 Months</option>
            </select>
          </div>
          <div className="flex-grow">
            <label className="block text-gray-300 mb-1">Expiration Date & Time</label>
            <input
              type="datetime-local"
              className="mt-1 block w-full bg-gray-800 text-white"
              value={dateTime}
              onChange={(e) => setDateTime(e.target.value)}
            />
          </div>
        </div>

       
        <div className="mb-6">
          <label className="block text-gray-300 mb-1">Total Earnings</label>
          <div className="flex items-center mt-1">
            <span className="mr-1">{price ? price : '0'}</span>
            <img src="https://cryptologos.cc/logos/ethereum-eth-logo.png" alt="Ethereum" className="h-5 w-5" />
          </div>
        </div>

    
        <div className="flex justify-center">
          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-lg w-full"
            onClick={() => onSubmit({ price, currency, duration, dateTime })}
          >
            List for Sale
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomListModal;
