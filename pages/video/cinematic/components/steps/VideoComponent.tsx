import React, { PropsWithChildren, useRef } from "react";
import { DownloadCloud, Share } from "lucide-react";

interface VideoComponentProps extends PropsWithChildren {
  isVisible?: boolean;
}

const VideoComponent: React.FC<VideoComponentProps> = ({
  isVisible = true,
  children,
}) => {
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

      <div
        className={`absolute z-10 hidden px-3 py-5 top-full w-full text-white bg-[#1c1c1c] rounded-b-md ${
          isVisible ? "group-hover:block" : ""
        }`}
      >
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

      {!isVisible && children}
    </div>
  );
};

export default VideoComponent;
