import { Box, Typography } from "@mui/material";
import AppButton from "components/AppButton";
import React, { useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
type Props = {
  defaultUrl: string;
  open: boolean;
  setOpen: (v: boolean) => void;
  onChange: (v: string) => void;
};
type ListItemProps = {
  item: { label: string; value: string };
  onClick: (v: string) => void;
};

const addressLabel = [
  { value: "tagWhale", label: "Whale" },
  { value: "tagBlueChip", label: "Blue Chip Holder" },
  { value: "tagTwitterInfluencer", label: "Twitter Influencer" },
];

const actions = [
  { value: "sale", label: "Sale" },
  { value: "transfer", label: "Transfer" },
  { value: "mint", label: "Mint" },
  { value: "burn", label: "Burn" },
  { value: "list", label: "List" },
];
const ActivityFilterBox = ({ defaultUrl, open, setOpen, onChange }: Props) => {
  const [url, setUrl] = useState(defaultUrl);

  const updateUrl = (type: string, value: number) => {
    setUrl((e) => {
      if (!url?.includes(type)) {
        return (e += `&${type}=${value}`);
      } else {
        return e?.replaceAll(`&${type}=${value}`, "");
      }
    });
  };
  const ListItem = ({ item, onClick }: ListItemProps) => {
    return (
      <Box
        className={`text-[10px] cursor-pointer  ${!url?.includes(item.value)
          ? "dark:bg-table-heading  bg-light-table-heading"
          : "bg-light-purple"
          } py-1 px-2 rounded`}
        onClick={() => onClick(item.value)}
      >
        <Typography> {item.label}</Typography>
      </Box>
    );
  };
  return (
    <Box
      className={`dark:bg-light-blue bg-white p-2  shadow-tab absolute z-[999] top-12 min-w-[250px] right-2  left-2 rounded ${open ? "block" : "hidden"
        }`}
      sx={{
        "& p": {
          fontSize: "13px !important",
        },
      }}
    >
      <Box className="flex justify-between items-end">
        <Typography>Address Label</Typography>
        <Box onClick={() => setOpen(false)}>
          <CloseIcon className="cursor-pointer" />
        </Box>
      </Box>
      <Box className="flex gap-2 mt-1 flex-wrap">
        {addressLabel.map((item, index) => (
          <ListItem key={index} item={item} onClick={(e) => updateUrl(e, 1)} />
        ))}
      </Box>
      <Typography className="mt-2 border-t dark:border-bright-grey border-pale-silver pt-1">
        Action
      </Typography>
      <Box className="flex gap-2 mt-1">
        {actions.map((item, index) => (
          <ListItem
            key={index}
            item={item}
            onClick={(e) => {
              setUrl((v) => {
                if (!url?.includes(e)) {
                  return (v += `&type=${e}`);
                } else {
                  return v?.replaceAll(`&type=${e}`, "");
                }
              });
            }}
          />
        ))}
      </Box>
      <Box className="mt-2 border-t dark:border-bright-grey border-pale-silver py-2 flex items-center justify-between">
        <Typography>Filter Wash Trades</Typography>
      </Box>
      <Box className="border-t dark:border-bright-grey border-pale-silver py-2 flex items-center justify-between">
        <Typography>Only Mints by Owners</Typography>
      </Box>
      <Box className="flex gap-2">
        <AppButton
          classN="flex-1"
          onPress={() => {
            onChange(url);
            setOpen(false);
          }}
        >
          Apply
        </AppButton>
        <AppButton
          classN="flex-1"
          variant="outlined"
          onPress={() => {
            setUrl("");
          }}
        >
          Reset
        </AppButton>
      </Box>
    </Box>
  );
};

export default ActivityFilterBox;
