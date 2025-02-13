import Image from "next/image";
import { useState } from "react";
import Layout from "components/ui/Layout";
import TraitValue from "./components/TraitValue";
import ImagePreviewModal from "./components/modals/ImagePriviewModal";
import GeneratingNftCraftModal from "./components/modals/GeneratingNftModal";
import MetadataModal from "./components/modals/MetadataModal";
import { SlGlobe } from "react-icons/sl";
import { FaDiscord } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { PiMagicWand } from "react-icons/pi";
import { FaPlus, FaTelegram } from "react-icons/fa";
import { BsArrowsAngleExpand } from "react-icons/bs";
import { CiMenuKebab, CiShare1 } from "react-icons/ci";
import { AiOutlineExport } from "react-icons/ai";

interface ITraitValue {
  value: string;
  rarity: string;
  prompt: string;
}

const traitValueObj: ITraitValue = { value: "", rarity: "", prompt: "" };

const GenerateTraits = () => {
  const [traits, setTraits] = useState([[traitValueObj]]);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [isGeneratingNftCraft, setIsGeneratingNftCraft] = useState(false);
  const [isGeneratedNftCraft, setIsGeneratedNftCraft] = useState(false);
  const [isMetadataModalOpen, setIsMetadataModalOpen] = useState(false);

  const handleAddTraitValue = (parentIndex: number) => {
    setTraits((prevTraits) =>
      prevTraits.map((traitGroup, index) =>
        index === parentIndex ? [...traitGroup, traitValueObj] : traitGroup
      )
    );
  };

  const handleRemoveTraitValue = (index: number, parentIndex: number) => {
    setTraits((prevTraits) =>
      prevTraits.map((traitGroup, pIndex) =>
        pIndex === parentIndex
          ? traitGroup.filter((_, i) => i !== index)
          : traitGroup
      )
    );
  };

  const handleTraitValueChange = (
    index: number,
    parentIndex: number,
    key: string,
    value: string
  ) => {
    setTraits((prevTraits) =>
      prevTraits.map((traitGroup, pIndex) =>
        pIndex === parentIndex
          ? traitGroup.map((trait, i) =>
              i === index ? { ...trait, [key]: value } : trait
            )
          : traitGroup
      )
    );
  };

  return (
    <>
      <Layout>
        <div className="flex-1 flex overflow-auto">
          {!isGeneratedNftCraft ? (
            <div className="flex-1 px-7 py-14">
              <p className="text-lg font-medium">Auto Generate Traits</p>

              {traits.map((trait, index) => (
                <TraitValue
                  key={index}
                  parentIndex={index}
                  traitValues={trait}
                  handleAddTraitValue={handleAddTraitValue}
                  handleRemoveTraitValue={handleRemoveTraitValue}
                  handleTraitValueChange={handleTraitValueChange}
                />
              ))}

              <button
                onClick={() => setTraits([...traits, [traitValueObj]])}
                className="mt-5 px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary-light text-black hover:bg-blue-600 hover:text-white"
              >
                <FaPlus />
                <span>New Trait</span>
              </button>
            </div>
          ) : (
            <div className="flex-1 px-7 py-4 flex flex-col gap-5 overflow-auto">
              <div className="flex justify-between items-center">
                <p className="text-[26px] font-semibold">Preview Images</p>
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsGeneratedNftCraft(false)}
                    className="px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary-light text-black hover:bg-blue-600 hover:text-white"
                  >
                    <span>Back</span>
                  </button>
                </div>
              </div>

              <div className="flex-1 grid grid-cols-10 gap-5 overflow-auto">
                {new Array(30).fill(1).map((_, index) => (
                  <div onClick={() => setIsMetadataModalOpen(true)} className="col-span-2">
                    <div
                      key={index}
                      className="max-w-[300px] max-h-[300px] relative w-full min-h-full rounded-[10px] group overflow-hidden"
                    >
                      <Image
                        src="https://picsum.photos/200"
                        alt=""
                        width={100}
                        height={100}
                        className="w-full h-full rounded-[10px] transition-transform duration-300 ease-in-out hover:scale-110"
                      />
                      <button className="w-8 h-8 hidden absolute top-1 right-1 group-hover:flex justify-center items-center rounded-full bg-opacity-80 bg-light-gray">
                        <CiMenuKebab className="w-4 h-3 text-white" />
                      </button>
                    </div>
                  </div>
                ))}

                <MetadataModal show={isMetadataModalOpen} onClose={() => setIsMetadataModalOpen(false)} />
              </div>

              <button className="px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary-light text-black hover:bg-blue-600 hover:text-white">
                <AiOutlineExport className="w-4 h-4" />
                <span>Export</span>
              </button>
            </div>
          )}

          {!isGeneratedNftCraft ? (
            <div className="px-4 py-5 max-w-[312px] w-full flex flex-col border-l border-l-black01 bg-light-blue">
              <div className="flex-1">
                <div className="max-w-[300px] max-h-[300px] relative w-full h-full rounded-[10px]">
                  <Image
                    src="https://picsum.photos/200"
                    alt=""
                    width={100}
                    height={100}
                    className="max-w-[280px] max-h-[280px] w-full h-full rounded-[10px]"
                  />
                  <button
                    onClick={() => setIsPreviewOpen(true)}
                    className="w-7 h-7 absolute top-1 right-1 flex justify-center items-center rounded-lg bg-light-gray"
                  >
                    <BsArrowsAngleExpand className="w-4 h-3 text-white" />
                  </button>
                </div>

                <div className="flex flex-col gap-5">
                  <p>How many Images?</p>
                  <RangePicker />
                  <button
                    onClick={() => {
                      setIsGeneratingNftCraft(true);
                      setIsGeneratedNftCraft(false);
                    }}
                    className="px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary-light text-black hover:bg-blue-600 hover:text-white"
                  >
                    Generate NFT
                  </button>
                </div>
              </div>

              <div className="text-center">
                <p className="font-medium">Select your generat Post</p>
                <p className="mt-1 text-xs text-grey">
                  Congrats! You have built the most amazing art in the world!
                </p>
                <button className="w-full mt-5 px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary-light text-black hover:bg-blue-600 hover:text-white">
                  <FaPlus />
                  <span>Manually Add Metadata</span>
                </button>
                <hr className="my-5 border-black01" />
                <div className="flex justify-center gap-5 text-2xl">
                  <FaTwitter />
                  <FaDiscord />
                  <SlGlobe />
                  <FaTelegram />
                </div>
              </div>
            </div>
          ) : (
            <div className="px-4 py-5 max-w-[312px] w-full flex items-center border-l border-l-black01 bg-light-blue">
              <div className="text-center">
                <p className="font-medium">Congratulations</p>
                <p className="mt-1 text-xs text-grey">
                  Congrats! You have built the most amazing NFT art in the
                  world!
                </p>
                <button className="w-full mt-5 px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-black text-white hover:bg-blue-600">
                  <CiShare1 className="w-5 h-5" />
                  <span>Export your Assets</span>
                </button>
                <button className="w-full mt-5 px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium bg-primary-light text-black hover:bg-blue-600 hover:text-white">
                  <PiMagicWand className="w-5 h-5" />
                  <span>Create New NFTs</span>
                </button>
                <hr className="my-5 border-black01" />
                <div className="flex justify-center gap-5 text-2xl">
                  <FaTwitter />
                  <FaDiscord />
                  <SlGlobe />
                  <FaTelegram />
                </div>
              </div>
            </div>
          )}
        </div>
      </Layout>

      <ImagePreviewModal
        show={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
      />

      {isGeneratingNftCraft && (
        <GeneratingNftCraftModal
          show={isGeneratingNftCraft}
          onClose={() => setIsGeneratingNftCraft(false)}
          setIsGeneratedNftCraft={setIsGeneratedNftCraft}
        />
      )}
    </>
  );
};

const RangePicker = () => {
  const [range, setRange] = useState("5");

  return (
    <div className="flex items-center gap-5">
      <input
        type="range"
        min={0}
        max={20000}
        value={range}
        onChange={(e) => setRange(e.target.value)}
        className="flex-1 max-w-[200px]"
      />
      <span className="flex-shrink-0 px-5 py-2 border rounded-sm bg-opacity-80 border-black01 bg-light-gray">
        {range}
      </span>
    </div>
  );
};

export default GenerateTraits;
