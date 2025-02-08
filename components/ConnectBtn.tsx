import React, { useState, useEffect, useContext } from 'react';
import { useAccount, useConnect, useDisconnect, useEnsName, useEnsAvatar } from 'wagmi';
import { GlobalContext } from 'context/GlobalState';
import AppBtn from './ui/AppBtn';
import EthAccount from './EthAccount';
import { useUserTokens } from '@reservoir0x/reservoir-kit-ui'; 
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import LogoutIcon from '@mui/icons-material/Logout';
import { useTheme } from 'next-themes';
import { truncateAddress } from 'lib/truncateText';
import FormatEth from './FormatEth';

const wallets = {
  injected: {
    icon: '/icons/MetaMask.svg',
    name: 'MetaMask',
    href: 'https://metamask.io/download/',
  },
  walletConnect: {
    icon: '/icons/WalletConnect.svg',
    name: 'Wallet Connect',
    href: 'https://docs.walletconnect.com/quick-start/dapps/client',
  },
};

const ConnectBtn = () => {
  const { state, dispatch } = useContext(GlobalContext);
  const { open } = state.connectWallet;
  const account = useAccount();
  const { connectAsync, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { theme: appTheme = '' } = useTheme();
  const { data: ensName } = useEnsName({ address: account?.address });
  const { data: ensAvatar } = useEnsAvatar({ name: account?.address }); 
  const { data: tokens } = useUserTokens(account?.address || ''); 
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    setConnected(account.isConnected);
  }, [account.isConnected]);

  const onClose = () => dispatch({ type: 'CONNECT_WALLET', payload: false });

  return (
    <>
      <AppBtn onClick={() => connected ? disconnect() : dispatch({ type: 'CONNECT_WALLET', payload: true })}>
        {connected ? (
          <EthAccount address={account.address} ens={{ avatar: ensAvatar, name: ensName }} />
        ) : 'Connect'}
      </AppBtn>
      <Dialog onClose={onClose} aria-labelledby="customized-dialog-title" open={open}>
        <DialogTitle id="customized-dialog-title">
          Connect Wallet
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={{
              position: 'absolute',
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Typography gutterBottom>Choose Your Preferred Wallet Provider</Typography>
          {connectors.map((connector: any) => (
            <Box key={connector.id} onClick={() => connectAsync({ connector }).then(() => dispatch({ type: 'CONNECT_WALLET', payload: false }))}>
              <a target="_blank" rel="noreferrer noopener" className="reservoir-h6 font-headings flex items-center justify-between py-2 px-12 dark:text-white">
                <div className="flex items-center gap-2">
                  {wallets[connector.id as keyof typeof wallets]?.icon && <img src={wallets[connector.id as keyof typeof wallets].icon} alt="" className="w-8" />}
                  <div>{wallets[connector.id as keyof typeof wallets]?.name}</div>
                </div>
                <ChevronRightIcon className="h-6 w-6" />
              </a>
            </Box>
          ))}
        </DialogContent>
      </Dialog>
      {connected && (
        <div>
          <h3>NFTs Owned by {truncateAddress(account.address || '')}</h3>
          <ul>
            {tokens?.map((token, index) => (
              <li key={index}>{token.token?.name} - {token.token?.tokenId}</li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
};

export default ConnectBtn;
