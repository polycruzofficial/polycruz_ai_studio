import React, { Dispatch, SetStateAction, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import {
  FaMicrophone,
  FaMusic,
  FaQuestion,
  FaVolumeHigh,
} from "react-icons/fa6";

const AudioNFT: React.FC<{
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  const audioNftList = [
    {
      label: "Music NFT",
      description: "Generate unique AI music tracks across different genres",
      Icon: FaMusic,
    },
    {
      label: "Voiceover NFT",
      description: "Create AI powered voiceovers with customizable voices",
      Icon: FaMicrophone,
    },
    {
      label: "Sound Effect NFT",
      description: "Generate unique sound effects for various applications",
      Icon: FaVolumeHigh,
    },
  ];

  return (
    <div>
      <h1 className="text-lg font-medium">Create New Audio NFT</h1>
      <p className="mt-1 text-xs">
        Select the type of audio NFT you want to generate
      </p>
      <div className="mt-8 grid grid-cols-3 gap-5">
        {audioNftList.map((item, index) => (
          <div
            key={index}
            onClick={() => setCurrentStep((prev) => prev + 1)}
            className="p-5 border space-y-3 rounded-lg border-slate-700 cursor-pointer"
          >
            <item.Icon size={32} />
            <h2 className="font-semibold">{item.label}</h2>
            <p className="text-xs">{item.description}</p>
            <FaArrowRight />
          </div>
        ))}
      </div>
    </div>
  );
};

const RecentGenerations: React.FC<{
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  const recentGenerationList = [
    {
      label: "Synthwave Track #1",
      description: "Generated on Jan 15, 2025",
    },
    {
      label: "Voice Pack Alpha",
      description: "Generated on Jan 14, 2025",
    },
    {
      label: "UI Sound Effects",
      description: "Generated on Jan 13, 2025",
    },
  ];

  return (
    <div className="space-y-5">
      <h1 className="text-lg font-medium">Recent Generation</h1>

      <div className="grid grid-cols-3 gap-6 bg-gray-500 bg-opacity-50 rounded-lg border border-zinc-700">
        {recentGenerationList.map((item, index) => (
          <div
            onClick={() => setCurrentStep((prev) => prev + 1)}
            key={index}
            className="p-4 cursor-pointer space-y-3"
          >
            <div className="bg-zinc-500 h-24 rounded-lg flex items-center justify-center">
              <div className="border-2 border-white border-dotted rounded-full p-3">
                <FaQuestion />
              </div>
            </div>
            <div className="space-y-3">
              <p className="text-white text-sm font-medium">{item.label}</p>
              <p className="text-white text-xs">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Step1: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  return (
    <div className="flex-1 p-5 space-y-10 overflow-auto">
      <AudioNFT setCurrentStep={setCurrentStep} />
      <RecentGenerations setCurrentStep={setCurrentStep} />
    </div>
  );
};

export default Step1;
