import { useState } from "react";
import Select from "../../../components/ui/Select";
import { WiStars } from "react-icons/wi";

const tabs = ["Voice to Music", "Text To Music"];

const MusicGeneration = () => {
  const [activeTab, setActiveTab] = useState(tabs[1]);

  return (
    <div className="max-w-[447px] w-full p-5 flex-shrink-0 flex flex-col rounded-[20px] overflow-auto bg-blackLight">
      <div className="flex-shrink-0">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-[14px] py-1 text-sm rounded-full  text-grey ${
              activeTab === tab ? "bg-primary10" : "bg-transparent"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto">
        {activeTab === tabs[1] && <VoiceToMusicTabContent />}
      </div>
    </div>
  );
};

const VoiceToMusicTabContent = () => {
  const [selectedSpeed, setSelectedSpeed] = useState("0.5x");
  const [selectedType, setSelectedType] = useState("Robot");

  return (
    <div className="flex-1">
      <div className="mt-3 flex flex-col">
        <label className="font-medium text-grey">Your Text</label>
        <textarea
          className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
          placeholder="Describe the image you want to generate"
        />
        <p className="mt-1 text-sm text-right text-black01">0/300</p>
      </div>

      <div className="mt-3 flex flex-col">
        <label className="font-medium text-grey">Music Type</label>
        <Select
          options={[
            { value: "lofi", label: "Lofi" },
            { value: "hip hop", label: "Hip Hop" },
            { value: "rock", label: "Rock" },
            { value: "zen", label: "Zen" },
            { value: "classics", label: "Classics" },
            { value: "bollywood", label: "Bollywood" },
          ]}
          onChange={() => {}}
          className="w-full"
        />
      </div>

      <div className="mt-3 flex flex-col">
        <label className="font-medium text-grey">Languages</label>
        <Select
          options={[
            { value: "english", label: "English" },
            { value: "gujarati", label: "Gujarati" },
            { value: "hindi", label: "Hindi" },
            { value: "french", label: "French" },
            { value: "italian", label: "Italian" },
          ]}
          onChange={() => {}}
          className="w-full"
        />
      </div>

      <div className="mt-3 flex flex-col">
        <label className="font-medium text-grey">Audio Speed</label>
        <div className="mt-3 space-x-2">
          {["0.5x", "1x", "2x"].map((option) => (
            <button
              key={option}
              onClick={() => setSelectedSpeed(option)}
              className={`w-[50px] p-[10px] border rounded ${
                selectedSpeed === option
                  ? "bg-opacity-20 bg-dark-primary-dark-01 border-light-primary-light-100"
                  : "border-black01 bg-blackLight"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-3 flex flex-col">
        <label className="font-medium text-grey">Audio Type</label>
        <div className="mt-3 flex gap-x-2">
          {[
            { value: "Robot", icon: "🤖" },
            { value: "Women", icon: "👩" },
            { value: "Men", icon: "🧒" },
          ].map((option, index) => (
            <div className="flex flex-col items-center gap-1">
              <button
                key={index}
                onClick={() => setSelectedType(option.value)}
                className={`w-[50px] p-[10px] border rounded ${
                  selectedType === option.value
                    ? "bg-opacity-20 bg-dark-primary-dark-01 border-light-primary-light-100"
                    : "border-black01 bg-blackLight"
                }`}
              >
                {option.icon}
              </button>
              <span className="text-xs text-primary-light">{option.value}</span>
            </div>
          ))}
        </div>
      </div>

      <button className="mt-3 px-6 py-3 w-full flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary text-white">
        <WiStars size={24} />
        <span>Generate Now</span>
      </button>
    </div>
  );
};

export default MusicGeneration;
