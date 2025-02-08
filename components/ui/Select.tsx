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
}

const Select: React.FC<SelectProps> = ({
  options,
  onChange,
  placeholder = "Select an option",
}) => {
  const [selected, setSelected] = useState<Option | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option: Option) => {
    setSelected(option);
    onChange(option.value);
    setIsOpen(false);
  };

  return (
    <div className="mt-3 relative w-64">
      <div
        className="p-3 border rounded-md text-sm cursor-pointer flex justify-between items-center border-black01 bg-transparent text-white"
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
        <div className="absolute w-full border border-black01 rounded-md mt-2 shadow-lg z-10">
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

// Usage Example
/* const App = () => {
  const options = [
    { value: "apple", label: "Apple 🍏" },
    { value: "banana", label: "Banana 🍌" },
    { value: "cherry", label: "Cherry 🍒" },
  ];

  const handleChange = (value: string) => {
    console.log("Selected:", value);
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <CustomSelect options={options} onChange={handleChange} />
    </div>
  );
};

export default App; */
