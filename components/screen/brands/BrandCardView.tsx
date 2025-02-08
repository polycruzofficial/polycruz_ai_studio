import { Box, Typography } from "@mui/material";
import AppButton from "components/AppButton";
import Image from "next/image";

const BrandCardView = ({ item }: any) => {
  const description = item.description;
  return (
    <Box className="mt-1 dark:bg-light-blue bg-white rounded flex-1  p-3">
      <Typography
        variant="h5"
        className=" border-b-[1px] dark:border-bright-grey border-pale-silver mb-2 pb-1 px-2"
      >
        {item.name}
      </Typography>
      <Box className="flex gap-2 px-2 max-md:flex-col items-center">
        <Image
          src={item.logo}
          alt="image"
          width={150}
          height={150}
          className="h-[150px] w-[150px] rounded-full object-cover"
        />
        <Box>
          <Typography className="text-sm	mt-3">
            {description.substring(0, 400)}
            {description.length > 400 && <>...</>}
          </Typography>
          <Box className="flex gap-2 pt-2 max-md:justify-center w-full">
            <AppButton onPress={() => {}}>Collection</AppButton>
            <AppButton
              variant="outlined"
              onPress={() => window.open(item.link, "_blank")}
            >
              Wesite
            </AppButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default BrandCardView;
