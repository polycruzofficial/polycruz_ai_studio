import React from 'react';
import { Typography, Modal, Box, Button } from "@mui/material";
import { XMarkIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import EthIcon from "components/Icon/crypto-icon/EthIcon";

const modalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  maxWidth: '500px',
  width: '90%',
  bgcolor: '#1A1A1A',
  boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)',
  borderRadius: '16px',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  p: 0,
};

interface SweepModalsProps {
  sweepModalOpen: boolean;
  setSweepModalOpen: (open: boolean) => void;
  errorModalOpen: boolean;
  setErrorModalOpen: (open: boolean) => void;
  selectedNFTs: any[];
  invalidNFTs: any[];
  getTotalPrice: () => number;
  handleSweepConfirm: () => Promise<void>;
  isProcessing: boolean;
}

const SweepModals: React.FC<SweepModalsProps> = ({
  sweepModalOpen,
  setSweepModalOpen,
  errorModalOpen,
  setErrorModalOpen,
  selectedNFTs,
  invalidNFTs,
  getTotalPrice,
  handleSweepConfirm,
  isProcessing
}) => {
  return (
    <>
      <Modal 
        open={sweepModalOpen} 
        onClose={() => !isProcessing && setSweepModalOpen(false)}
      >
        <Box sx={modalStyle}>
          <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 p-6 rounded-t-2xl border-b border-white/10">
            <div className="flex justify-between items-center">
              <Typography variant="h6" className="text-white font-bold text-xl">
                Sweep {selectedNFTs.length} NFTs
              </Typography>
              {!isProcessing && (
                <XMarkIcon 
                  className="h-6 w-6 cursor-pointer text-white/60 hover:text-white transition-colors" 
                  onClick={() => setSweepModalOpen(false)}
                />
              )}
            </div>
          </div>
          
          <div className="p-6">
            <div className="max-h-[400px] overflow-y-auto mb-6 space-y-3">
              {selectedNFTs.map((nft, index) => (
                <div key={index} className="flex items-center justify-between bg-black/20 p-3 rounded-lg border border-white/5">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg overflow-hidden">
                      <img 
                        src={nft.token.image} 
                        alt={nft.token.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-white font-medium">{nft.token.name}</p>
                      <p className="text-white/60 text-sm">#{nft.token.tokenId}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium">
                      {nft.market?.floorAsk?.price?.amount?.decimal || 0}
                    </span>
                    <EthIcon className="h-4 w-4 text-white" />
                  </div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-white/5 rounded-lg">
                <Typography className="text-white/80">Total Amount</Typography>
                <div className="flex items-center gap-2">
                  <Typography className="text-white font-bold text-xl">
                    {getTotalPrice()}
                  </Typography>
                  <EthIcon className="h-5 w-5 text-white" />
                </div>
              </div>

              <Button
                fullWidth
                variant="contained"
                onClick={handleSweepConfirm}
                disabled={isProcessing}
                className={`py-4 text-lg font-bold rounded-xl transition-all duration-200 ${
                  isProcessing 
                    ? 'bg-blue-500/50 cursor-not-allowed' 
                    : 'bg-blue-500 hover:bg-blue-600'
                }`}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-3">
                    <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    Processing Transaction...
                  </div>
                ) : (
                  'Confirm Sweep'
                )}
              </Button>
            </div>
          </div>
        </Box>
      </Modal>

      <Modal 
        open={errorModalOpen} 
        onClose={() => setErrorModalOpen(false)}
      >
        <Box sx={modalStyle}>
          <div className="bg-gradient-to-r from-red-500/10 to-orange-500/10 p-6 rounded-t-2xl border-b border-white/10">
            <div className="flex justify-between items-center">
              <Typography variant="h6" className="text-white font-bold text-xl">
                Unable to Sweep NFTs
              </Typography>
              <XMarkIcon 
                className="h-6 w-6 cursor-pointer text-white/60 hover:text-white transition-colors" 
                onClick={() => setErrorModalOpen(false)}
              />
            </div>
          </div>
          
          <div className="p-6">
            <div className="max-h-[400px] overflow-y-auto mb-6 space-y-3">
              {invalidNFTs.map((nft, index) => (
                <div key={index} className="flex items-center justify-between bg-red-500/10 p-4 rounded-lg border border-red-500/20">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-lg overflow-hidden">
                      <img 
                        src={nft.token.image} 
                        alt={nft.token.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-white font-medium">{nft.token.name}</p>
                      <p className="text-red-400 text-sm">Not listed for fixed price</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Button
              fullWidth
              variant="contained"
              onClick={() => setErrorModalOpen(false)}
              className="bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl"
            >
              Close
            </Button>
          </div>
        </Box>
      </Modal>
    </>
  );
};

export default SweepModals;