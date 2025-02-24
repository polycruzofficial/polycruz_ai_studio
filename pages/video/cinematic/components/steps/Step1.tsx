import { useRouter } from "next/router";
import React, { Dispatch, SetStateAction, useRef, useState } from "react";
import { FaEthereum } from "react-icons/fa";
import { DownloadCloud, Share } from "lucide-react";

const tabs = ["Text To Video", "Image to Video"];

const GenerateVideo = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(tabs[1]);

  return (
    <div className="p-[10px] rounded-lg bg-light-blue">
      <div className="space-x-5">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-4 text-sm border-b-2 ${
              activeTab === tab
                ? "text-white border-b-primary-light"
                : "border-b-transparent text-grey"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      {activeTab === tabs[0] && (
        <textarea
          className="mt-3 p-3 w-full border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
          placeholder="Describe the image you want to generate"
        />
      )}
      {activeTab === tabs[1] && (
        <>
          <label
            htmlFor="upload-image"
            className="w-full h-[100px] mt-3 flex justify-center items-center border rounded-[6px] text-sm font-medium cursor-pointer bg-blackLight border-primary-light"
          >
            Upload Image to Generate(JPEG,PNG)
          </label>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            id="upload-image"
          />
        </>
      )}
      <div className="flex justify-end">
        <button
          onClick={() => router.push("/video/generate")}
          className="mt-3 px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary text-white"
        >
          <FaEthereum size={16} />
          <span>Generate</span>
        </button>
      </div>
    </div>
  );
};

const discoverTabs = ["Discover", "My Videos"];

const Discover = () => {
  const [activeTab, setActiveTab] = useState(discoverTabs[1]);

  return (
    <div className="mt-5">
      <div className="space-x-5">
        {discoverTabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-4 text-sm border-b-2 ${
              activeTab === tab
                ? "text-white border-b-primary-light"
                : "border-b-transparent text-grey"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <Gallery />
    </div>
  );
};

const VideoComponent = () => {
  const videoRef = useRef<any>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play();
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full rounded-lg relative group hover:rounded-b-none"
    >
      <video
        muted
        playsInline
        ref={videoRef}
        src="/videos/2.mp4"
        className="w-full h-full object-cover rounded-t-md"
      ></video>

      <div className="absolute z-10 hidden px-3 py-5 top-full w-full text-white bg-[#1c1c1c] rounded-b-md group-hover:block">
        <div className="flex items-center gap-3">
          <button className="py-1 flex-1 rounded-lg bg-stone-700">
            Generate
          </button>
          <div className="flex-shrink-0 flex items-center gap-2">
            <button className="w-5 h-5 rounded-lg flex-shrink-0">
              <DownloadCloud size={16} />
            </button>
            <button className="w-5 h-5 rounded-lg flex-shrink-0">
              <Share size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

function Gallery() {
  return (
    <>
      <div className="mt-5 grid grid-cols-4 grid-rows-12 gap-3">
        <div className="row-span-12 rounded-lg">
          <VideoComponent />
        </div>
        <div className="row-span-6 rounded-lg">
          <VideoComponent />
        </div>
        <div className="row-span-12 rounded-lg">
          <VideoComponent />
        </div>
        <div className="row-span-6 rounded-lg">
          <VideoComponent />
        </div>

        <div className="row-span-12 rounded-lg">
          <VideoComponent />
        </div>
        <div className="row-span-12 rounded-lg">
          <VideoComponent />
        </div>

        <div className="row-span-6 rounded-lg">
          <VideoComponent />
        </div>
        <div className="row-span-12 rounded-lg">
          <VideoComponent />
        </div>
      </div>
    </>
  );
}

const Step1: React.FC<{
  currentStep: number;
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ currentStep, setCurrentStep }) => {
  return (
    <>
      <div className="flex-1 p-[30px] overflow-auto">
        <GenerateVideo />
        <Discover />
      </div>
    </>
  );
};

export default Step1;
