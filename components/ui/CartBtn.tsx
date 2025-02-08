import { Box, DialogContent, Typography, Dialog, DialogTitle, IconButton } from "@mui/material";
import { useCart, useMyCartList } from "hooks/cart";
import { useTheme } from "next-themes";
import { useRouter } from "next/router";
import React, { useState, ReactNode } from "react";
import AppBtn from "./AppBtn";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";
import CloseIcon from '@mui/icons-material/Close';

type HeaderDialogProps = {
  onClose: () => void;
  open: boolean;
  children: ReactNode;
};

const HeaderDialog: React.FC<HeaderDialogProps> = ({ onClose, open, children }) => (
  <Dialog onClose={onClose} aria-labelledby="customized-dialog-title" open={open}>
    <DialogTitle id="customized-dialog-title">
      My Cart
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
    {children}
  </Dialog>
);

const CartBtn: React.FC = () => {
  const router = useRouter();
  const { nftList } = useCart();
  const { totalPrice } = useMyCartList(nftList);
  const { theme: appTheme = "" } = useTheme();
  const [showDialog, setShowDialog] = useState(false);

  return (
    <>
      <AppBtn onClick={() => setShowDialog(true)}>
        My Cart
      </AppBtn>
      <HeaderDialog
        onClose={() => setShowDialog(false)}
        open={showDialog}
      >
        <DialogContent dividers>
          <Box sx={{ minWidth: 180 }}>
            {totalPrice.ETH > 0 && (
              <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 1, cursor: 'pointer', paddingY: 2, paddingX: 3, borderRadius: 1, '&:hover': { backgroundColor: 'lightpurple' } }}>
                <Typography>Cart 1</Typography>
                <FormatEth amount={totalPrice.ETH} maximumFractionDigits={2} />
              </Box>
            )}
            {totalPrice.WETH > 0 && (
              <Box sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 1, cursor: 'pointer', paddingY: 2, paddingX: 3, borderRadius: 1, '&:hover': { backgroundColor: 'lightpurple' } }}>
                <Typography>Cart 2</Typography>
                <FormatWEth
                  amount={totalPrice.WETH}
                  maximumFractionDigits={2}
                />
              </Box>
            )}
            <Box
              sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 1, cursor: 'pointer', paddingY: 2, paddingX: 3, borderRadius: 1, '&:hover': { backgroundColor: 'lightpurple' } }}
              onClick={() => router.push("/nft/my-cart")}
            >
              <Typography>View All</Typography>
              <ShoppingCartIcon sx={{ fontSize: 16 }} />
            </Box>
          </Box>
        </DialogContent>
      </HeaderDialog>
    </>
  );
};

export default CartBtn;
