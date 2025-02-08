import React, { PropsWithChildren, useEffect, useState } from "react";
import { Box, Divider, Typography } from "@mui/material";
import TwitterIcon from "@mui/icons-material/Twitter";
import PublicIcon from "@mui/icons-material/Public";
import ShareIcon from "@mui/icons-material/Share";
import FlagIcon from "@mui/icons-material/Flag";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import api from "pages/api/api";
type Props = {
  collectionId: string;
};

const CircleItem = ({ children }: PropsWithChildren) => (
  <Box className="flex gap-1 items-center min-w-[35px] justify-center bg-dark-mode-item border-[1px] p-2.5 rounded-full">
    {children}
  </Box>
);

const HeaderShare = ({ collectionId }: Props) => {
  const [watchCount, setWatchCount] = useState<number>(0);

  useEffect(() => {
    api
      .get(
        `/watch-list/get-watch-status?watchType=collection&id=${collectionId}`
      )
      .then((response) => {
        setWatchCount(response.data.watchCount);
      });
  }, [collectionId]);

  return (
    <Box className="flex justify-self-end self-end gap-2 mt-4 ">
      <CircleItem>
        <TwitterIcon className="text-[18px]" />
      </CircleItem>
      <CircleItem>
        <PublicIcon className="text-[18px]" />
      </CircleItem>
      <CircleItem>
        <ShareIcon className="text-[18px]" />
      </CircleItem>
      <CircleItem>
        <FlagIcon className="text-[18px]" />
      </CircleItem>
      <CircleItem>
        <StarBorderIcon className="text-sm" />
        <Typography className="text-xs">{watchCount}</Typography>
      </CircleItem>
    </Box>
  );
};

export default HeaderShare;
