import classNames from "classnames";
import { Dispatch, SetStateAction, useState } from "react";
import { LuPanelLeft, LuPanelRight } from "react-icons/lu";
import { TbCaptureFilled, TbCapture } from "react-icons/tb";
import {
  FaArrowLeft,
  FaArrowRightLong,
  FaArrowDown,
  FaArrowUp,
  FaExpand,
} from "react-icons/fa6";
import { LuRotateCcwSquare, LuRotateCwSquare } from "react-icons/lu";
import { MdOutlineZoomIn, MdOutlineZoomOut } from "react-icons/md";
import { AiOutlineShake } from "react-icons/ai";

const AIVideoGeneratorTop: React.FC<{
  currentStep: number;
}> = ({ currentStep }) => {
  const [selectedVideoStyle, setSelectedVideoStype] = useState(
    aspectRatioList[0].label
  );

  return (
    <div id="app-container" className="bg-neutral-50">
      <main id="main-content" className="container mx-auto px-4 py-8">
        <div id="progress-bar" className="mb-8">
          <div className="flex justify-between">
            <span className="text-2xl"></span>
            <div className="flex items-center gap-x-4">
              <span className="text-sm text-neutral-600">
                Step {currentStep} of 12
              </span>
              <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  style={{ width: (128 / 12) * currentStep }}
                  className="h-2 bg-white rounded-full"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <section id="style-selection" className="mb-12">
          <h2 className="text-xl mb-6">Choose Aspect Ratio</h2>
          <div className="grid grid-cols-3 gap-6">
            {aspectRatioList.map((item, index) => (
              <div
                onClick={() => setSelectedVideoStype(item.label)}
                key={index}
                className={classNames(
                  `border rounded-xl p-4 hover:shadow-lg cursor-pointer hover:border-slate-300`,
                  item.label === selectedVideoStyle
                    ? "border-slate-300"
                    : "border-slate-700"
                )}
              >
                <div className="bg-gray-700 h-40 rounded-lg flex justify-center mb-4">
                  {index === 0 && (
                    <div className="w-5/6 h-4/5 self-center rounded-sm bg-slate-900" />
                  )}
                  {index === 1 && (
                    <div className="w-[140px] h-[140px] self-center rounded-sm bg-slate-900" />
                  )}
                  {index === 2 && (
                    <div className="w-[20%] h-[96%] self-center rounded-sm bg-slate-900" />
                  )}
                </div>
                <div className="space-y-3">
                  <p className="text-white text-sm font-medium">{item.label}</p>
                  <p className="text-white text-xs">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

const CameraShots = () => {
  return (
    <section id="cast-selection" className="mb-12">
      <h2 className="text-xl mb-6">Camera Shots</h2>
      <div className="grid grid-cols-3 gap-3">
        {/* GRID ITEMS START */}
        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <FaArrowLeft />
              <span>Truck left</span>
            </button>
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <FaArrowRightLong />
              <span>Truck right</span>
            </button>
          </div>
        </div>

        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <LuPanelLeft />
              <span>Pan left</span>
            </button>
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <LuPanelRight />
              <span>Pan right</span>
            </button>
          </div>
        </div>

        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <TbCaptureFilled />
              <span>Push in</span>
            </button>
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <TbCapture />
              <span>Pull out</span>
            </button>
          </div>
        </div>

        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <FaArrowUp />
              <span>Pedestal up</span>
            </button>
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <FaArrowDown />
              <span>Pedestal down</span>
            </button>
          </div>
        </div>

        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <LuRotateCcwSquare />
              <span>Pan left</span>
            </button>
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <LuRotateCwSquare />
              <span>Pan right</span>
            </button>
          </div>
        </div>

        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <MdOutlineZoomIn />
              <span>Push in</span>
            </button>
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <MdOutlineZoomOut />
              <span>Pull out</span>
            </button>
          </div>
        </div>

        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <AiOutlineShake />
              <span>Shake</span>
            </button>
          </div>
        </div>

        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <AiOutlineShake />
              <span>Shake</span>
            </button>
          </div>
        </div>

        <div className="border rounded-xl p-4 hover:shadow-lg cursor-pointer border-slate-700">
          <div className="bg-gray-700 relative h-40 rounded-lg mb-4" />
          <div className="p-2 flex text-xs gap-2">
            <button className="flex-1 bg-slate-700 bg-opacity-30 hover:bg-opacity-50 rounded-lg py-1 text-white flex flex-col items-center gap-1">
              <FaExpand />
              <span>Shake</span>
            </button>
          </div>
        </div>
        {/* GRID ITEMS END */}
      </div>
    </section>
  );
};

const cameraShots = [
  { label: "Wide Shot", description: "Establishing scene view" },
  { label: "Close-up", description: "Detailed face shots" },
  { label: "Tracking Shot", description: "Following movement" },
];

const aspectRatioList = [
  { label: "16.9 Widescreen", description: "Perfect for YouTube, TV" },
  { label: "Anime Preview", description: "Ideal for Instagram" },
  { label: "Cyberpunk Preview", description: "9:16 Verrtical" },
];

const motionEffectsList = [
  "Debut",
  "Freedom",
  "Left circling",
  "Right circlin",
  "Upward tilt",
  "Left walking",
  "Right walking",
  "Downward tilt",
  "Stage left",
  "Stage right",
  "Scenic shot",
];

const MotionEffects = () => {
  return (
    <section id="cast-selection" className="mb-12">
      <h2 className="text-xl mb-6">Motion Effects</h2>
      <div className="grid grid-cols-3 gap-6">
        {motionEffectsList.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl p-4 hover:shadow-lg cursor-pointer hover:border-slate-300 border-slate-700"
          >
            <div className="bg-gray-700 h-40 rounded-lg flex items-center justify-center mb-4" />
            <div className="space-y-3">
              <p className="text-white text-sm font-medium">{item}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const AIVideoGeneratorBottom: React.FC<{
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  const [selectedCharacter, setSelectedCharacter] = useState(
    cameraShots[0].label
  );
  const [selectedEffect, setSelectedEffect] = useState("Slow Motion");

  return (
    <div id="app-container" className="bg-neutral-50">
      <main id="main-content" className="container mx-auto px-4 py-8">
        <CameraShots />

        <MotionEffects />

        <div id="navigation-buttons" className="mt-10 flex justify-between">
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
      </main>
    </div>
  );
};

const Step3: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ currentStep, setCurrentStep }) => {
  return (
    <div className="flex-1 p-[30px] space-y-10 overflow-auto">
      <AIVideoGeneratorTop currentStep={currentStep} />
      <AIVideoGeneratorBottom setCurrentStep={setCurrentStep} />
    </div>
  );
};

export default Step3;
