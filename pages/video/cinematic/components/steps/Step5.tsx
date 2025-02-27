import { Dispatch, SetStateAction, useState } from "react";
import { GiPathDistance } from "react-icons/gi";
import { FaCamera, FaPlay } from "react-icons/fa";
import {
  IoPlaySkipBackSharp,
  IoPlaySkipForward,
  IoSearch,
} from "react-icons/io5";
import { MdOutlineAccessTimeFilled, MdOutlineZoomInMap } from "react-icons/md";
import Select from "../../../../../components/ui/Select";

const Step5: React.FC<{
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  return (
    <div className="flex-1 flex flex-col overflow-auto">
      <div className="flex-1 flex overflow-auto">
        <div className="p-5 flex-shrink-0 max-w-[15%] w-full bg-zinc-700 overflow-auto">
          <div className="space-y-3">
            <p className="text-zinc-300">Camera Shots</p>
            <div className="ml-3 space-y-3">
              <button className="flex items-center gap-2 font-semibold">
                <FaCamera />
                <span>Wide Shot</span>
              </button>
              <button className="flex items-center gap-2 font-semibold">
                <IoSearch />
                <span>Close-up</span>
              </button>
              <button className="flex items-center gap-2 font-semibold">
                <GiPathDistance />
                <span>Tracking Shot</span>
              </button>
            </div>
          </div>

          <div className="mt-7 space-y-3">
            <p className="text-zinc-300">Motion Effects</p>
            <div className="ml-3 space-y-3">
              <button className="flex items-center gap-2 font-semibold">
                <MdOutlineAccessTimeFilled />
                <span>Slow Motion</span>
              </button>
              <button className="flex items-center gap-2 font-semibold">
                <IoPlaySkipForward />
                <span>Time Lapse</span>
              </button>
              <button className="flex items-center gap-2 font-semibold">
                <MdOutlineZoomInMap />
                <span>Dynamic Zoom</span>
              </button>
            </div>
          </div>
        </div>

        <div className="p-5 flex-1 flex flex-col gap-5 bg-zinc-900">
          <div className="flex-1 flex justify-center items-center rounded-lg bg-black">
            <FaPlay size={32} className="cursor-pointer" />
          </div>

          <div className="p-5 rounded-lg space-y-5 bg-zinc-800">
            <div className="flex items-center gap-3">
              <button className="w-8 h-8 flex justify-center items-center rounded-sm text-white bg-gray-300 bg-opacity-10">
                <IoPlaySkipBackSharp />
              </button>
              <button className="w-8 h-8 flex justify-center items-center rounded-sm text-white bg-gray-300 bg-opacity-10">
                <FaPlay />
              </button>
              <button className="w-8 h-8 flex justify-center items-center rounded-sm text-white bg-gray-300 bg-opacity-10">
                <IoPlaySkipForward />
              </button>
            </div>

            <div className="h-20 relative rounded-lg bg-zinc-700 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:h-full before:bg-white" />
          </div>
        </div>

        <div className="p-5 flex-shrink-0 max-w-[20%] w-full bg-zinc-700 overflow-auto">
          <div className="">
            <p className="text-zinc-300">Properties</p>

            <div className="mt-3 space-y-1">
              <p className="font-semibold text-zinc-300">Duration</p>
              <DurationPicker />
            </div>

            <div className="mt-5 space-y-1">
              <p className="font-semibold text-zinc-300">Speed</p>
              <SpeedPicker />
            </div>
          </div>

          <div className="mt-5">
            <p className="font-semibold text-zinc-300">Duration</p>
            <Select
              options={[{ label: "Realistic", value: "realistic" }]}
              onChange={() => {}}
              className="w-full"
              selectClassName="border-white"
            />
          </div>

          <div className="mt-5">
            <p className="font-semibold text-zinc-300">Aspect Ratio</p>
            <AspectRation />
          </div>
        </div>
      </div>

      <div
        id="navigation-buttons"
        className="px-[30px] pt-3 pb-[30px] flex justify-between"
      >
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

const DurationPicker = () => {
  const [duration, setDuration] = useState(0);

  return (
    <input
      type="range"
      min={0}
      max={100}
      value={duration}
      onChange={(e) => setDuration(+e.target.value)}
      className="w-full"
    />
  );
};

const SpeedPicker = () => {
  const [speed, setSpeed] = useState(0);

  return (
    <input
      type="range"
      min={0}
      max={5}
      value={speed}
      onChange={(e) => setSpeed(+e.target.value)}
      className="w-full"
    />
  );
};

const AspectRation = () => {
  const [selectedAspectRatio, setSelectedAspectRatio] = useState("16:9");

  return (
    <div className="mt-3 flex gap-3">
      {["16:9", "1:1", "9:16"].map((option) => (
        <button
          key={option}
          onClick={() => setSelectedAspectRatio(option)}
          className={`flex-1 p-[10px] border rounded ${
            selectedAspectRatio === option
              ? "border-zinc-300"
              : "border-zinc-500"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Step5;
