import Layout from "components/ui/Layout";
import Select from "components/ui/Select";
import { IoMdClose } from "react-icons/io";

const GenerateTraits = () => {
  return (
    <Layout>
      <div className="flex-1 flex">
        <div className="flex-1 px-7 py-14">
          <p className="text-lg font-medium">Auto Generate Traits</p>

          <div className="mt-5 flex flex-col">
            <label className="text-sm font-medium text-grey">Trait Name</label>
            <input
              className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
              placeholder="Enter Trait Name"
            />
          </div>

          <div className="mt-5 grid grid-cols-12 gap-5">
            <div className="col-span-4 flex flex-col">
              <label className="text-sm font-medium text-grey">
                Trait value 1
              </label>
              <input
                className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
                placeholder="crown"
              />
            </div>
            <div className="col-span-3 flex flex-col">
              <label className="text-sm font-medium text-grey">
                Set Rarity
              </label>
              <Select
                options={[
                  { value: "uncommon", label: "Uncommon" },
                  { value: "rare", label: "Rare" },
                  { value: "superrare", label: "Super Rare" },
                  { value: "custom", label: "Custom" },
                ]}
                onChange={() => {}}
              />
            </div>
            <div className="col-span-4 flex flex-col">
              <label className="text-sm font-medium text-grey">Prompt</label>
              <input
                className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
                placeholder="wearing a majestic crown"
              />
            </div>
            <div className="pb-3 col-span-1 flex justify-center items-end cursor-pointer">
              <IoMdClose className="w-6 h-6" />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-12 gap-5">
            <div className="col-span-4 flex flex-col">
              <label className="text-sm font-medium text-grey">
                Trait value 1
              </label>
              <input
                className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
                placeholder="crown"
              />
            </div>
            <div className="col-span-3 flex flex-col">
              <label className="text-sm font-medium text-grey">
                Set Rarity
              </label>
              <Select
                options={[
                  { value: "uncommon", label: "Uncommon" },
                  { value: "rare", label: "Rare" },
                  { value: "superrare", label: "Super Rare" },
                  { value: "custom", label: "Custom" },
                ]}
                onChange={() => {}}
              />
            </div>
            <div className="col-span-4 flex flex-col">
              <label className="text-sm font-medium text-grey">Prompt</label>
              <input
                className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
                placeholder="wearing a majestic crown"
              />
            </div>
            <div className="pb-3 col-span-1 flex justify-center items-end cursor-pointer">
              <IoMdClose className="w-6 h-6" />
            </div>
          </div>

          <div className="mt-5 grid grid-cols-12 gap-5">
            <div className="col-span-4 flex flex-col">
              <label className="text-sm font-medium text-grey">
                Trait value 1
              </label>
              <input
                className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
                placeholder="crown"
              />
            </div>
            <div className="col-span-3 flex flex-col">
              <label className="text-sm font-medium text-grey">
                Set Rarity
              </label>
              <Select
                options={[
                  { value: "uncommon", label: "Uncommon" },
                  { value: "rare", label: "Rare" },
                  { value: "superrare", label: "Super Rare" },
                  { value: "custom", label: "Custom" },
                ]}
                onChange={() => {}}
              />
            </div>
            <div className="col-span-4 flex flex-col">
              <label className="text-sm font-medium text-grey">Prompt</label>
              <input
                className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
                placeholder="wearing a majestic crown"
              />
            </div>
            <div className="pb-3 col-span-1 flex justify-center items-end cursor-pointer">
              <IoMdClose className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="max-w-[312px] w-full border-l border-l-black01 bg-light-blue"></div>
      </div>
    </Layout>
  );
};

export default GenerateTraits;
