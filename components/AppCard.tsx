import { Box } from "@mui/material";
import React, { PropsWithChildren } from "react";

type Props = PropsWithChildren & {
  header?: React.ReactNode;
  borderHide?: boolean;
};

const AppCard = ({ header, children, borderHide }: Props) => {
  return (
    <Box className=" p-3 dark:bg-light-blue bg-white rounded flex-1 mt-2">
      {header && (
        <Box
          className={`${
            !borderHide && "border-b dark:border-bright-grey"
          } border-pale-silver pb-2 flex justify-between  max-lg:gap-1 flex-wrap`}
        >
          {header}
        </Box>
      )}
      {children}
    </Box>
  );
};
export default AppCard;
