import EastIcon from "@mui/icons-material/East";
import WestIcon from "@mui/icons-material/West";
import { Box, Typography } from "@mui/material";
import FormatEth from "components/FormatEth";
import InfoToolTip from "components/InfoToolTip";
import ToolTip from "components/ToolTip";
import CustomTables from "components/ui/tables/CustomTables";
import { useEffect, useState } from "react";

import axios from "axios";
import AppDropDown from "components/ui/AppDropDown";
import CustomRow from "components/ui/tables/CustomRow";
import { optimizeImage } from "hooks/optmizeImage";
import { truncateAddress } from "lib/truncateText";
import Link from "next/link";
type Props = {};

const drpOptions = [{ label: "10" }, { label: "20" }, { label: "40" }];

const tableHeader = [
  {
    label: "#",
  },
  {
    label: "NFT",
    css: "min-w-[280px]",
  },
  {
    label: "Owner",
  },
  {
    label: "All Time Volume",
  },
  {
    label: "Floor Ask Price",
  },
  {
    label: "Opensea Status",
  },
];

const SearchCollection = (props: Props) => {
  const [data, setData] = useState<any>([]);
  const [offset, setOffset] = useState(0);
  const [isContract, setContract] = useState(false);
  const [isSame, setSame] = useState(false);
  const [sortBy, setSortBy] = useState("pnlEth");
  const [pageLength, setPageLength] = useState(Number(drpOptions[0]?.label));

  useEffect(() => {
    axios
      .get("https://api.reservoir.tools/search/collections/v1")
      .then((response: any) => {
        setData(response?.data.collections);
      });
  }, []);

  const totalPage = Math.ceil(data.length / pageLength);

  // Build error so code is commented and created columns[]

  const columns = [
    {
      value: "latest_deal",
      label: "Latest Deal",
      title:
        "The real-time lowest listing price of NFTs in the collection in the market.",
      render: (row: any) => (
        <div className="min-w-[120px] flex-1 flex flex-col items-end justify-center">
          <Typography>Search Collection table</Typography>
        </div>
      ),
    },
  ];

  return (
    <CustomTables
      columns={columns}
      // TableItem={RowItem}
      // titles={tableHeader}
      list={data.slice(offset * pageLength, offset * pageLength + pageLength)}
      sortBy={sortBy}
      isAsc={false}
      setSortBy={() => {}}
      header={
        <Box className="flex pb-1.5 justify-between items-center   max-2md:gap-1 flex-wrap">
          <Typography variant="h5">
            Search collections
            <InfoToolTip title="Top 100 Addresses Ranking By Profit And Loss. We Only Rank Addresses Who Generated At Least 1 Activity Over The Past 6 Months And Hold At Least 2 Collections Currently." />
          </Typography>
        </Box>
      }
      // footer={
      //   <Box className="flex item-center justify-between mt-2 pt-5 px-3 ">
      //     <Box />
      //     <Box className="flex gap-3">
      //       <WestIcon
      //         className={`h-[35px] rounded-full w-[35px] bg-light-purple p-2 text-white  ${offset === 0 ? "cursor-not-allowed" : "cursor-pointer"
      //           }`}
      //         onClick={() => offset !== 0 && setOffset(offset - 1)}
      //       />
      //       <Typography className="flex items-center">
      //         Page {offset + 1} of {totalPage}
      //       </Typography>
      //       <EastIcon
      //         className={`h-[35px] rounded-full w-[35px] bg-light-purple p-2 text-white  ${offset + 1 === totalPage
      //           ? "cursor-not-allowed"
      //           : "cursor-pointer"
      //           }`}
      //         onClick={() => offset + 1 !== totalPage && setOffset(offset + 1)}
      //       />
      //     </Box>
      //     <AppDropDown
      //       options={drpOptions}
      //       setValue={(e) => {
      //         setPageLength(+e);
      //         setOffset(0);
      //       }}
      //       value={pageLength}
      //     />
      //   </Box>
      // }
    />
  );
};

export default SearchCollection;
