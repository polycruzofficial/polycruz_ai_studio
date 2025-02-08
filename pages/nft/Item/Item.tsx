import React, { useEffect, useState } from "react";
import { ethers } from "ethers";
import NftCard from "components/latest/nftCard/NftCard";
import TopBar from "./topBar/TopBar";
import CustomTables from "components/ui/tables/CustomTables";
import Pagination from "components/ui/tables/Pagination";
import { useParams } from "next/navigation";
import axios from "axios";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import AddToWatchList from "components/latest/collectionProfile/TooltipsMicroIntreactions/AddToWatchList";
import { Typography, Button } from "@mui/material";
import { optimizeImage } from "hooks/optmizeImage";
import Link from "next/link";
import { useBlockChain } from "context/BlockChainContext";
import { useActiveAccount } from "thirdweb/react";
import { PlusIcon, CheckIcon } from "@heroicons/react/24/outline";
import EthIcon from "components/Icon/crypto-icon/EthIcon";
import SweepModals from "components/SweepModals";
import FormatEth from "components/FormatEth";
import FormatWEth from "components/FormatWEth";

const MARKETPLACE_ADDRESS = "0x5d41b5282c77cb95d0b64c308e6b2baf06afebbb";
const ITEMS_PER_PAGE = 40;

const sortFilterTab = [
  { label: "Price: Low to High", value: "floorAskPrice" },
  { label: "Price: High to Low", value: "-floorAskPrice" },
  { label: "Token ID", value: "tokenId" },
  { label: "Rarity", value: "rarity" }
];

const marketplaceABI = [
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [],
		"name": "FailedCall",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "balance",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "needed",
				"type": "uint256"
			}
		],
		"name": "InsufficientBalance",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "OwnableInvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "account",
				"type": "address"
			}
		],
		"name": "OwnableUnauthorizedAccount",
		"type": "error"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "winner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "winningBid",
				"type": "uint256"
			}
		],
		"name": "AuctionEnded",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "seller",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "bidder",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "BidAccepted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "bidder",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "bidAmount",
				"type": "uint256"
			}
		],
		"name": "BidCancelled",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "bidder",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "oldAmount",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "newAmount",
				"type": "uint256"
			}
		],
		"name": "BidEdited",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "bidder",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "bidAmount",
				"type": "uint256"
			}
		],
		"name": "BidPlaced",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "Delisted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "FeesWithdrawn",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "buyer",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "seller",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "price",
				"type": "uint256"
			}
		],
		"name": "ItemSold",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "price",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "endTime",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "isAuction",
				"type": "bool"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "platformTag",
				"type": "string"
			}
		],
		"name": "Listed",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "newPrice",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "newEndTime",
				"type": "uint256"
			}
		],
		"name": "ListingEdited",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "buyer",
				"type": "address"
			}
		],
		"name": "NFTTagged",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "previousOwner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "OwnershipTransferred",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "buyer",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "fee",
				"type": "uint256"
			}
		],
		"name": "PlatformFeePaid",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "PlatformFeeTransferred",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "buyer",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "numberOfNFTs",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "totalPrice",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "totalPlatformFee",
				"type": "uint256"
			}
		],
		"name": "SweepCompleted",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "seller",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			}
		],
		"name": "WithdrawalPending",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "PLATFORM_NAME",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "accumulatedFees",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "bidsForNFT",
		"outputs": [
			{
				"internalType": "address",
				"name": "bidder",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "amount",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isActive",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "boughtOnPlatform",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "buyNFT",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "bidIndex",
				"type": "uint256"
			}
		],
		"name": "cancelBid",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "delistNFT",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "newPrice",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "newDuration",
				"type": "uint256"
			}
		],
		"name": "editListing",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "endAuction",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getAccumulatedFees",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "getBidsForNFT",
		"outputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "bidder",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "amount",
						"type": "uint256"
					},
					{
						"internalType": "bool",
						"name": "isActive",
						"type": "bool"
					}
				],
				"internalType": "struct CompleteNFTMarketplace.Bid[]",
				"name": "",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "getContractBalance",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "getListing",
		"outputs": [
			{
				"components": [
					{
						"internalType": "address",
						"name": "owner",
						"type": "address"
					},
					{
						"internalType": "address",
						"name": "nftContract",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "tokenId",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "price",
						"type": "uint256"
					},
					{
						"internalType": "uint256",
						"name": "endTime",
						"type": "uint256"
					},
					{
						"internalType": "bool",
						"name": "isAuction",
						"type": "bool"
					},
					{
						"internalType": "address",
						"name": "highestBidder",
						"type": "address"
					},
					{
						"internalType": "uint256",
						"name": "highestBid",
						"type": "uint256"
					},
					{
						"internalType": "bool",
						"name": "isListed",
						"type": "bool"
					},
					{
						"internalType": "string",
						"name": "platformTag",
						"type": "string"
					}
				],
				"internalType": "struct CompleteNFTMarketplace.Listing",
				"name": "",
				"type": "tuple"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "immediateFeeTransfer",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "isNFTBoughtOnPlatform",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "isNFTListed",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "isNFTListedCheck",
		"outputs": [
			{
				"internalType": "bool",
				"name": "",
				"type": "bool"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "price",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "duration",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isAuction",
				"type": "bool"
			},
			{
				"internalType": "string",
				"name": "platformTag",
				"type": "string"
			}
		],
		"name": "listNFT",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "listings",
		"outputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "price",
				"type": "uint256"
			},
			{
				"internalType": "uint256",
				"name": "endTime",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isAuction",
				"type": "bool"
			},
			{
				"internalType": "address",
				"name": "highestBidder",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "highestBid",
				"type": "uint256"
			},
			{
				"internalType": "bool",
				"name": "isListed",
				"type": "bool"
			},
			{
				"internalType": "string",
				"name": "platformTag",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "owner",
		"outputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "",
				"type": "address"
			}
		],
		"name": "pendingWithdrawals",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "nftContract",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "placeBid",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "platformFeePercentage",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "bool",
				"name": "_immediateFeeTransfer",
				"type": "bool"
			}
		],
		"name": "setImmediateFeeTransfer",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_feePercentage",
				"type": "uint256"
			}
		],
		"name": "setPlatformFeePercentage",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address[]",
				"name": "nftContracts",
				"type": "address[]"
			},
			{
				"internalType": "uint256[]",
				"name": "tokenIds",
				"type": "uint256[]"
			}
		],
		"name": "sweepNFTs",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "newOwner",
				"type": "address"
			}
		],
		"name": "transferOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "withdrawAccumulatedFees",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"name": "withdrawPendingAmount",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	}
];

interface NFTToken {
  token: {
    tokenId: string;
    contract: string;
    name: string;
    image: string;
  };
  market?: {
    floorAsk?: {
      price?: {
        amount?: {
          decimal: number;
        };
      };
      type?: string;
    };
  };
}

interface NFTSelectButtonProps {
  isSelected: boolean;
  onClick: () => void;
}

interface ItemProps {
  selectedTab: number;
}

const NFTSelectButton: React.FC<NFTSelectButtonProps> = ({ isSelected, onClick }) => (
  <div className="absolute z-20 right-2 top-2 cursor-pointer group" onClick={onClick}>
    <div className={`rounded-full w-8 h-8 flex items-center justify-center transition-all duration-200 
      ${isSelected ? 'bg-blue-500 shadow-lg shadow-blue-500/50' : 'bg-black/50 backdrop-blur-sm hover:bg-black/70'}`}>
      {isSelected ? (
        <CheckIcon className="h-5 w-5 text-white" />
      ) : (
        <PlusIcon className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
      )}
    </div>
  </div>
);

const Item: React.FC<ItemProps> = ({ selectedTab }) => {
  const { chainId } = useBlockChain();
  const [data, setData] = useState<NFTToken[]>([]);
  const [continuation, setContinuation] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<string>("floorAskPrice");
  const [selectedNFTs, setSelectedNFTs] = useState<NFTToken[]>([]);
  const [sweepModalOpen, setSweepModalOpen] = useState(false);
  const [errorModalOpen, setErrorModalOpen] = useState(false);
  const [invalidNFTs, setInvalidNFTs] = useState<NFTToken[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [selectionMode, setSelectionMode] = useState(false);
  const [totalTokens, setTotalTokens] = useState(0);

  const params = useParams();
  const collectionId = params?.id;
  const activeAccount = useActiveAccount();

  const getBaseURL = (chainId: number): string => {
    switch (chainId) {
      case 1: return "https://api.reservoir.tools";
      case 137: return "https://api-polygon.reservoir.tools";
      case 56: return "https://api-bsc.reservoir.tools";
      case 42161: return "https://api-arbitrum.reservoir.tools";
      case 42170: return "https://api-arbitrum-nova.reservoir.tools";
      case 43114: return "https://api-avalanche.reservoir.tools";
      case 8453: return "https://api-base.reservoir.tools";
      case 59144: return "https://api-linea.reservoir.tools";
      case 10: return "https://api-optimism.reservoir.tools";
      case 1101: return "https://api-polygon-zkevm.reservoir.tools";
      case 324: return "https://api-zksync.reservoir.tools";
      case 7777777: return "https://api-zora.reservoir.tools";
      case 1502: return "https://api-apechain.reservoir.tools";
      case 175177: return "https://api-astar-zkevm.reservoir.tools";
      case 81457: return "https://api-blast.reservoir.tools";
      case 12340001: return "https://api-flow.reservoir.tools";
      case 180: return "https://api-sei.reservoir.tools";
      default: return "https://api-avalanche.reservoir.tools";
    }
  };

  const fetchTokens = async () => {
    if (!chainId || !collectionId) return;

    try {
      const baseURL = getBaseURL(chainId);
      const url = `${baseURL}/tokens/v7?collection=${collectionId}&sortBy=${sortBy}&limit=${ITEMS_PER_PAGE}${continuation ? `&continuation=${continuation}` : ''}`;
      
      const response = await axios.get(url);
      if (response?.data?.tokens) {
        setData((prevData: NFTToken[]) => 
          currentPage === 1 ? response.data.tokens : [...prevData, ...response.data.tokens]
        );
        setContinuation(response.data.continuation);
        setTotalTokens(response.data.tokens.length);
      }
    } catch (error) {
      console.error("Error fetching tokens:", error);
    }
  };

  useEffect(() => {
    setCurrentPage(1);
    setContinuation(null);
    setData([]);
    fetchTokens();
  }, [chainId, collectionId, sortBy]);

  useEffect(() => {
    if (currentPage > 1) {
      fetchTokens();
    }
  }, [currentPage]);

  const handleLoadMore = () => {
    if (continuation) {
      setCurrentPage(prev => prev + 1);
    }
  };

  const handleNFTSelect = (nft: NFTToken) => {
    setSelectedNFTs(prev => {
      const isSelected = prev.find(item => 
        item.token.tokenId === nft.token.tokenId && 
        item.token.contract === nft.token.contract
      );
      
      if (isSelected) {
        return prev.filter(item => 
          item.token.tokenId !== nft.token.tokenId || 
          item.token.contract !== nft.token.contract
        );
      }
      return [...prev, nft];
    });
  };

  const isNFTSelected = (nft: NFTToken): boolean => {
    return selectedNFTs.some(selected => 
      selected.token.tokenId === nft.token.tokenId && 
      selected.token.contract === nft.token.contract
    );
  };

  const getTotalPrice = (): number => {
    return selectedNFTs.reduce((sum, nft) => {
      const price = nft.market?.floorAsk?.price?.amount?.decimal || 0;
      return sum + price;
    }, 0);
  };

  const validateNFTs = (): boolean => {
    const invalid = selectedNFTs.filter(nft => {
      const listing = nft.market?.floorAsk;
      return !listing || !listing.price || listing.type !== 'fixed';
    });
    
    if (invalid.length > 0) {
      setInvalidNFTs(invalid);
      setErrorModalOpen(true);
      return false;
    }
    return true;
  };

  const handleSweepConfirm = async () => {
    if (!activeAccount?.address || !window.ethereum) {
      alert("Please connect your wallet");
      return;
    }

    if (!validateNFTs()) return;

    try {
      setIsProcessing(true);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(MARKETPLACE_ADDRESS, marketplaceABI, signer);

      const nftContracts = selectedNFTs.map(nft => nft.token.contract);
      const tokenIds = selectedNFTs.map(nft => nft.token.tokenId);
      const totalPrice = ethers.parseEther(getTotalPrice().toString());

      const tx = await contract.sweepNFTs(nftContracts, tokenIds, {
        value: totalPrice
      });

      await tx.wait();
      setSweepModalOpen(false);
      setSelectedNFTs([]);
      alert("NFTs swept successfully!");
    } catch (error) {
      console.error("Sweep error:", error);
      alert("Failed to sweep NFTs. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="p-5 relative">
      <TopBar
        filterDropDownMenu={sortFilterTab}
        setFilterMenu={setSortBy}
      />

      {selectionMode && (
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4 z-50">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Typography className="text-white font-medium">
                {selectedNFTs.length} NFTs Selected
              </Typography>
              <Button
                variant="outlined"
                onClick={() => setSelectedNFTs([])}
                className="text-white border-white/20 hover:border-white/40"
              >
                Clear Selection
              </Button>
            </div>
            <Button
              variant="contained"
              onClick={() => setSweepModalOpen(true)}
              className="bg-blue-500 hover:bg-blue-600 transition-colors px-8 py-2"
            >
              Sweep NFTs
            </Button>
          </div>
        </div>
      )}

      <SweepModals 
        sweepModalOpen={sweepModalOpen}
        setSweepModalOpen={setSweepModalOpen}
        errorModalOpen={errorModalOpen}
        setErrorModalOpen={setErrorModalOpen}
        selectedNFTs={selectedNFTs}
        invalidNFTs={invalidNFTs}
        getTotalPrice={getTotalPrice}
        handleSweepConfirm={handleSweepConfirm}
        isProcessing={isProcessing}
      />

      <div className={`grid 
        ${selectedTab === 3 && 'grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6'} 
        ${selectedTab === 2 && 'grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8'} 
        gap-3 py-5`}>
        {data.map((item: NFTToken) => (
          <div key={`${item.token.contract}-${item.token.tokenId}`} className="relative group">
            <NFTSelectButton 
              isSelected={isNFTSelected(item)}
              onClick={() => handleNFTSelect(item)}
            />
            <div className={`transition-transform duration-200 ${isNFTSelected(item) ? 'scale-95' : 'group-hover:scale-[1.02]'}`}>
              <Link href={`/trendingCollections/asset/${collectionId}:${item.token.tokenId}`}>
                <div className="relative overflow-hidden rounded-xl border bg-white dark:bg-dark-secondary-dark dark:border-dark-black-01 border-light-black-01">
                  <div className="relative overflow-hidden flex-shrink-0">
                    <Image
                      className={`${selectedTab === 2 ? "h-[170px]" : "h-[240px]"} w-full object-cover transform transition-transform duration-200 group-hover:scale-110`}
                      src={item.token.image || "/placeholder.png"}
                      width={400}
                      height={selectedTab === 2 ? 170 : 240}
                      alt={item.token.name || "NFT"}
                    />
                  </div>
                  <div className="p-4">
                    <p className={`${selectedTab === 2 ? "text-sm" : "text-base"} truncate text-black dark:text-white font-medium mb-2`}>
                      {item.token.name || `#${item.token.tokenId}`}
                    </p>
                    <div className="flex items-center gap-2">
                      <p className={`${selectedTab === 2 ? "text-sm" : "text-base"} text-black dark:text-white font-bold`}>
                        {item.market?.floorAsk?.price?.amount?.decimal || 0}
                      </p>
                      <EthIcon className="fill-grey w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        ))}
      </div>

      {continuation && (
        <div className="flex justify-center mt-6">
          <Button
            variant="outlined"
            onClick={handleLoadMore}
            className="text-blue-500 border-blue-500 hover:bg-blue-500/10"
          >
            Load More
          </Button>
        </div>
      )}
    </div>
  );
};

export default Item;