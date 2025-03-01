import React, { Dispatch, SetStateAction } from "react";
import { FaPlay, FaStar, FaShapes } from "react-icons/fa";
import { FaImage, FaUpload } from "react-icons/fa6";
import { IoIosColorPalette } from "react-icons/io";
import Select from "../../../../../components/ui/Select";

const Step6: React.FC<{
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  return (
    <div className="container mx-auto py-5 flex-1 flex flex-col overflow-auto gap-5">
      <div className="flex-1 grid grid-cols-12 gap-5 overflow-auto">
        <div className="col-span-8 flex flex-col gap-3 overflow-auto">
          <div className="flex-1 flex justify-center items-center rounded-lg bg-gray-700">
            <FaPlay size={32} className="cursor-pointer" />
          </div>
          <div className="flex-shrink-0 h-20 p-3 border rounded-lg border-zinc-700 bg-gray-500 bg-opacity-50">
            <div className="w-full h-full flex justify-center items-center rounded-lg bg-gray-500">
              <p>Timeline</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE START */}
        <div className="col-span-4 space-y-4 overflow-auto">
          <div className="p-3 rounded-lg bg-gray-500 bg-opacity-50">
            <p className="font-medium">Text Overlay</p>

            <div className="mt-3 flex flex-col gap-1">
              <label className="text-xs">Add Text</label>
              <input
                type="text"
                placeholder="Enter text..."
                className="border text-sm rounded-lg border-white bg-transparent text-white focus:ring-0"
              />
            </div>

            <div className="flex gap-3">
              <div className="mt-3 flex flex-1 flex-col gap-1">
                <label className="text-xs">Font Size</label>
                <Select
                  options={[{ label: "Small", value: "small" }]}
                  onChange={() => {}}
                  className="w-full"
                  selectClassName="border-white"
                  placeholder=""
                />
              </div>

              <div className="mt-3 flex flex-1 flex-col gap-1">
                <label className="text-xs">Position</label>
                <Select
                  options={[{ label: "Top", value: "top" }]}
                  onChange={() => {}}
                  className="w-full"
                  selectClassName="border-white"
                  placeholder=""
                />
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-gray-500 bg-opacity-50">
            <p className="font-medium">Graphics</p>

            <div className="mt-3 flex gap-3">
              {[FaImage, FaShapes, FaStar].map((Icon, index) => (
                <div
                  className="h-20 flex-1 rounded-lg flex justify-center items-center cursor-pointer bg-gray-500"
                  key={index}
                >
                  <Icon />
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-gray-500 bg-opacity-50">
            <p className="font-medium">Brand Assets</p>

            <div className="mt-3 space-y-3">
              <button className="w-full flex justify-center items-center gap-2 border rounded-lg text-sm font-medium px-3 py-2">
                <FaUpload size={18} />
                <span>Upload Logo</span>
              </button>

              <button className="w-full flex justify-center items-center gap-2 border rounded-lg text-sm font-medium px-3 py-2">
                <IoIosColorPalette size={18} />
                <span>Brand Colors</span>
              </button>
            </div>
          </div>
        </div>
        {/* RIGHT SIDE END */}
      </div>

      <div id="navigation-buttons" className="flex justify-between">
        <button
          onClick={() => setCurrentStep((prev) => prev - 1)}
          className="px-6 py-2 border rounded-lg hover:bg-zinc-700"
        >
          <i className="fa-solid fa-arrow-left mr-2"></i>Back
        </button>
        <button
          onClick={() => setCurrentStep((prev) => prev + 1)}
          className="px-6 py-2 border rounded-lg hover:bg-zinc-700"
        >
          Continue<i className="fa-solid fa-arrow-right ml-2"></i>
        </button>
      </div>
    </div>
  );
};

export default Step6;
