import { MenuItem, Select } from "@mui/material";
import InputBase from "@mui/material/InputBase";
import { styled } from "@mui/material/styles";
import { OptionArray } from "lib/types";
import { useTheme } from "next-themes";

type Props = {
  classN?: string;
  value: string | number;
  setValue: (v: string | number) => void;
  options: OptionArray;
};

const AppDropDown = ({ value, setValue, options, classN = "" }: Props) => {
  const { theme: appTheme = "" } = useTheme();

  const BootstrapInput = styled(InputBase)(({ theme }) => ({
    "label + &": {
      marginTop: theme.spacing(3),
    },
    "& .MuiInputBase-input": {
      borderRadius: 4,
      position: "relative",
      backgroundColor: "transparent",
      border: "1px solid",
      borderColor: appTheme === "dark" ? "#404656" : "#c0c0c0",
      fontSize: 16,
      color: appTheme === "dark" ? "white" : "black",
      padding: "7px 10px",
      transition: theme.transitions.create(["border-color", "box-shadow"]),
      fontFamaly: "Montserrat",

      "&:focus": {
        borderRadius: 4,
        boxShadow: "none",
      },
    },
    "& .MuiSelect-icon": {
      color: appTheme === "dark" ? "white" : "black",
    },
  }));
  return (
    <Select
      value={value as string}
      className={`app-dropdown ${classN}`}
      onChange={(e) => setValue(e.target.value)}
      input={<BootstrapInput />}
    >
      {options.map((item, index) => (
        <MenuItem key={index} value={item.value}>
          {item.label}
        </MenuItem>
      ))}
    </Select>
  );
};

export default AppDropDown;
