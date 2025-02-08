import React from "react";
import BuildingImg from 'assets/icons/Building.svg'
import ItemsImg from 'assets/images/Items.png'
import Link from "next/link";
import Image from "next/image";

const properties = [
    {
        name: 'Short mohawk',
        to: '##',
        img: BuildingImg,
    },
    {
        name: 'Cowboy hat',
        to: '##',
        img: BuildingImg,
    },
    {
        name: 'Bowler',
        to: '##',
        img: BuildingImg,
    },
    {
        name: 'Faux hawk',
        to: '##',
        img: BuildingImg,
    },
]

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
            {/* Properties */}
            <div className="flex items-center p-3 border-b-2 border-light-black-01 dark:border-dark-black-01 ">
                <div className="flex items-center">
                    <p className="font-medium text-grey flex">
                        Properties
                    </p>
                </div>
            </div>
            {properties?.map((item, index) => {
                return (
                    <Link
                        key={index}
                        href={item?.to}
                        className="p-2 flex items-center justify-between transition duration-150 ease-in-out hover:bg-light-black-01 dark:hover:bg-dark-black-01"
                    >
                        <div className="flex items-center">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center">
                                <Image src={item?.img} alt="building" className="rounded w-6 h-6" />
                            </div>
                            <div className="ml-2 w-36">
                                <p className="flex">
                                    <span className="text-sm text-grey">Hat</span>
                                    <span className="truncate text-sm font-medium dark:text-white-light ml-2">
                                        {item?.name}
                                    </span>
                                </p>
                            </div>
                        </div>
                    </Link>
                )
            })}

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