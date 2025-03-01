import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  options: Option[];
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
  selectClassName?: string;
}

const Select: React.FC<SelectProps> = ({
  options,
  onChange,
  placeholder = "Select an option",
  className = "",
  selectClassName = "",
}) => {
  const [selected, setSelected] = useState<Option | null>(options[0] || null);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option: Option) => {
    setSelected(option);
    onChange(option.value);
    setIsOpen(false);
  };

  return (
    <div className={`mt-3 relative w-64 ${className}`}>
      <div
        className={`p-3 border rounded-md text-sm cursor-pointer flex justify-between items-center border-black01 bg-transparent text-white ${selectClassName}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`${selected ? "text-white" : "text-grey"}`}>
          {selected ? selected.label : placeholder}
        </span>
        <span className={`text-grey ${isOpen ? "rotate-180" : "rotate-0"}`}>
          <IoIosArrowDown />
        </span>
      </div>
      {isOpen && (
        <div className="absolute w-full border border-black01 rounded-md mt-2 shadow-lg z-10 bg-blackLight">
          {options.map((option) => (
            <div
              key={option.value}
              className="p-3 text-white text-sm font-medium hover:bg-black01 cursor-pointer"
              onClick={() => handleSelect(option)}
            >
              {option.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Select;
