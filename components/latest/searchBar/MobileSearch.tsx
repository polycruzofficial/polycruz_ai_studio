import { Dialog, Transition } from "@headlessui/react";
import SearchPopover from "components/latest/searchPopover/SearchPopover";
import SearchPopupContent from "components/latest/searchPopupContent/SearchPopupContent";
import { Dispatch, FC, Fragment, RefObject, SetStateAction } from "react";
import SearchBar from "./SearchBar";

type MobileSearchProps = {
  isSearchOpen: boolean;
  setIsSearchOpen: Dispatch<SetStateAction<boolean>>;
  inputRef: RefObject<HTMLInputElement>;
  search: any;
  setSearch: any;
  data: any;
};

const MobileSearch: FC<MobileSearchProps> = ({
  isSearchOpen,
  setIsSearchOpen,
  inputRef,
  search,
  setSearch,
  data,
}) => {
  const closeModal = () => {
    setIsSearchOpen(false);
  };

  return (
    <Transition appear show={isSearchOpen} as={Fragment}>
      <Dialog
        as="div"
        className="fixed inset-0 z-50 overflow-y-auto backdrop-blur-md bg-black/30 xl:hidden"
        onClose={() => closeModal()}
      >
        <div className="flex justify-center px-2 text-center">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black opacity-30" />
          </Transition.Child>

          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <div className="relative mt-16 px-5 xs:px-10">
              <SearchPopover
                data={data}
                PopupContent={SearchPopupContent}
                position="middle"
                inputRef={inputRef}
              >
                <SearchBar
                  className="bg-white dark:bg-dark-secondary-dark w-screen max-w-[22rem]"
                  placeholder={"Search by collection, NFT, and user"}
                  inputRef={inputRef}
                  hasSplash
                  search={search}
                  setSearch={setSearch}
                />
              </SearchPopover>
            </div>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
};

export default MobileSearch;
