import Image from "next/image";
import React, { useEffect, useState } from "react";
import Layout from "components/ui/Layout";
import banner1 from "assets/images/banner1.jpeg";
import banner2 from "assets/images/banner1.jpeg";
import banner3 from "assets/images/banner1.jpeg";
import VideoComponent from "./cinematic/components/steps/VideoComponent";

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

const TopSlider = () => {
  const bannerImages = [banner1, banner2, banner3];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === bannerImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{ height: "200px", width: "100%" }}
      className="relative rounded-xl flex justify-between items-center overflow-hidden"
    >
      <Image
        src={bannerImages[currentImageIndex]}
        alt="Banner Background"
        className="absolute top-0 left-0 w-full h-full object-fill transition-opacity duration-500"
        width={1392}
        height={189}
      />
    </div>
  );
};

const Video = () => {
  const [step, setStep] = useState(1);

  return (
    <Layout>
      <div className="flex-1 p-[30px] overflow-auto">
        <TopSlider />
        <Discover />
      </div>
    </Layout>
  );
};

export default Video;
