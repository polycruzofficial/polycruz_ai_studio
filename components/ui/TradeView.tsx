import { Typography, TypographyProps } from "@mui/material";
import { useTheme } from "next-themes";
import { useMemo } from "react";
import upArrow from "assets/icons/upArrow.svg";
import downArrow from "assets/icons/downArrow.svg";
import Image from "next/image";

type Props = TypographyProps & {
  value: any;
  mView?: boolean;
};

const TradeView = ({ value = 0, mView = false, ...other }: Props) => {
  const text = mView ? value * 100 : value;
  const { theme } = useTheme();

  const color = useMemo(
    () =>
      value > 0
        ? "#5CC488"
        : value < 0
        ? "#F37272"
        : theme === "dark"
        ? "#fff"
        : "#000",
    [value, theme]
  );
  return (
    <Typography
      sx={{
        color,
      }}
      {...other}
      className="flex flex-1 gap-1"
    >
      {value > 0 ? (
        <Image height={14} width={14} src={upArrow} alt="img" />
      ) : value < 0 ? (
        <Image height={14} width={14} src={downArrow} alt="img" />
      ) : (
        <></>
      )}
      {text ? `${text?.toFixed(2)}` : "--"}
    </Typography>
  );
};

export default TradeView;
