import React, { Dispatch, SetStateAction, useState } from "react";
import { DownloadCloud, Share } from "lucide-react";
import { FaRegImage } from "react-icons/fa";
import VideoComponent from "./VideoComponent";
import TextToImagePromptModal from "../modals/TextToImagePromptModal";

const generationCards = [
  {
    label: "Image to Video",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit, dolorum.",
  },
  {
    label: "Text to Video",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit, dolorum.",
  },
  {
    label: "AI Story Creator",
    description:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit, dolorum.",
  },
];

const recentProducts = [
  "Product Showcase",
  "Story Animation",
  "Social Media AD",
];

const Step1: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ currentStep, setCurrentStep }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="flex-1 p-[30px] space-y-10 overflow-auto">
        <div className="space-y-5">
          <h1 className="text-lg font-medium">Choose Generation Method</h1>

          <div className="grid grid-cols-3 gap-5">
            {generationCards.map((item, index) => (
              <div
                key={index}
                className="p-5 border rounded-lg border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <FaRegImage size={32} />
                  <h2 className="font-medium">{item.label}</h2>
                </div>
                <p className="mt-3 text-sm">{item.description}</p>
                <button
                  onClick={() => setIsOpen(true)}
                  disabled={index === 0}
                  className="mt-5 px-5 py-2 w-full border rounded-lg text-black border-slate-700 bg-slate-300"
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <h1 className="text-lg font-medium">Recent Projects</h1>

          <div className="grid grid-cols-3 gap-5">
            {recentProducts.map((item, index) => (
              <div>
                <VideoComponent key={index} isVisible={false}>
                  <div className="px-3 py-5 flex justify-between items-center w-full text-white bg-[#1c1c1c] rounded-b-md">
                    <p className="text-sm font-medium">{item}</p>
                    <div className="flex-shrink-0 flex items-center gap-2">
                      <button className="w-5 h-5 rounded-lg flex-shrink-0">
                        <DownloadCloud size={16} />
                      </button>
                      <button className="w-5 h-5 rounded-lg flex-shrink-0">
                        <Share size={16} />
                      </button>
                    </div>
                  </div>
                </VideoComponent>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isOpen && (
        <TextToImagePromptModal
          onClose={() => setIsOpen(false)}
          setCurrentStep={setCurrentStep}
        />
      )}
    </>
  );
};

export default Step1;
