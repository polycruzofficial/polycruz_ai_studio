import { formatEther, BigNumberish } from "ethers";

const { format: formatUsdCurrency } = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function formatDollar(price?: number | null) {
  return price !== undefined && price !== null ? formatUsdCurrency(price) : "-";
}

export const toFixedValue = (value: any) => Number(value?.toFixed(2));

const trauncateFractionAndFormat = (
  parts: Intl.NumberFormatPart[],
  digits: number
) => {
  return parts
    .map(({ type, value }) => {
      if (type !== "fraction" || !value || value.length < digits) {
        return value;
      }

      let formattedValue = "";
      for (
        let idx = 0, counter = 0;
        idx < value.length && counter < digits;
        idx++
      ) {
        if (value[idx] !== "0") {
          counter++;
        }
        formattedValue += value[idx];
      }
      return formattedValue;
    })
    .reduce((string, part) => string + part);
};

function formatNumber(
  amount: number | null | undefined,
  maximumFractionDigits: number = 2
) {
  if (!amount) {
    return "-";
  }

  const { format } = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: maximumFractionDigits,
  });

  return format(amount);
}

/**
 *  Convert ETH values to human readable formats
 * @param amount An ETH amount
 * @param maximumFractionDigits Number of decimal digits
 * @returns returns the ETH value as a `string` or `-` if the amount is `null` or `undefined`
 */
function formatBN(
  amount: BigNumberish | null | undefined,
  maximumFractionDigits: number
): string {
  if (typeof amount === "undefined" || amount === null) return "-";

  const amountToFormat =
    typeof amount === "number" ? amount : Number(formatEther(amount));

  const parts = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 20,
    notation: "compact",
    compactDisplay: "short",
  }).formatToParts(amountToFormat);

  if (parts && parts.length > 0) {
    return trauncateFractionAndFormat(parts, maximumFractionDigits);
  } else {
    return amount.toString();
  }
}

const negativeViewNumber = (value: any, hasDollarSign: boolean) => {
  // Handle the sign of the number
  const isNegative = value < 0;
  const absValue = Math.abs(value);

  let formatted;

  if (absValue >= 1e6) {
    // Format as millions
    formatted = (absValue / 1e6).toFixed(2) + "M";
  } else if (absValue >= 1e3) {
    // Format as thousands
    formatted = (absValue / 1e3).toFixed(2) + "k";
  } else {
    // Format as is with 2 decimal places
    formatted = absValue.toFixed(2);
  }

  const addDollarSign = hasDollarSign ? "$" : "";

  // Add dollar sign and return the formatted number with negative sign if applicable
  return (isNegative ? "-" : "") + addDollarSign + formatted;
};

const commaFy = (num: number) => {
  if (!num) return "0";
  var str = num.toString().split(".");
  if (str[0].length >= 4) {
    str[0] = str[0].replace(/(\d)(?=(\d{3})+$)/g, "$1,");
  }
  if (str[1] && str[1].length > 2) {
    str[1] = str[1].substring(0, 2);
  }
  return str.join(".");
};

export {
  formatDollar,
  formatBN,
  formatNumber,
  commaFy,
  negativeViewNumber,
};
