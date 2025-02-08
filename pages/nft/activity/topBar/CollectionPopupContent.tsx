import React from "react";
import BuildingImg from 'assets/icons/Building.svg'
import ItemsImg from 'assets/images/Items.png'
import Link from "next/link";
import Image from "next/image";

const Items = [
    {
        name: '# 4457',
        to: '##',
        img: ItemsImg,
    },
    {
        name: '# 4457',
        to: '##',
        img: ItemsImg,
    },
    {
        name: '# 4457',
        to: '##',
        img: ItemsImg,
    },
    {
        name: '# 4457',
        to: '##',
        img: ItemsImg,
    },
]

const CollectionPopupContent = () => {

    return (
        <div className="flex flex-col">
            {/* Items */}
            <div className="flex items-center mt-0 p-3 border-b-2 border-light-black-01 dark:border-dark-black-01">
                <div className="flex items-center">
                    <p className="font-medium text-grey flex">
                        Items
                    </p>
                </div>
            </div>
            {Items?.map((item, index) => (
                <Link
                    key={index}
                    href={item?.to}
                    className="p-2 flex items-center justify-between transition duration-150 ease-in-out hover:bg-light-black-01 dark:hover:bg-dark-black-01"
                >
                    <div className="flex items-center">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center">
                            <Image src={item?.img} alt="item" className="rounded w-9 h-9" />
                        </div>
                        <div className="ml-2 w-36">
                            <p className="flex">
                                <span className="truncate text-sm font-medium dark:text-white-light">
                                    {item?.name}
                                </span>
                            </p>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    )
}

export default CollectionPopupContent;