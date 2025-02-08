import { BigNumberish } from "ethers";
import { formatBN, negativeViewNumber } from "lib/numbers";
import { FC } from "react";

type Props = {
  amount: BigNumberish | null | undefined;
  maximumFractionDigits?: number;
  children?: React.ReactNode;
};

const FormatCurrency: FC<Props> = ({
  amount,
  maximumFractionDigits = 4,
  children,
}) => {
  // const value: any = formatBN(amount, maximumFractionDigits);
  const value: any = Number(amount).toFixed(maximumFractionDigits);
  return (
    <div className="inline-flex flex-none items-center gap-1">
      {value !== "-" ? children : null}
      <span className="flex-grow">{negativeViewNumber(value, false)}</span>
    </div>
  );
};

export default FormatCurrency;
