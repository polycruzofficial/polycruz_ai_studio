import { Typography, TypographyProps } from "@mui/material";
import { useTheme } from "next-themes";
import { useMemo } from "react";

type Props = TypographyProps & {
  value: number;
  mView?: boolean;
};

const PercentView = ({ value = 0, mView = false, ...other }: Props) => {
  const text = mView ? value * 100 : value;
  const { theme } = useTheme();

  const color = useMemo(
    () =>
      value >= 0
        ? "#10DAB6"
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
    >
      {text ? `${text?.toFixed(2)}%` : `${text?.toFixed(2)}%`}
      {/* {text?.toFixed(2)}% */}
    </Typography>
  );
};

export default PercentView;
