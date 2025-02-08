import Link from "next/link";
import Image from "next/image";
import { FormEvent, useState } from "react";
import { usePathname } from "next/navigation";
import Layout from "components/ui/Layout";
import PresetSelect from "./components/PresetSelect";
import DragAndDrop from "components/ui/DragAndDrop";
import { FaCheck } from "react-icons/fa";
import { PiMagicWand } from "react-icons/pi";
import { MdOutlineCloudUpload } from "react-icons/md";

const promptImages = new Array(6).fill(1);

const Home = () => {
  const pathname = usePathname();
  const [isPromptImagesGenerated, setIsPromptImagesGenerated] = useState(false);

  const handleCreate = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsPromptImagesGenerated(true);
  };

  return (
    <Layout>
      <div className="px-[30px] flex-1 flex justify-center items-center gap-10">
        <div className="max-w-[657px] w-full p-5 border rounded-xl border-black01">
          <p className="text-[22px] text-white">
            Generate a collection of NFTCraft
          </p>

          <form onSubmit={handleCreate} className="mt-3">
            <PresetSelect />

            <div className="mt-3 flex flex-col">
              <label className="font-medium">Prompt:</label>
              <textarea
                className="mt-3 p-3 border rounded-md text-sm border-black01 bg-transparent text-white placeholder:text-grey"
                placeholder="Describe the image you want to generate"
              />
            </div>

            <p className="mt-5 text-center text-sm">OR</p>

            <div className="mt-3 flex flex-col">
              <label className="mb-3 font-medium">Reference Image:</label>
              <DragAndDrop>
                <div className="py-5 flex flex-col justify-center items-center">
                  <MdOutlineCloudUpload className="w-10 h-10 text-grey" />
                  <p className="mt-1 text-sm font-medium">
                    Drag and drop or Browse
                  </p>
                  <p className="mt-2 text-xs text-grey">
                    Support all image formats
                  </p>
                </div>
              </DragAndDrop>
            </div>

            <button
              disabled={isPromptImagesGenerated}
              className={`w-full mt-10 px-6 py-3 flex items-center justify-center gap-2 rounded-xl text-sm font-medium ${
                isPromptImagesGenerated
                  ? "bg-grey"
                  : "bg-primary-light text-black hover:bg-blue-600 hover:text-white"
              }`}
            >
              <PiMagicWand className="w-6 h-6" />
              <span>Create</span>
            </button>
          </form>
        </div>

        {isPromptImagesGenerated && (
          <div className="flex-1 max-w-[657px]">
            <p className="text-lg font-medium">Select your base model</p>
            <div className="mt-3 grid grid-cols-12 gap-3">
              {promptImages.map((item, index) => (
                <div
                  key={index}
                  className="max-w-[300px] max-h-[300px] relative w-full h-full flex justify-center items-center col-span-4 border-[3px] rounded-xl cursor-pointer group border-transparent hover:border-dark-primary-light"
                >
                  <Image
                    src="https://picsum.photos/200"
                    alt=""
                    width={100}
                    height={100}
                    className="w-full h-full object-fill rounded-lg"
                  />
                  <div className="w-7 h-7 absolute top-1 right-1 hidden justify-center items-center rounded-full border border-blackLight border-opacity-50 bg-primary-light group-hover:flex">
                    <FaCheck className="w-4 h-3 text-light-blue" />
                  </div>
                </div>
              ))}
            </div>
            <Link
              href={`${pathname}/generate-traits`}
              className="w-full block mt-10 px-6 py-3 rounded-xl text-sm font-medium text-center text-black bg-primary-light hover:bg-blue-600 hover:text-white"
            >
              Select Avatar & Generate Metadata
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Home;
