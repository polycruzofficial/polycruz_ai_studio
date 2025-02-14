import Image from "next/image";
import { useEffect, useState } from "react";
import { CiMenuKebab } from "react-icons/ci";
import { MdPlaylistAdd, MdDelete } from "react-icons/md";
import { FaLink, FaRegHeart, FaDownload } from "react-icons/fa";

const tabs = ["My Music", "Playlist", "My Favorite"];

const MusicSection = () => {
  const [activeTab, setActiveTab] = useState(tabs[1]);

  return (
    <div className="flex-1 flex flex-col overflow-auto">
      <div className="flex-shrink-0 space-x-5">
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

      <div className="mt-5 flex-1 space-y-3 overflow-auto">
        {activeTab === tabs[0] && <MyMusic />}
        {activeTab === tabs[1] && <MyMusic />}
        {activeTab === tabs[2] && <MyMusic />}
      </div>
    </div>
  );
};

export default MusicSection;

const MyMusic = () => {
  return (
    <>
      {new Array(5).fill(1).map((item, index) => (
        <div
          key={index}
          className="p-[10px] flex items-center gap-3 rounded-[6px] bg-blackLight"
        >
          <div className="w-[50px] h-[50px] rounded-[2px] flex-shrink-0">
            <Image
              src="https://picsum.photos/200"
              alt=""
              width={100}
              height={100}
              className="w-full h-full object-fill rounded-lg"
            />
          </div>

          <div className="flex-1 flex flex-col gap-1">
            <p className="font-medium text-white-light">
              Text to Music Generated
            </p>
            <div className="text-sm space-x-10 text-grey">
              <span>Languages : English</span>
              <span>Music Type : Lo Fi</span>
            </div>
          </div>

          <div className="flex-shrink-0 flex items-center gap-3 text-xl">
            <FaLink />
            <FaRegHeart />
            <Menu />
          </div>
        </div>
      ))}
    </>
  );
};

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: any) => {
      if (!event.target.closest(".menu-container")) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative">
      <CiMenuKebab
        onClick={() => setIsOpen(!isOpen)}
        className="rounded-lg cursor-pointer hover:bg-[#1C1C1C] focus:bg-[#A49BFF33]"
      />

      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 bg-[#141416] border border-[#353945] rounded-lg shadow-lg">
          <ul className="text-sm text-white">
            <li className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-[#1C1C1C]">
              <MdPlaylistAdd className="text-lg" /> Add to Playlist
            </li>
            <li className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-[#1C1C1C]">
              <FaDownload className="text-lg" /> Download
            </li>
            <li className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-[#1C1C1C] text-red-400">
              <MdDelete className="text-lg" /> Delete
            </li>
          </ul>
        </div>
      )}
    </div>
  );
};
