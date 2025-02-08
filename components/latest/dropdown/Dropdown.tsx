import { Fragment, useEffect, useRef, ReactNode, FC } from "react";
import { Menu, Transition } from "@headlessui/react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/20/solid";

interface DropdownProps {
    children: ReactNode;
    MenuButton: ReactNode;
    MenuButtonClass?: string;
    isOpen?: boolean;
    setIsOpen: (isOpen: boolean) => void;
    showOpenCloseIcon?: boolean;
    alignment?: string;
}

const Dropdown: FC<DropdownProps> = ({
    children,
    MenuButton,
    MenuButtonClass = "",
    isOpen,
    setIsOpen,
    showOpenCloseIcon,
    alignment,
}) => {
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown if user clicks outside of the dropdown
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [dropdownRef, setIsOpen]);

    return (
        <Menu
            as="div"
            className="w-auto relative inline-block gap-2 font-sans-serif rounded-md border border-light-black-01 dark:border-dark-black-01 dark:bg-dark-black-light bg-white-light"
            ref={dropdownRef}
        >
            <Menu.Button
                onClick={() => setIsOpen(!isOpen)}
                className={`${MenuButtonClass} flex w-full justify-between items-center rounded-md bg-opacity-20 px-2 sm:px-4 py-2 text-sm font-normal gap-2 
                    hover:bg-opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-opacity-75`}
            >
                {MenuButton}
                {showOpenCloseIcon && (isOpen ? <ChevronUpIcon className="-mr-1 h-5 w-5 text-dark-primary-light hover:text-violet-100" aria-hidden="true" /> : <ChevronDownIcon className="-mr-1 h-5 w-5 text-grey" aria-hidden="true" />)}
            </Menu.Button>
            <Transition
                show={isOpen}
                as={Fragment}
                enter="transition ease-out duration-100"
                enterFrom="transform opacity-0 scale-95"
                enterTo="transform opacity-100 scale-100"
                leave="transition ease-in duration-75"
                leaveFrom="transform opacity-100 scale-100"
                leaveTo="transform opacity-0 scale-95"
            >
                <Menu.Items
                    className={`z-30 absolute mt-2 w-max origin-top-right divide-y focus:outline-none border shadow-lg rounded-md ${alignment} 
                            divide-gray-100 dark:bg-dark-secondary-dark bg-white-light ring-black border-light-black-01 dark:border-dark-black-01`}
                >
                    {children}
                </Menu.Items>
            </Transition>
        </Menu>
    );
};

export default Dropdown;
