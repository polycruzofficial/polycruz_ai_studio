import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { DownloadCloud, Share } from "lucide-react";
import Layout from "components/ui/Layout";
import banner1 from "assets/images/banner1.jpeg";
import banner2 from "assets/images/banner1.jpeg";
import banner3 from "assets/images/banner1.jpeg";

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
