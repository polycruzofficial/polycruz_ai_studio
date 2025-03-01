import React, { Dispatch, SetStateAction, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { FaMicrophone, FaMusic, FaVolumeHigh } from "react-icons/fa6";

const AudioNFT = () => {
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

  const [selectedAudioNft, setSelectedAudioNft] = useState(
    audioNftList[0].label
  );

  return (
    <div>
      <div className="mt-8 grid grid-cols-3 gap-5">
        {audioNftList.map((item, index) => (
          <div
            key={index}
            onClick={() => setSelectedAudioNft(item.label)}
            className={`hover:border-white p-5 flex flex-col items-center border gap-3 text-center rounded-lg cursor-pointer ${
              selectedAudioNft === item.label
                ? "border-white"
                : "border-slate-700"
            }`}
          >
            <item.Icon size={32} />
            <h2 className="font-semibold">{item.label}</h2>
            <p className="text-xs">{item.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const Step2: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  return (
    <div className="flex-1 p-5 space-y-10 overflow-auto">
      <AudioNFT />

      <div className="mt-10 flex justify-between">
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

export default Step2;
