import { useEffect, useState } from "react";
import axios from "axios";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import { useParams } from "next/navigation";
import Image from "next/image";
import SendIcon from "@mui/icons-material/Send";
import ToolTip from "components/ToolTip";
import { Card } from "@/components/ui/card";
import PercentView from "components/ui/PercentView";
import TrendingUpIcon from "assets/icons/others/TrendingUpIcon";
import { useBlockChain } from "context/BlockChainContext";
import FormatEth from "components/FormatEth";

const AIValuation: React.FC = () => {
  const { chainId } = useBlockChain();

  const [data, setData] = useState<any>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [tooltipVisible, setTooltipVisible] = useState(false);
  const [offset, setOffset] = useState(0);
  const [totalNFT, setTotalNFT] = useState<any>([]);
  const [alert, setAlert] = useState("");

  const { id: collectionId } = useParams<{ id: string }>();

  useEffect(() => {
    const fetchData = async () => {
      if (!chainId || !collectionId) {
        return;
      }
      try {
        const response = await axios.get(
          `/api/unleash/collection/${chainId}/${collectionId}`,
          { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
        );

        setTotalNFT({
          name: response?.data?.name,
          nft: response?.data?.nft_count,
        });
      } catch (error) {
        console.error("Error fetching data:", error);
      }

      if (search !== "") {
        setLoading(true);
        if (!chainId || !collectionId) {
          return;
        }
        try {
          const response = await axios.get(
            `/api/unleash/nft/${chainId}/${collectionId}/${search}/price-estimate`,
            { headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
          );

          setData(response?.data);
        } catch (error) {
          console.error("Error fetching data:", error);
        }
      }
    };

    fetchData();
  }, [collectionId, offset, search]);

  const handleSearch = () => {
    setLoading(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value > totalNFT.nft || e.target.value < "0") {
      setAlert("Your Token ID is Invalid");
    } else {
      setAlert("");
    }
    setSearch(e.target.value);
    setLoading(true);
    setData([]);
  };

  const handleCopyClick = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setTooltipVisible(true);
      setTimeout(() => setTooltipVisible(false), 1000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <div className="p-2 pt-2 sm:p-5">
      <div>
        <p className="text-2xl font-semibold">
          AI Powered Valuation By Token ID
        </p>
        <p className="text-[14px]  font-semibold">
          Total Supply:{totalNFT.nft}
        </p>

        <div className="mt-10 flex justify-center items-center">
          <div
            className="h-12 p-2 relative flex justify-between items-center rounded-lg border border-light-black-01 dark:border-dark-black-01 w-[25vw] dark:bg-dark-black-light bg-white-light mx-5 px-1"
            aria-expanded="false"
          >
            <input
              className="flex-1 bg-transparent focus:outline-none text-sm text-grey border-0 focus:border-0 focus:bg-transparent focus:ring-0"
              type="search"
              placeholder="Enter Token ID"
              value={search}
              onChange={handleInputChange}
            />
            <div
              className="hidden md:flex items-center justify-center w-[30px] h-[30px] text-xs absolute right-0 mr-2 rounded-lg bg-light-black-light dark:bg-dark-black-light text-grey"
              onClick={handleSearch}
            >
              <SendIcon />
            </div>
          </div>
        </div>
      </div>
      {loading ? (
        <div className="flex items-center justify-center">
          {" "}
          {alert ? alert : "loading..."}
        </div>
      ) : (
        <div className="p-3 sm:p-5">
          <div className="flex items-center justify-center">
            <div className="flex dark:bg-secondary-dark w-[50vw] bg-white rounded-xl p-4">
              <div className="md:flex">
                <div className="md:shrink-0">
                  <Image
                    src={data?.metadata?.token_image_url}
                    width={212}
                    height={225}
                    alt="NFT Image"
                    className="rounded-xl"
                  />
                </div>
                <div className="flex justify-between w-full">
                  <div className="px-2 md:pl-8 flex flex-col justify-center text-black dark:text-white w-full">
                    <div className="flex justify-between items-center">
                      <div className="text-2xl md:text-4xl font-semibold truncate max-w-[46rem]">
                        {data?.metadata?.collection_name}
                      </div>
                    </div>
                    <div className="max-w-[46rem] flex-col justify-start">
                      <p className="text-md">
                        <span className="text-grey">Token ID:</span>{" "}
                        {data?.metadata?.token_id}
                      </p>
                      <p className="text-md flex">
                        <span className="text-grey">
                          Contract Address:&nbsp;
                        </span>
                        <ToolTip
                          showText={
                            tooltipVisible
                              ? "Address Copied"
                              : "Click to Copy Address"
                          }
                          onClick={() =>
                            handleCopyClick(data?.metadata?.address)
                          }
                        >
                          <p>
                            {data?.metadata?.address.slice(0, 4)}...
                            {data?.metadata?.address.slice(-4)}
                          </p>
                        </ToolTip>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex grid grid-cols-4 gap-4 mt-10">
            <MetricCard
              title="Price Estimate"
              value={data?.metric_values?.price_estimate?.value}
            />
            <MetricCard
              title="Price Estimate Upper Bound"
              value={data?.metric_values?.price_estimate_upper_bound?.value}
            />
            <MetricCard
              title="Price Estimate Lower Bound"
              value={data?.metric_values?.price_estimate_lower_bound?.value}
            />
            <MetricCard
              title="Prediction Percentile"
              value={data?.metric_values?.prediction_percentile?.value}
            />
          </div>
          <div className="flex gap-4 mt-4 items-center justify-center mx-24">
            <MetricCard
              title="Collection Drivers"
              value={data?.metric_values?.collection_drivers?.value}
            />
            <MetricCard
              title="NFT Sales Drivers"
              value={data?.metric_values?.nft_sales_drivers?.value}
            />
            <MetricCard
              title="NFT Rarity Drivers"
              value={data?.metric_values?.nft_rarity_drivers?.value}
            />
          </div>
        </div>
      )}
    </div>
  );
};

interface MetricCardProps {
  title: string;
  value: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value }) => (
  <Card className="w-full grow shrink basis-0 p-5 gap-2.5 dark:bg-dark-secondary-dark dark:border-dark-black-01 bg-white-light rounded-xl border border-light-black-01 flex-col justify-start items-start inline-flex">
    <div className="w-full justify-between items-center gap-1.5 inline-flex">
      <div className="text-light-white-light dark:text-white-light text-base font-semibold">
        {title}
      </div>
    </div>
    <div className="self-stretch flex-col justify-start items-start gap-2.5 flex">
      <div className="text-black dark:text-white text-xl md:text-[1.1rem] font-semibold">
        <FormatEth amount={+value} maximumFractionDigits={2} />
      </div>
    </div>
  </Card>
);

export default AIValuation;
