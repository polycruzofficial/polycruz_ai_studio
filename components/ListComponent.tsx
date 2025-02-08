import React, { useState } from 'react';
import { useReservoirClient, ListModal, ListingCallbackData, ListModalStepData, CancelListingModal } from '@reservoir0x/reservoir-kit-ui';
import { UserToken } from '../@/types/userToken';
import Button from '../components/ui/Button';

type Props = {
  token: UserToken;
  onSuccess: () => void;
};

const ListComponent: React.FC<Props> = ({ token, onSuccess }) => {
  const client = useReservoirClient();
  const [open, setOpen] = useState(false);
  const [isCancelModalOpen, setCancelModalOpen] = useState(false);

  const handleList = async () => {
    try {
      setOpen(true);
    } catch (error) {
      console.error("Listing Error: ", error);
    }
  };

  const handleCancel = async () => {
    setCancelModalOpen(true);
  };

  const handleClose = (data: ListingCallbackData, stepData: ListModalStepData | null) => {
    console.log('Step Data:', stepData);
    onSuccess();
  };

  return (
    <div>
      <Button onClick={handleList}>List</Button>
      <Button onClick={handleCancel}>Cancel Listing</Button>
      <ListModal
        trigger={<button>List Item</button>}
        collectionId={token.contractAddress}
        tokenId={token.tokenId}
        currencies={[
          {
            contract: '0x0000000000000000000000000000000000000000',
            symbol: 'ETH',
          },
          {
            contract: '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48',
            symbol: 'USDC',
            decimals: 6
          },
        ]}
        openState={[open, setOpen]}
        onGoToToken={() => console.log('Awesome!')}
        onListingComplete={(data) => {
          console.log('Listing Complete', data);
          setOpen(false);
          onSuccess();
        }}
        onListingError={(error, data) => {
          console.log('Transaction Error', error, data);
        }}
        onClose={handleClose}
      />
      <CancelListingModal
        trigger={null}
        openState={[isCancelModalOpen, setCancelModalOpen]}
        listingId="0x26546d77a4511a2c0c2ab24970cdad886fad35f9f875bbb524f1d92775115153" 
        onCancelComplete={(data: any) => {
          console.log('Listing Canceled', data);
          setCancelModalOpen(false); 
        }}
        onCancelError={(error: any, data: any) => {
          console.log('Listing Cancel Error', error, data);
        }}
        onClose={(data, currentStep) => {
          console.log('CancelListingModal Closed');
        }}
      />
    </div>
  );
};

export default ListComponent;
