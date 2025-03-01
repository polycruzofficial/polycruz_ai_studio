import React, { Dispatch, SetStateAction, useState } from "react";
import { FaFemale, FaMale, FaRobot } from "react-icons/fa";
import { FaDownload, FaPlay, FaQuestion } from "react-icons/fa6";

const Step3: React.FC<{
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  const voiceList = [
    {
      label: "Male Voice",
      description: "Natural make voice",
      Icon: FaFemale,
    },
    {
      label: "Female Voice",
      description: "Natural female voice",
      Icon: FaMale,
    },
    {
      label: "Robotic Voice",
      description: "AI-enhanced robotic",
      Icon: FaRobot,
    },
  ];

  const emotionList = ["Happy", "Sad", "Energic", "Calm"];

  const [selectedVoiceList, setSelectedVoiceList] = useState(
    voiceList[0].label
  );

  const [emotion, setSelectedEmotion] = useState(voiceList[0].label);

  return (
    <div className="container py-5 mx-auto flex-1 flex flex-col gap-5 overflow-auto">
      <div className="flex-1 overflow-auto">
        <div>
          <h1 className="text-lg font-medium">Voice Selection</h1>
          <p className="mt-1 text-xs">
            Choose and customize your AI character voice
          </p>
        </div>

        <div className="mt-5 grid grid-cols-12 gap-5">
          <div className="p-5 col-span-8 rounded-lg bg-zinc-500 bg-opacity-50">
            <div className="grid grid-cols-3 gap-5">
              {voiceList.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedVoiceList(item.label)}
                  className={`p-5 border space-y-3 rounded-lg cursor-pointer hover:border-white ${
                    selectedVoiceList === item.label
                      ? "border-white"
                      : "border-gray-700"
                  }`}
                >
                  <item.Icon size={32} />
                  <h2 className="font-semibold">{item.label}</h2>
                  <p className="text-xs">{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-col gap-y-2">
              <label className="text-sm font-medium">Pitch Adjustment</label>
              <input type="range" min={0} max={100} defaultValue={50} />
            </div>

            <div className="mt-5 flex flex-col gap-y-2">
              <label className="text-sm font-medium">Speed</label>
              <input type="range" min={0} max={100} defaultValue={50} />
            </div>

            <div className="mt-5 flex flex-col gap-y-2">
              <label className="text-sm font-medium">Emotion</label>
              <div className="flex items-center gap-5">
                {emotionList.map((option) => (
                  <button
                    key={option}
                    onClick={() => setSelectedEmotion(option)}
                    className={`flex-1 p-[10px] border rounded-lg ${
                      emotion === option ? "border-zinc-300" : "border-zinc-500"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-5 col-span-4 rounded-lg bg-zinc-500 bg-opacity-50">
            <p className="text-sm">Voice Preview</p>
            <div className="mt-5 h-28 rounded-lg p-3 bg-zinc-500">
              <div className="w-full h-full flex justify-center items-center bg-zinc-700">
                <div className="p-2 rounded-full border-2 border-dashed border-zinc-500 text-zinc-500">
                  <FaQuestion />
                </div>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              <button className="px-3 py-2 w-full border text-sm rounded-lg flex justify-center bg-black bg-opacity-30 items-center gap-3">
                <FaPlay />
                <span>Preview</span>
              </button>
              <button className="px-3 py-2 w-full border text-sm rounded-lg flex justify-center items-center gap-3">
                <FaDownload />
                <span>Export</span>
              </button>
            </div>
          </div>
        </div>
      </div>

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
    </div>
  );
};

export default Step3;
