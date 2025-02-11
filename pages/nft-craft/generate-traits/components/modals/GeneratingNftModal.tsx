import Image from "next/image";
import { FC, useEffect, useState } from "react";
import { IoMdClose } from "react-icons/io";

interface GeneratingNftCraftModalProps {
  show: boolean;
  onClose: () => void;
  setIsGeneratedNftCraft: (isGeneratedNftCraft: boolean) => void;
}

const GeneratingNftCraftModal: FC<GeneratingNftCraftModalProps> = ({
  show,
  onClose,
  setIsGeneratedNftCraft,
}) => {
  const [nftCraftGenerationProgress, setNftCraftGenerationProgress] =
    useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      
      setNftCraftGenerationProgress((prev) => {
        const newValue = prev + 1
        if (newValue > 100) {
            clearInterval(intervalId);
            setIsGeneratedNftCraft(true);
            onClose();
            return 0;
          } else {
            return newValue;
          }
      });
    }, 20);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <>
      {show ? (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="max-w-[500px] max-h-[227px] w-full h-full p-[50px] rounded-lg text-center bg-light-blue">
            <p className="text-[26px] font-semibold">Generating NFTcraft...</p>
            <p className="mt-3 leading-6 text-grey">
              Ai generation can take a while for large collections. you can
              always come back later
            </p>
            <div className="mt-5 h-[5px] rounded-full overflow-hidden bg-[#2f2f2f]">
              <div
                className="h-full bg-primary-light transition-all duration-100"
                style={{ width: `${nftCraftGenerationProgress}%` }}
              ></div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};

export default GeneratingNftCraftModal;
