import React, { useState, useEffect } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';

interface CancelBidModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCancelBid: (bidIndex: number) => void;
}

const CancelBidModal: React.FC<CancelBidModalProps> = ({
  isOpen,
  onClose,
  onCancelBid,
}) => {
  const [bidIndex, setBidIndex] = useState('');
  const [bgOpacity, setBgOpacity] = useState<number>(0); 

  useEffect(() => {
    if (isOpen) {
      setBgOpacity(0); 
      setTimeout(() => setBgOpacity(0.6), 100); 
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCancelBid(parseInt(bidIndex));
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

            <Dialog.Title className="text-lg font-medium leading-6 text-gray-200">
              Cancel Bid
            </Dialog.Title>

            <form onSubmit={handleSubmit}>
              <div className="mt-2">
                <input
                  type="number"
                  value={bidIndex}
                  onChange={(e) => setBidIndex(e.target.value)}
                  placeholder="Enter bid index"
                  className="w-full px-3 py-2 border border-gray-600 rounded-md bg-[#2C2F31] text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="mt-4">
                <button
                  type="submit"
                  className="inline-flex justify-center rounded-md border border-transparent bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2"
                >
                  Cancel Bid
                </button>
              </div>
            </form>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
};

export default CancelBidModal;
