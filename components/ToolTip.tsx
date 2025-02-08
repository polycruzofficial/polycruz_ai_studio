import React, { PropsWithChildren, ReactNode } from "react";
import { styled } from "@mui/material/styles";
import Tooltip, { TooltipProps, tooltipClasses } from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { Box, BoxProps } from "@mui/material";

type Props = PropsWithChildren &
  BoxProps & {
    showText: any;
    list?: boolean;
  };

const AppTooltip = styled(({ className, ...props }: TooltipProps) => (
  <Tooltip {...props} arrow classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.arrow}`]: {
    color: "#353945",
    stroke: "white",
  },
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#353945",
  },
}));

const ToolTip = ({
  children,
  showText,
  list = false,
  className,
  ...other
}: Props) => {
  const ViewTitle = () => {
    if (list) {
      return (
        <Box>
          {showText.map((item: string, index: number) => (
            <Typography key={index} sx={{ fontSize: 12 }}>
              {item}
            </Typography>
          ))}
        </Box>
      );
    } else {
      return showText;
    }
  };
  return (
    <AppTooltip placement="top" title={<ViewTitle />}>
      <Box
        {...other}
        className={`cursor-pointer ${className}`}
      >
        {children}
      </Box>
    </AppTooltip>
  );
};

export default ToolTip;
