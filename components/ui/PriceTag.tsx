import InfoToolTip from "components/InfoToolTip";
import { FC } from "react";
import PriceDot from "./PriceDot";

type Props = {
  price: any;
  title: string;
  color?: string;
  description?: string;
  delta: any;
  direction?: string;
  deltaEnd?: string;
  hideIfEmpty?: boolean;
};

// 

const PriceTag: FC<Props> = ({
  price,
  delta,
  title,
  description,
  color = "#fff",
  deltaEnd = "",
  direction = "flex-row",
  hideIfEmpty = false,
}) => {
  return (
    <div>
      <div className="flex items-center gap-1">
        {hideIfEmpty && <PriceDot color={color} />} <p>{title}</p>
        {description && <InfoToolTip title={description} />}
      </div>
      <div className={`flex gap-1 ${direction} ${hideIfEmpty ? "ml-5" : ""}`}>
        {price}
        <p
          style={{
            color: +delta < 0 ? "#F37272" : +delta === 0 ? "#fff" : "#5CC488",
            marginLeft: 2,
          }}
        >
          {delta && !isNaN(+delta) && +delta !== 0
            ? `${+delta > 0 ? "+" : ""}${Number(delta).toFixed(2)}${deltaEnd}`
            : hideIfEmpty
            ? ""
            : ""}
        </p>
      </div>
    </div>
  );
};

export default PriceTag;