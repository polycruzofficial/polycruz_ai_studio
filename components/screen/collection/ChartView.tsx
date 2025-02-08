import { Box } from "@mui/material";
import React, { useMemo } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import { styled } from "@mui/material/styles";
import AnalyticsChart from "./AnalyticsChart";
import DepthChat from "./DepthChat";
import HolderChart from "./HolderChart";
import { useTheme } from "next-themes";
type Props = {
  id?: string;
};

interface StyledTabProps {
  label: string;
  value: number;
}

const AntTabs = styled(Tabs)({
  minHeight: 10,
  "& .MuiTabs-indicator": {
    backgroundColor: "#7367f0",
  },
});

const ChartView = ({ id }: Props) => {
  const [value, setValue] = React.useState(1);
  const { theme } = useTheme();
  const AntTab = styled((props: StyledTabProps) => (
    <Tab disableRipple {...props} />
  ))(() => ({
    color: theme == "dark" ? "white" : "black",
    padding: 0,
    fontSize: 11,
    minHeight: 10,
    minWidth: 30,
    flex: 1,
    lineHeight: 3,
    "&.Mui-selected": {
      color: "#7367f0",
    },
    "&.Mui-focusVisible": {
      backgroundColor: "#d1eaff",
    },
  }));
  const getView = useMemo(() => {
    if (value === 1) {
      return <AnalyticsChart id={id} />;
    }
    if (value === 2) {
      return <DepthChat id={id} />;
    }
    if (value === 3) {
      return <HolderChart id={id} />;
    }

    return <Box></Box>;
  }, [id, value]);

  return (
    <Box className="border-t mt-4 dark:border-bright-grey border-pale-silver flex-1 flex flex-col ">
      <AntTabs value={value} onChange={(_, e) => setValue(e)}>
        <AntTab value={1} label="Analytics" />
        <AntTab value={2} label="Depth" />
        <AntTab value={3} label="Holder" />
      </AntTabs>
      {getView}
    </Box>
  );
};

export default ChartView;
