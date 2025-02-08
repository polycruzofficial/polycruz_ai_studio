import { useMemo, useState } from "react";
import Button from "@mui/material/Button";
import { CreateMUIStyled, styled } from "@mui/material/styles";
import Dialog, { DialogProps } from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Typography from "@mui/material/Typography";
import AppDropDown from "components/ui/AppDropDown";
import { Box } from "@mui/material";
import { Close } from "@mui/icons-material";
import AddIcon from "@mui/icons-material/Add";
import CachedIcon from "@mui/icons-material/Cached";
import { useTheme } from "next-themes";
export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialog = styled(Dialog)(
  ({ theme, appTheme }: { theme?: any; appTheme: string }) => ({
    "& .MuiDialogTitle-root": {
      padding: theme.spacing(2),
      backgroundColor: appTheme === "dark" ? "#283046" : "white",
      color: appTheme === "dark" ? "#d0d2d6" : "black",
      m: 0,
      p: 2,
      fontSize: 15,
    },
    "& .MuiDialogContent-root": {
      padding: theme.spacing(2),
      backgroundColor: appTheme === "dark" ? "#283046" : "white",
    },
    "& .MuiDialogActions-root": {
      padding: theme.spacing(1),
      backgroundColor: appTheme === "dark" ? "#283046" : "white",
    },
  })
);

function BootstrapDialogTitle(props: DialogTitleProps) {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: "absolute",
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500],
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
}

type Props = {
  open: boolean;
  setOpen: (v: boolean) => void;
  list: string[];
  setList: (v: string[]) => void;
};
type SelectType = "CUSTOM" | "CLASSIC" | "PRICE_CHANGE" | "TRADERS" | "HOLDERS";

const typeList: { label: string; value: SelectType }[] = [
  { label: "Custom", value: "CUSTOM" },
  { label: "Classic", value: "CLASSIC" },
  { label: "Price Change", value: "PRICE_CHANGE" },
  { label: "Traders", value: "TRADERS" },
  { label: "Holders", value: "HOLDERS" },
];

export const SelectedTypeList = {
  CUSTOM: [
    "marketCap",
    "marketCapChange",
    "volume",
    "volumePercent",
    "volumeChart",
    "liquidity",
    "liquidityChange",
    "sales",
    "salesChange",
    "floorPrice",
    "floorPriceChange",
    "floorPriceChart",
    "avgPrice",
    "avgPriceChange",
    "whales",
    "whalesChange",
    "whaleRatio",
    "blueChipHolder",
    "blueChipHolderChange",
    "blueChipRatio",
    "holder",
    "holderChange",
    "trades",
    "tradersChange",
    "buyers",
    "buyersChange",
    "sellers",
    "sellersChange",
  ],
  CLASSIC: [
    "marketCap",
    "volume",
    "volumeChart",
    "sales",
    "floorPrice",
    "floorPriceChart",
    "whales",
    "blueChipHolder",
  ],
  PRICE_CHANGE: [
    "volume",
    "volumePercent",
    "floorPrice",
    "floorPriceChange",
    "floorPriceChart",
    "avgPrice",
    "avgPriceChange",
  ],
  TRADERS: [
    "volume",
    "volumePercent",
    "liquidity",
    "liquidityChange",
    "sales",
    "salesChange",
    "buyers",
    "sellers",
  ],
  HOLDERS: [
    "marketCap",
    "marketCapChange",
    "whales",
    "whaleRatio",
    "blueChipHolder",
    "blueChipRatio",
    "holder",
  ],
};
const allTypes = {
  "Market Cap": [
    {
      label: "Market Cap",
      value: "marketCap",
    },
    {
      label: "Market Cap Change",
      value: "marketCapChange",
    },
  ],
  Trade: [
    {
      label: "Volume",
      value: "volume",
    },
    {
      label: "Volume Change",
      value: "volumePercent",
    },
    {
      label: "Volume Chart",
      value: "volumeChart",
    },
    {
      label: "Liquidity",
      value: "liquidity",
    },
    {
      label: "Liquidity Change",
      value: "liquidityChange",
    },
    {
      label: "Sales",
      value: "sales",
    },
    {
      label: "Sales Change",
      value: "salesChange",
    },
  ],
  Price: [
    {
      label: "Floor Price",
      value: "floorPrice",
    },
    {
      label: "Floor Price Change",
      value: "floorPriceChange",
    },
    {
      label: "Floor Price Chart",
      value: "floorPriceChart",
    },
    {
      label: "Avg Price",
      value: "avgPrice",
    },
    {
      label: "Avg Price Change",
      value: "avgPriceChange",
    },
  ],
  Holder: [
    {
      label: "Whales",
      value: "whales",
    },
    {
      label: "Whales Change",
      value: "whalesChange",
    },
    {
      label: "Whale Ratio",
      value: "whaleRatio",
    },
    {
      label: "Blue Chip Holder",
      value: "blueChipHolder",
    },
    {
      label: "Blue Chip Holder Change",
      value: "blueChipHolderChange",
    },
    {
      label: "Blue Chip Ratio",
      value: "blueChipRatio",
    },
    {
      label: "Holder",
      value: "holder",
    },
    {
      label: "Holder Change",
      value: "holderChange",
    },
  ],
  Traders: [
    {
      label: "Trades",
      value: "trades",
    },
    {
      label: "Traders Change",
      value: "tradersChange",
    },
    {
      label: "Buyers",
      value: "buyers",
    },
    {
      label: "Buyers Change",
      value: "buyersChange",
    },
    {
      label: "Sellers",
      value: "sellers",
    },
    {
      label: "Sellers Change",
      value: "sellersChange",
    },
  ],
};
const CustomizedCollectionDialog = ({
  open,
  setOpen,
  list,
  setList,
}: Props) => {
  const { theme: appTheme = "" } = useTheme();
  const [selected, setSelected] = useState<string[]>(list);
  const [type, setType] = useState<SelectType>("CLASSIC");

  const handleClose = () => {
    setOpen(false);
  };

  const isResettable = useMemo(() => {
    if (selected.length !== list.length) return true;
    return !selected.every((element) => list.includes(element));
  }, [selected, list]);

  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
      maxWidth={"md"}
      appTheme={appTheme}
    >
      <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
        You can add, remove, and/or sort metrics below based on your needs.
      </BootstrapDialogTitle>
      <DialogContent dividers>
        <Box className="flex gap-2 mb-3">
          <AppDropDown
            value={type}
            setValue={(e) => {
              setSelected(SelectedTypeList[e as SelectType]);
              setType(e as SelectType);
            }}
            options={typeList}
          />
          <Box
            className={`${
              isResettable
                ? "bg-light-purple text-white "
                : "dark:bg-table-heading  bg-light-table-heading cursor-not-allowed dark:text-white  text-black"
            }   max-w-[100px] text-white  cursor-pointer flex-1 py-2 px-1 rounded flex gap-2 justify-center items-center`}
            onClick={() => isResettable && setSelected(list)}
          >
            <CachedIcon sx={{ fontSize: 18 }} />
            Reset
          </Box>
        </Box>

        {Object.entries(allTypes).map((item, index: number) => (
          <Box key={index} className="mb-3   text-white ">
            <Typography className="mb-0.5">{item[0]}</Typography>
            <Box className="flex flex-wrap gap-2">
              {item[1].map((subItem, subIndex) => (
                <Box
                  key={subIndex}
                  className={`flex items-center gap-2 font-serif rounded ${
                    selected.includes(subItem.value)
                      ? "bg-light-purple text-white "
                      : "dark:bg-table-heading bg-light-table-heading text-black dark:text-white "
                  }   cursor-pointer px-2 py-[5px]`}
                  onClick={() =>
                    !selected.includes(subItem.value)
                      ? setSelected([...selected, subItem.value])
                      : setSelected(selected.filter((i) => i !== subItem.value))
                  }
                >
                  <Typography className="min-w-max whitespace-nowrap dialog-chip ">
                    {subItem.label}
                  </Typography>
                  {selected.includes(subItem.value) ? (
                    <Close style={{ height: 14, width: 14 }} />
                  ) : (
                    <AddIcon style={{ height: 14, width: 14 }} />
                  )}
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleClose}
          className="text-black  dark:text-white  border dark:border-bright-grey border-pale-silver"
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          className={`${
            isResettable
              ? "bg-light-purple "
              : "dark:bg-table-heading  bg-light-table-heading cursor-not-allowed"
          } text-black dark:text-white `}
          sx={{
            "&:hover": {
              backgroundColor: isResettable ? "#7367f0" : "#283046",
            },
          }}
          onClick={() => {
            if (isResettable) {
              setList(selected);
              setOpen(false);
            }
          }}
        >
          Apply Changes
        </Button>
      </DialogActions>
    </BootstrapDialog>
  );
};
export default CustomizedCollectionDialog;
