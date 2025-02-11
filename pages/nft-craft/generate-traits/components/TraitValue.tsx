import { FC } from "react";
import Select from "components/ui/Select";
import { IoMdClose } from "react-icons/io";
import { FaPlus } from "react-icons/fa";

interface TraitValue {
  value: string;
  rarity: string;
  prompt: string;
}

interface TraitValueProps {
  parentIndex: number;
  traitValues: TraitValue[];
  handleAddTraitValue: (parentIndex: number) => void;
  handleRemoveTraitValue: (index: number, parentIndex: number) => void;
  handleTraitValueChange: (
    index: number,
    parentIndex: number,
    key: string,
    value: string
  ) => void;
}

const TraitValue: FC<TraitValueProps> = ({
  parentIndex,
  traitValues,
  handleAddTraitValue,
  handleRemoveTraitValue,
  handleTraitValueChange,
}) => {
  return (
    <>
      <div className="mt-5 flex flex-col">
        <label className="text-sm font-medium text-grey">Trait Name</label>
        <input
          className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
          placeholder="Enter Trait Name"
        />
      </div>

      {traitValues.map((traitValue, index) => (
        <div key={index} className="mt-5 grid grid-cols-12 gap-5">
          <div className="col-span-4 flex flex-col">
            <label className="text-sm font-medium text-grey">
              Trait value 1
            </label>
            <input
              value={traitValue.value}
              onChange={(e) =>
                handleTraitValueChange(
                  index,
                  parentIndex,
                  "value",
                  e.target.value
                )
              }
              placeholder="crown"
              className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
            />
          </div>
          <div className="col-span-3 flex flex-col">
            <label className="text-sm font-medium text-grey">Set Rarity</label>
            <Select
              options={[
                { value: "uncommon", label: "Uncommon" },
                { value: "rare", label: "Rare" },
                { value: "superrare", label: "Super Rare" },
                { value: "custom", label: "Custom" },
              ]}
              onChange={(value) =>
                handleTraitValueChange(index, parentIndex, "rarity", value)
              }
            />
          </div>
          <div className="col-span-4 flex flex-col">
            <label className="text-sm font-medium text-grey">Prompt</label>
            <input
              value={traitValue.prompt}
              onChange={(e) =>
                handleTraitValueChange(
                  index,
                  parentIndex,
                  "prompt",
                  e.target.value
                )
              }
              className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
              placeholder="wearing a majestic crown"
            />
          </div>
          <button
            onClick={() => handleRemoveTraitValue(index, parentIndex)}
            className="pb-3 col-span-1 flex justify-center items-end cursor-pointer"
          >
            <IoMdClose className="w-6 h-6 text-2xl" />
          </button>
        </div>
      ))}

      <button
        onClick={() => handleAddTraitValue(parentIndex)}
        className="mt-5 px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary-light text-black hover:bg-blue-600 hover:text-white"
      >
        <FaPlus />
        <span>Trait Value</span>
      </button>

      <hr className="my-5 border-black01" />
    </>
  );
};

export default TraitValue;
