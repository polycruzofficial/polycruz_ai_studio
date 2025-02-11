import Image from "next/image";
import { FC } from "react";
import { IoMdClose } from "react-icons/io";

interface ImagePreviewModalProps {
  show: boolean;
  onClose: () => void;
}

const ImagePreviewModal: FC<ImagePreviewModalProps> = ({ show, onClose }) => {
  return (
    <>
      {show ? (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="relative max-w-[738px] max-h-[738px] w-full h-full rounded-[40px]">
            <button
              onClick={onClose}
              className="px-3 py-1 absolute top-5 right-5 flex justify-center items-center gap-2 text-sm rounded-full bg-opacity-50 text-white bg-light-gray"
            >
              <IoMdClose size={18} />
              <span>Close</span>
            </button>

            <Image
              src="https://picsum.photos/200"
              alt=""
              width={100}
              height={100}
              className="w-full h-full rounded-[40px] object-cover"
            />
          </div>
        </div>
      ) : null}
    </>
  );
};

export default ImagePreviewModal;
