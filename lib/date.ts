import { DateTime } from "luxon";
import { format, subDays, subMonths, subYears } from "date-fns";

export const GetDate = (_timestamp: number) => {
  return _timestamp ? DateTime.fromSeconds(_timestamp).toRelative() || "" : "";
};
export const GetFullDate = (_timestamp: number) => {
  return _timestamp ? DateTime.fromSeconds(_timestamp).toRelative() || "" : "";
};

export const getApiUrl = (value: string) => {
  const date = new Date();
  if (value == "24h") {
    return `start_time=${+subDays(date, 1)}&end_time=${+date}`;
  } else if (value == "7d") {
    return `start_time=${+subDays(date, 7)}&end_time=${+date}`;
  } else if (value == "30d") {
    return `start_time=${+subDays(date, 30)}&end_time=${+date}`;
  } else if (value == "3M") {
    return `start_time=${+subMonths(date, 3)}&end_time=${+date}`;
  } else if (value == "1y") {
    return `start_time=${+subYears(date, 1)}&end_time=${+date}`;
  }
};

export const urlPrefix = (url: string) =>
  url.includes("https://") ? url : `https://${url}`;

export const convertToTimestamp = (timestamps:any) => {
  const isoDate = timestamps;
  const date = new Date(isoDate);
  const timestamp = date.getTime() / 1000; // Convert to seconds
  const newTime = GetDate(new Date(timestamp).getTime())
  
  return newTime;
};

// const currentHoldingTime = useMemo(() => {
//   if (!token?.token?.lastSell?.timestamp) return ["-", "-"];
//   const {
//     years = 0,
//     months = 0,
//     days = 0,
//     hours = 0,
//     minutes = 0,
//   } = intervalToDuration({
//     // start: new Date('09/30/2022'),
//     start: new Date(token.token.lastSell.timestamp * 1000),
//     end: new Date(+new Date()),
//   });

//   if (years > 0) return [years, "Year"];
//   if (months > 0) return [months, "Month"];
//   if (days > 0) return [days, "Days"];
//   if (hours > 0) return [hours, "Hours"];
//   if (minutes > 0) return [minutes, "Minutes"];
// }, [token]);

// const getDifference= ()
