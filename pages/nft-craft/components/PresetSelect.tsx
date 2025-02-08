import Image from "next/image";
import { useState } from "react";
import { FaCheck, FaChevronDown } from "react-icons/fa";

const options: any = ["1", "2", "3", "4", "5"];

const PresetSelect = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <div className="relative">
      <div onClick={toggleDropdown} className="cursor-pointer select-none">
        <label className="font-medium">Preset:</label>
        <div className="mt-3 p-3 flex items-center gap-4 border rounded-xl border-black01">
          <div className="flex-shrink-0 w-[100px] h-[100px] rounded-xl">
            <Image
              src="https://picsum.photos/200"
              alt=""
              width={100}
              height={100}
              className="w-full h-full object-fill rounded-xl"
            />
          </div>
          <div>
            <p className="text-sm font-medium">Phoenix</p>
            <p className="mt-3 text-xs">
              Explore the power of our core model. Unmatched precision in prompt
              interpretation and text integration.
            </p>
          </div>
          <FaChevronDown className="text-grey" />
        </div>
      </div>
      {isDropdownOpen && (
        <div className="max-h-[347px] mt-2 p-3 absolute left-0 w-full border rounded-xl select-none overflow-auto border-black01 bg-blackLight shadow-[0px_2px_50px_0px_#1A1A1A1F]">
          {options.map((option: any, index: number) => (
            <div
              key={index}
              className="p-3 flex items-center gap-4 border rounded-xl cursor-pointer border-transparent hover:border-primary-light hover:bg-dark-black-01"
            >
              <div className="flex-shrink-0 w-[100px] h-[100px] rounded-xl">
                <Image
                  src="https://picsum.photos/200"
                  alt=""
                  width={100}
                  height={100}
                  className="w-full h-full object-fill rounded-xl"
                />
              </div>
              <div>
                <p className="text-sm font-medium">Phoenix</p>
                <p className="mt-3 text-xs">
                  Explore the power of our core model. Unmatched precision in
                  prompt interpretation and text integration.
                </p>
              </div>
              <div className="flex-shrink-0 w-4 h-4 flex justify-center items-center rounded-full bg-primary-light">
                <FaCheck className="w-2 h-2 text-light-blue" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PresetSelect;
