import { Close } from "@mui/icons-material";
import CachedIcon from "@mui/icons-material/Cached";
import CloseIcon from "@mui/icons-material/Close";
import { Box } from "@mui/material";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import AppDropDown from "components/ui/AppDropDown";
import { useTheme } from "next-themes";
import { useMemo, useState } from "react";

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
type SelectType = "CUSTOM" | "CLASSIC";

const typeList: { label: string; value: SelectType }[] = [
  { label: "Custom", value: "CUSTOM" },
  { label: "Classic", value: "CLASSIC" },
];

export const SelectedTypeList = {
  CLASSIC: [
    "mints",
    "totalMints",
    "mintTrend",
    "FOMO",
    "latestMintPriceInETH",
    "uniqueMinterNum",
    "notableMinterNum",
    "sales",
  ],
  CUSTOM: [
    "mints",
    "totalMints",
    "mintVolumeInETH",
    "totalMintVolumeInETH",
    "mintTrend",
    "FOMO",
    "latestMintPriceInETH",
    "averageMintPriceInETH",
    "uniqueMinterNum",
    "notableMinterNum",
    "gasInETH",
    "totalGasInETH",
    "sales",
    "totalSales",
    "volumeInETH",
    "totalVolumeInETH",
    "mintDuration",
    "firstMint",
    "lastMint",
  ],
};
const allTypes = {
  Mint: [
    { value: "mints", label: "Mints" },
    { value: "totalMints", label: "Total Mints" },
    { value: "mintVolumeInETH", label: "Mint Volume" },
    { value: "totalMintVolumeInETH", label: "Total Mint Volumne" },
    { value: "mintTrend", label: "Mint Trend" },
    { value: "FOMO", label: "FOMO" },
  ],
  Price: [
    { value: "latestMintPriceInETH", label: "Mint Price" },
    { value: "averageMintPriceInETH", label: "Avg Mint Price" },
  ],
  Minter: [
    { value: "uniqueMinterNum", label: "Unique Minters" },
    { value: "notableMinterNum", label: "Notable Minter" },
  ],
  "Gas Fee": [
    { value: "gasInETH", label: "Gas" },
    { value: "totalGasInETH", label: "Total Gas" },
  ],
  Secondary: [
    { value: "sales", label: "Sales" },
    { value: "totalSales", label: "Total Sales" },
    { value: "volumeInETH", label: "Volume" },
    { value: "totalVolumeInETH", label: "Total Volume" },
  ],
  "Mint Time": [
    { value: "mintDuration", label: "Mint Duration" },
    { value: "firstMint", label: "First Mint" },
    { value: "lastMint", label: "Last Mint" },
  ],
};
const CustomizedMintDialog = ({ open, setOpen, list, setList }: Props) => {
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
        <Box className="flex gap-2 mb-2">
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
          <Box
            key={index}
            className="mb-2 font-sans dark:text-white  text-black"
          >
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
                  <Close style={{ height: 12, width: 12 }} />
                </Box>
              ))}
            </Box>
          </Box>
        ))}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={handleClose}
          className="text-black dark:text-white  border dark:border-bright-grey border-pale-silver"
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
export default CustomizedMintDialog;
