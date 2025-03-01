import React, { Dispatch, SetStateAction } from "react";
import {
  FaImages,
  FaInstagram,
  FaLink,
  FaPlay,
  FaTiktok,
  FaYoutube,
  FaRegFileVideo,
  FaDownload,
} from "react-icons/fa";

const Step7: React.FC<{
  setCurrentStep: Dispatch<SetStateAction<number>>;
}> = ({ setCurrentStep }) => {
  return (
    <div className="container mx-auto py-5 flex-1 flex flex-col overflow-auto">
      <div className="flex-1 overflow-auto space-y-5">
        <div className="p-5 space-y-4 border rounded-lg border-zinc-700 bg-gray-500 bg-opacity-50">
          <div className="flex justify-between">
            <p>Final Preview</p>
            <button className="p-3 flex items-center gap-3 rounded-lg text-sm bg-black bg-opacity-50">
              <FaPlay />
              <span>Preview</span>
            </button>
          </div>

          <div className="h-60 flex rounded-lg justify-center items-center bg-black">
            <button className="border-2 border-white p-3 rounded-full">
              <FaPlay />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 border border-zinc-500 rounded-lg">
              <p className="text-sm">Video Settings</p>
              <div className="mt-2 flex flex-col gap-2 text-xs font-semibold">
                <p>Resolution: 1920x1080</p>
                <p>Duration: 2:30</p>
                <p>Format: MP4</p>
              </div>
            </div>

            <div className="p-3 border border-zinc-500 rounded-lg">
              <p className="text-sm">Style</p>
              <div className="mt-2 flex flex-col gap-2 text-xs font-semibold">
                <p>Theme: Cinematic</p>
                <p>Effect: Dynamic Zoom</p>
                <p>Aspect Ratio: 16:9</p>
              </div>
            </div>

            <div className="p-3 border border-zinc-500 rounded-lg">
              <p className="text-sm">Audio</p>
              <div className="mt-2 flex flex-col gap-2 text-xs font-semibold">
                <p>Soundtrack: Ambient</p>
                <p>Voiceover: Enabled</p>
                <p>Language: English</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-5 border rounded-lg border-zinc-700 bg-gray-500 bg-opacity-50">
          <p className="text-2xl">Export Options</p>

          <div className="grid grid-cols-2 gap-7">
            <div className="space-y-4">
              <p>Download Options</p>
              <div className="space-y-3">
                <div className="p-3 rounded-lg flex justify-between items-center border border-zinc-500 text-sm font-medium">
                  <div className="flex items-center gap-5">
                    <FaRegFileVideo />
                    <span>MP4 - High Quality (1080p)</span>
                  </div>
                  <FaDownload />
                </div>

                <div className="p-3 rounded-lg flex justify-between items-center border border-zinc-500 text-sm font-medium">
                  <div className="flex items-center gap-5">
                    <FaRegFileVideo />
                    <span>MP4 - High Quality (720p)</span>
                  </div>
                  <FaDownload />
                </div>

                <div className="p-3 rounded-lg flex justify-between items-center border border-zinc-500 text-sm font-medium">
                  <div className="flex items-center gap-5">
                    <FaImages />
                    <span>GIF Format</span>
                  </div>
                  <FaDownload />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <p>Download Options</p>
              <div className="grid grid-cols-2 gap-3">
                <button className="py-2 flex justify-center items-center gap-3 border rounded-lg border-zinc-500">
                  <FaYoutube />
                  <span>YouTube</span>
                </button>

                <button className="py-2 flex justify-center items-center gap-3 border rounded-lg border-zinc-500">
                  <FaInstagram />
                  <span>Instagram</span>
                </button>

                <button className="py-2 flex justify-center items-center gap-3 border rounded-lg border-zinc-500">
                  <FaTiktok />
                  <span>TikTok</span>
                </button>

                <button className="py-2 flex justify-center items-center gap-3 border rounded-lg border-zinc-500">
                  <FaLink />
                  <span>Copy Link</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between">
        <button
          onClick={() => setCurrentStep((prev) => prev - 1)}
          className="px-6 py-2 border rounded-lg hover:bg-zinc-700 text-white"
        >
          <i className="fa-solid fa-arrow-left mr-2"></i>Back
        </button>
        <button className="px-6 py-2 border rounded-lg hover:bg-zinc-700 text-white">
          Continue<i className="fa-solid fa-arrow-right ml-2"></i>
        </button>
      </div>
    </div>
  );
};

export default Step7;
