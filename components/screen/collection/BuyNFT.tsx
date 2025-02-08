import FilterAltIcon from "@mui/icons-material/FilterAlt";
import GridViewIcon from "@mui/icons-material/GridView";
import ListIcon from "@mui/icons-material/List";
import LoopIcon from "@mui/icons-material/Loop";
import {
  Box,
  BoxProps,
  LinearProgress,
  Slider,
  Typography,
  useMediaQuery,
} from "@mui/material";
import AppDropDown from "components/ui/AppDropDown";
import NFTItemCard from "components/ui/NFTItemCard";
import NFTItemRow from "components/ui/NFTItemRow";
import SearchInput from "components/ui/SearchInput";
import api from "pages/api/api";
import { useContext, useEffect, useMemo, useState } from "react";
import FilterNFTSaleBox from "./BuyNFTFilterBox";
import CleaningServicesIcon from "@mui/icons-material/CleaningServices";
import AppButton from "components/AppButton";
import FormatEth from "components/FormatEth";
import { useWalletClient } from "wagmi";
import { GlobalContext } from "context/GlobalState";
import ReadMoreIcon from "@mui/icons-material/ReadMore";

type Props = {
  id?: string;
  data?: any;
  priceData?: any;
};

const drpOptions = [
  { value: "listing_price_low_to_high", label: "Price: Low to high" },
  { value: "listing_price_high_to_low", label: "Price: High to low" },
  { value: "last_price_high_to_low", label: "Last Price: High to Low" },
  {
    value: "last_price_low_to_high",
    label: "Last Price: Low to High",
  },
  { value: "rarity_low_to_high", label: "Rarity: Low to high" },
  { value: "rarity_high_to_low", label: "Rarity: High to Low" },
  { value: "sales_time", label: "Sales Time" },
];

const NFTButton = ({
  children,
  classN = "",
  onClick,
}: BoxProps & { classN?: string }) => (
  <Box
    className={`border-2 border-light-purple rounded flex items-center cursor-pointer p-1 min-w-[38px] justify-center ${classN}`}
    onClick={onClick}
  >
    {children}
  </Box>
);

const BuyNFT = ({ id, data, priceData }: Props) => {
  const { data: walletClient } = useWalletClient();
  const { dispatch } = useContext(GlobalContext);
  const [NFTList, setNFTList] = useState<any>({ nfts: [], total: 0 });
  const [sortBy, setSortBy] = useState("last_price_high_to_low");
  const [searchUrl, setSearchUrl] = useState("");
  const [search, setSearch] = useState("");
  const [itemType, setItemType] = useState<"ROW" | "CARD">("ROW");
  const isTablet = useMediaQuery("(min-width:1024px)");
  const [showMore, setShowMore] = useState<boolean>(isTablet || true);
  const [loading, setLoading] = useState(true);
  const [offset, setOffset] = useState(0);
  const [sweepCount, setSweepCount] = useState(0);
  const [selectedSweeps, setSelectedSweeps] = useState<number[]>([]);

  const fetchData = (url?: string, offset: number = 0) =>
    new Promise((res) => {
      if (
        id &&
        (NFTList?.list ? NFTList?.nfts.length <= NFTList?.total : true)
      ) {
        api
          .get(
            `/collection/${id}/filtered_nfts?sort_by=${sortBy}&limit=40&offset=${
              offset * 40
            }`
          )
          .then((response) => {
            res(response);
            setOffset((e) => e + 1);
            setLoading(false);
          });
      }
    });

  useEffect(() => {
    fetchData(searchUrl).then((res: any) => {
      document
        .getElementById("list-box-main")
        ?.scrollTo({ top: 0, behavior: "smooth" });
      setNFTList(res);
    });
  }, [id, sortBy, search, searchUrl]);

  const selectedNFTS = useMemo(
    () =>
      NFTList.nfts.filter((_: any, i: number) => selectedSweeps.includes(i)),
    [selectedSweeps]
  );

  const totalPrice = useMemo(
    () =>
      selectedNFTS.reduce(
        (t: number, i: any) => (t += i?.last_sale?.price.value),
        0
      ),
    [selectedNFTS]
  );

  const loadNewData = () => {
    setLoading(true);
    fetchData(searchUrl, offset).then((res: any) => {
      setNFTList((e: any) => ({
        ...e,
        nfts: [...e.nfts, ...res.nfts],
      }));
    });
  };

  const setSelected = (pos: number) => {
    if (!selectedSweeps.includes(pos)) {
      if (selectedSweeps.length < 30) {
        setSelectedSweeps([...selectedSweeps, pos]);
        setSweepCount(selectedSweeps.length + 1);
      }
    } else {
      setSelectedSweeps(selectedSweeps.filter((v) => v !== pos));
      setSweepCount(selectedSweeps.length - 1);
    }
  };

  return (
    <Box className="w-[72%] dark:bg-light-blue bg-white pt-2 rounded-[5px] max-2xl:w-[100%]">
      <Box className="flex justify-between pb-2 px-3 items-center gap-2 flex-row flex-wrap">
        <Box className="flex gap-2 items-center flex-row flex-wrap">
          <Box className="flex gap-2">
            <NFTButton
              classN="bg-light-purple text-white "
              onClick={() => setShowMore((e) => !e)}
            >
              <ReadMoreIcon
                className={`text-[20px] ${showMore ? "rotate-180" : ""}`}
              />
            </NFTButton>
            {/* <SearchInput
              value={search}
              onValueChange={setSearch}
              classN="max-w-lg"
              isDark
            /> */}
          </Box>
          <Box className="flex gap-2 items-center">
            <NFTButton
              classN="bg-light-purple text-white "
              onClick={() => {
                fetchData(searchUrl).then((res) => {
                  const listBoxMain = document.getElementById("list-box-main");
                  if (listBoxMain) {
                    listBoxMain.scrollTo({ top: 0, behavior: "smooth" });
                    listBoxMain.style.opacity = "0";
                    setTimeout(() => {
                      setNFTList(res);
                      listBoxMain.style.opacity = "1";
                    }, 1000);
                  }
                  setSearch("");
                });
              }}
            >
              <LoopIcon className="text-[20px] cursor-pointer" />
            </NFTButton>

            <Typography className="min-w-[100px]">
              {NFTList?.total} Results
            </Typography>
          </Box>
        </Box>
        <Box className="flex gap-2">
          <AppDropDown
            options={drpOptions}
            setValue={(e) => setSortBy(e.toString())}
            value={sortBy}
          />
          <NFTButton
            classN={`cursor-pointer ${
              itemType === "ROW" ? "bg-light-purple text-white " : ""
            }`}
            onClick={() => setItemType("ROW")}
          >
            <ListIcon className="text-[25px]" />
          </NFTButton>
          <NFTButton
            classN={`cursor-pointer ${
              itemType === "CARD" ? "bg-light-purple text-white " : ""
            }`}
            onClick={() => setItemType("CARD")}
          >
            <GridViewIcon className="text-[25px]" />
          </NFTButton>
        </Box>
      </Box>
      <Box className="flex relative">
        {showMore && (
          <FilterNFTSaleBox
            setOpen={setShowMore}
            priceData={priceData}
            id={id}
          />
        )}
        <Box className="flex-1">
          {itemType === "ROW" ? (
            <NFTItemRow
              list={NFTList.nfts}
              loading={loading}
              selectedItems={selectedSweeps}
              setSelected={setSelected}
              onScrollEnd={loadNewData}
            />
          ) : (
            <NFTItemCard
              list={NFTList.nfts}
              filterVisible={showMore}
              collectionImage={data?.logo}
              selectedItems={selectedSweeps}
              setSelected={setSelected}
              loading={loading}
              onScrollEnd={loadNewData}
            />
          )}
          <Box className="flex justify-between items-center my-2 mr-2">
            {sweepCount > 0 ? (
              <AppButton
                classN="ml-4 flex gap-2 items-center"
                onPress={() => {}}
              >
                BUY {sweepCount} Item
                <Box className="opacity-50">
                  <FormatEth amount={totalPrice} maximumFractionDigits={2} />
                </Box>
              </AppButton>
            ) : (
              <Box></Box>
            )}
            <Box className="flex bg-light-mode dark:bg-dark-mode gap-3 py-2 pl-5 pr-6 items-center rounded-xl">
              <CleaningServicesIcon />
              <Typography className="mr-3"> {sweepCount}</Typography>
              <Slider
                defaultValue={0}
                max={29}
                value={sweepCount}
                sx={{ minWidth: 150 }}
                onChange={(_, e) => {
                  setSweepCount(e as number);
                  setSelectedSweeps(
                    Array.from(
                      Array(
                        e > NFTList.nfts.length ? NFTList.nfts.length : e
                      ).keys()
                    )
                  );
                }}
              />
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default BuyNFT;

