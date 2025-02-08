import React, { useState } from "react";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import Info from "components/latest/info/Info";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import CustomTables from "components/ui/tables/CustomTables";
import ItemImg from "assets/images/Items.png";
import Image from "next/image";
import { TbSquareRoundedPlus } from "react-icons/tb";
import { IoCloseOutline } from "react-icons/io5";
import Backdrop from '@mui/material/Backdrop';
import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import Fade from '@mui/material/Fade';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { BackdropProps } from '@mui/material/Backdrop';

const backdropStyles: Partial<BackdropProps> = {
    style: {
        backgroundColor: '#6e81a0',
        opacity: 0.2,
    },
};

interface DropdownOption {
    label: string;
}

const OffersDropdownOptions: DropdownOption[] = [
    { label: "All Offers" },
    { label: "My Offers" },
];

const rowData = [
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
    {
        price: {
            value: "0.7096",
            img: ItemImg,
            price: "$354.29",
        },
        size: "1",
        bidders: "1",
        total: {
            value: "0.17",
            price: "$347.40",
        },
    },
];

const columns = [
    {
        label: `Price`,
        render: (row: any) => (
            <div
                className={`flex items-center gap-1`}
            >
                <div className="flex items-center gap-2">
                    <Image src={row?.price?.img} alt="building" className="rounded-full w-7 h-7" />
                    <div className="text-start">
                        <div className="flex justify-end items-center">
                            <p className="font-medium">{row?.price?.value}</p>
                            <EthIcon className="fill-grey w-3 h-3" />
                        </div>
                        <p className="text-xs font-medium text-light-grey">
                            {row?.price?.price}
                        </p>
                    </div>
                </div>
            </div>
        ),
    },
    {
        label: "Size",
        render: (row: any) => (
            <div className="flex flex-col justify-center items-center">
                <span>{row?.size}</span>
            </div>
        ),
    },
    {
        label: `Bidders`,
        render: (row: any) => (
            <div className="flex flex-col justify-center items-center">
                <span>{row?.bidders}</span>
            </div>
        ),
    },
    {
        label: `Total`,
        render: (row: any) => (
            <div className="flex flex-col justify-end items-end">
                <div className="flex justify-end items-center">
                    <p className="font-medium">{row?.total?.value}</p>
                    <EthIcon className="fill-grey w-3 h-3" />
                </div>
                <p className="text-xs font-medium text-light-grey">
                    {row?.total?.price}
                </p>
            </div>
        ),
    },
]

const OffersTab = () => {

    const [open, setOpen] = useState(false);
    const handleOpen = () => setOpen(true);
    const handleClose = () => setOpen(false);
    const [offersValue, setOffersValue] = useState(OffersDropdownOptions[0]?.label);

    return (
        <>
            <div className="flex mt-5 justify-between items-center">
                <span className="flex items-center gap-1 text-xl text-black dark:text-white">
                    All Collection Offers
                    <Info iconType="questionMark" height={5} weight={5} isTooltip={true} />
                </span>
                <Select
                    defaultValue={offersValue}
                    onValueChange={setOffersValue}
                >
                    <SelectTrigger className="bg-white dark:bg-dark-secondary-dark">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                        className="bg-white dark:bg-dark-secondary-dark"
                        align="end"  // "start" | "center" | "end"
                        alignOffset={0}
                    >
                        <SelectGroup>
                            {OffersDropdownOptions?.map((option, index) => (
                                <SelectItem value={option?.label} key={index}>
                                    {option?.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <div className="flex items-center">
                <span className="text-black dark:text-white">23.89</span>
                <EthIcon className="h-4 w-4 fill-grey" />
            </div>

            <CustomTables
                list={rowData}
                columns={columns}
                rowSize="large"
            />

            <div className="relative">
                <button
                    className="fixed right-10 bottom-5 p-4 flex items-center justify-center rounded-full w-fit bg-light-primary-light dark:bg-dark-primary-light"
                    onClick={handleOpen}
                >
                    <TbSquareRoundedPlus className="h-6 w-6 stroke-black" />
                </button>
                <Modal
                    aria-labelledby="transition-modal-title"
                    aria-describedby="transition-modal-description"
                    open={open}
                    onClose={handleClose}
                    closeAfterTransition
                    slots={{ backdrop: Backdrop }}
                    slotProps={{
                        backdrop: {
                            timeout: 500,
                            style: {
                                backgroundColor: '#6e81a0',
                                opacity: 0.2,
                            }
                        },
                    }}

                // BackdropProps={backdropStyles}
                >
                    <Fade in={open}>
                        <Box sx={{
                            position: 'absolute' as 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            minWidth: 400,
                            maxWidth: 500,
                            width: '90%',
                            boxShadow: 24,
                            p: 2,
                        }}
                            className="rounded-2xl bg-light-black-light dark:bg-dark-black-light"
                        >
                            <Box className="flex w-full items-center justify-end">
                                <button onClick={handleClose} className="rounded-full p-0.5 border border-grey dark:bg-secondary-dark bg-white">
                                    <IoCloseOutline className="h-5 w-5 stroke-grey" />
                                </button>
                            </Box>
                            <Box className="flex items-center ">
                                <Typography id="transition-modal-title" variant="h5" component="h2" className="flex gap-1 items-center px-3">
                                    My Offers
                                    <Info height={5} weight={5} isTooltip={true} />
                                </Typography>
                            </Box>
                            <Box className="flex flex-col justify-center items-center my-5">
                                <TbSquareRoundedPlus className="h-10 w-10 stroke-grey" />
                                <Typography id="transition-modal-description" sx={{ mt: 2 }} className="text-grey">
                                    You have no offers for this collection.
                                </Typography>
                                <Button
                                    variant="outlined"
                                    sx={{
                                        mt: 3,
                                        color: '#777E90',
                                        border: '1px solid #777E90',
                                        textTransform: 'none',
                                        '&:hover': {
                                            border: '1px solid #777E90',
                                            backgroundColor: 'transparent',
                                        },
                                    }}
                                >
                                    Create New Offer
                                </Button>
                            </Box>
                        </Box>
                    </Fade>
                </Modal>
            </div >

        </>
    )
}

export default OffersTab;