import React, { ChangeEvent } from "react";
import { CheckIcon, MinusIcon } from "@heroicons/react/24/outline";
interface OptionsCheckBox {
  id: string;
  label: string;
  disabled?: boolean;
  error?: string;
  Indeterminate?: string;
}
interface CheckBoxProps {
  id?: string;
  options?: OptionsCheckBox[];
  checked?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  className?: string;
  indeterminate?: boolean;
  error?: boolean;
  disabled?: boolean;
  label?: string;
  selectedOptions: any;
  setSelectedOptions?: any;
}

const CheckBox: React.FC<CheckBoxProps> = ({
  id,
  options = [],
  checked = false,
  onChange,
  className = "",
  indeterminate,
  error,
  disabled,
  label,
  selectedOptions,
  setSelectedOptions,
  ...props
}) => {
  const toggleOption = (optionId: any) => {
    setSelectedOptions((prevSelected: any[]) => {
      if (prevSelected?.includes(optionId)) {
        return prevSelected?.filter((id: any) => id !== optionId);
      } else {
        return [...prevSelected, optionId];
      }
    });
  };

  return (
    <>
      {options?.length >= 0 ? (
        <div className="space-y-2">
          {options?.map((option, index) => (
            <div key={index} className={`flex items-center ${className}`}>
              <input
                type="checkbox"
                id={option?.id}
                checked={selectedOptions.includes(option?.id)}
                onChange={() => toggleOption(option?.id)}
                className="hidden"
                disabled={option?.disabled}
              />
              <label
                htmlFor={option?.id}
                className={`flex items-center group ${
                  !option?.disabled && "cursor-pointer"
                }`}
              >
                <div
                  className={`bg-transparent border-2 rounded-sm h-5 w-5 flex items-center justify-center before:content[''] relative  before:absolute before:top-2/4 before:left-2/4 before:block before:h-10 before:w-10 before:-translate-y-2/4 before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity hover:before:opacity-10
                            ${
                              !option?.disabled &&
                              !option?.error &&
                              (selectedOptions.includes(option?.id)
                                ? "border-dark-primary-light hover:before:bg-grey"
                                : "border-grey hover:before:bg-grey")
                            }
                            ${
                              !option?.disabled &&
                              option?.error &&
                              "border-coral  hover:before:bg-coral"
                            }
                            ${
                              option?.disabled &&
                              "border-grey/50 before:bg-transparent"
                            }
                          `}
                >
                  {selectedOptions.includes(option?.id) &&
                    (option?.Indeterminate ? (
                      <MinusIcon
                        className={`${
                          option?.disabled
                            ? "bg-grey/50 text-white dark:text-black"
                            : option?.error
                            ? "text-oxblood bg-coral"
                            : "text-dark-primary-dark bg-dark-primary-light"
                        }`}
                        strokeWidth={3}
                      />
                    ) : (
                      <CheckIcon
                        className={`${
                          option?.disabled
                            ? "bg-grey/50 text-white dark:text-black"
                            : option?.error
                            ? "text-oxblood bg-coral"
                            : "text-dark-primary-dark bg-dark-primary-light"
                        }`}
                        strokeWidth={3}
                      />
                    ))}
                </div>
                {option?.label && (
                  <span
                    className={`ml-3 ${
                      option?.disabled
                        ? "text-grey/50"
                        : "text-black dark:text-white"
                    }`}
                  >
                    {option?.label}
                  </span>
                )}
              </label>
            </div>
          ))}
        </div>
      ) : (
        <div className={`flex items-center ${className}`}>
          <input
            type="checkbox"
            id={id}
            checked={checked}
            onChange={onChange}
            className="hidden"
            disabled={disabled}
            {...props}
          />
          <label
            htmlFor={id}
            className={`flex items-center group ${
              !disabled && "cursor-pointer"
            }`}
          >
            <div
              className={`bg-transparent border-2 rounded-sm h-5 w-5 flex items-center justify-center relative 
                before:content[''] before:absolute before:top-2/4 before:left-2/4 before:block before:h-10 before:w-10 before:-translate-y-2/4
                before:-translate-x-2/4 before:rounded-full before:bg-blue-gray-500 before:opacity-0 before:transition-opacity hover:before:opacity-10
                ${
                  !disabled &&
                  !error &&
                  (checked
                    ? "border-dark-primary-light hover:before:bg-grey"
                    : "border-grey hover:before:bg-grey")
                }
                ${!disabled && error && "border-coral hover:before:bg-coral"}
                ${disabled && "border-grey/50 before:bg-transparent"}`}
            >
              {checked &&
                (indeterminate ? (
                  <MinusIcon
                    className={`${
                      disabled
                        ? "bg-grey/50 text-white dark:text-black"
                        : error
                        ? "text-oxblood bg-coral"
                        : "text-dark-primary-dark bg-dark-primary-light"
                    }`}
                    strokeWidth={3}
                  />
                ) : (
                  <CheckIcon
                    className={`${
                      disabled
                        ? "bg-grey/50 text-white dark:text-black"
                        : error
                        ? "text-oxblood bg-coral"
                        : "text-dark-primary-dark bg-dark-primary-light"
                    }`}
                    strokeWidth={3}
                  />
                ))}
            </div>
            {label && (
              <span
                className={`ml-3 ${
                  disabled ? "text-grey/50" : "text-black dark:text-white"
                }`}
              >
                {label}
              </span>
            )}
          </label>
        </div>
      )}
    </>
  );
};

export default CheckBox;
