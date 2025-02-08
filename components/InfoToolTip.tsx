import InfoIcon from "@mui/icons-material/Info";
import { styled } from "@mui/material/styles";
import Tooltip, { tooltipClasses, TooltipProps } from "@mui/material/Tooltip";
type Props = {
  title: any;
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

const InfoToolTip = ({ title }: Props) => {
  return (
    <AppTooltip placement="top" title={title}>
      <InfoIcon sx={{ fontSize: 15, marginLeft: 0.5 }} />
    </AppTooltip>
  );
};

export default InfoToolTip;
