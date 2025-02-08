import React from "react";
import InfoToolTip from "components/InfoToolTip";
import {
  ChevronDownIcon,
  ChevronUpDownIcon,
  ChevronUpIcon,
} from "@heroicons/react/20/solid";

type ColumnType = {
  label?: string;
  value?: string | number;
  css?: string;
  description?: string;
  render?: (row: any, index: number) => React.ReactNode;
  title?: string;
};

type Props = {
  list?: any[];
  isAsc?: boolean;
  columns: ColumnType[];
  sortBy?: string;
  setSortBy?: (v: string) => void;
  setAsc?: (v: boolean) => void;
  rowSize?: string;
  offset?: number;
  pageLength?: number;
  header?: React.ReactNode;
  pagination?: React.ReactNode;
};

const CustomTables = ({
  list,
  columns,
  sortBy,
  setAsc,
  setSortBy,
  isAsc = false,
  rowSize = "small",
  header,
  pagination,
}: Props) => {
  // Sort the list based on sortBy and isAsc
  const sortedList = React.useMemo(() => {
    if (!sortBy || !list) return list;

    const sorted = [...list].sort((a, b) => {
      if (a[sortBy] < b[sortBy]) return isAsc ? -1 : 1;
      if (a[sortBy] > b[sortBy]) return isAsc ? 1 : -1;

      return 0;
    });

    return sorted;
  }, [list, sortBy, isAsc]);

  return (
    <div className="">
      {header}
      <div className="table-container overflow-x-auto mt-5">
        <table className="w-full">
          <thead className="border-b border-light-grey dark:border-dark-black-01 text-grey text-xs items-center">
            <tr>
              {columns?.map((column: any, index: number) => (
                <th key={index} className={`px-2`}>
                  <div
                    className={`flex items-center gap-1 pb-1 ${
                      index === 0 || index === 1
                        ? "justify-start"
                        : "justify-end"
                    } ${column.css ?? ""} ${
                      column.value ? "cursor-pointer" : ""
                    }`}
                    onClick={() => {
                      if (column.value) {
                        if (sortBy == column.value) {
                          setAsc?.(!isAsc);
                        } else {
                          setSortBy?.(column.value);
                          setAsc?.(true); // Default to ascending order
                        }
                      }
                    }}
                  >
                    <span className="inline-flex p-2 font-medium">
                      {column.label}
                    </span>
                    {column.value && (
                      <>
                        {column.value === sortBy ? (
                          isAsc ? (
                            <ChevronUpIcon className="h-4 w-4 text-grey" />
                          ) : (
                            <ChevronDownIcon className="h-4 w-4 text-grey" />
                          )
                        ) : (
                          <ChevronUpDownIcon className="h-4 w-4 text-grey" />
                        )}
                      </>
                    )}

                    {column.description && (
                      <InfoToolTip title={column.description} />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="text-black dark:text-white">
            {sortedList?.map((item: any, rowIndex: number) => (
              <tr
                key={rowIndex}
                className={`${
                  rowSize === "small" ? "h-12" : "h-16"
                } min-h-[40px] bg-light-black-light hover:bg-white-light dark:bg-dark-black-light dark:hover:bg-dark-secondary-dark text-end`}
              >
                {columns?.map((column: any, columnIndex: number) => (
                  <td
                    key={columnIndex}
                    className={`px-2 text-sm border-b border-light-black-01 dark:border-dark-secondary-dark ${
                      column.css ?? ""
                    }`}
                  >
                    {column.render
                      ? column.render(item, rowIndex)
                      : item[column.value]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {pagination}
    </div>
  );
};

export default CustomTables;
