import { FC } from "react";

type Props = {
  color: string;
};
const PriceDot: FC<Props> = ({ color }) => {
  return (
    <div
      style={{ backgroundColor: color, height: 8, width: 8, borderRadius: 5 }}
    />
  );
};

export default PriceDot;
//
