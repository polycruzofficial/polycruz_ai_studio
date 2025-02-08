import axios from "axios";
import { useBlockChain } from "context/BlockChainContext";
import React, { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/router";
import Info from "components/latest/info/Info";
import FormatEth from "components/FormatEth";
import { ethers } from "ethers";
import { negativeViewNumber, toFixedValue } from "lib/numbers";
import CartIcon from "components/Icon/CartIcon";
import CopyIcon from "components/Icon/CopyIcon";
import { useCustomCart } from "../../CartContext";
import { useActiveAccount } from "thirdweb/react";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useParams } from "next/navigation";
import ToolTip from "components/ToolTip";
import { BITCRUNCH_API_KEY } from "hooks/constants";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AssetInfo from "pages/nft/assetItem/AssetInfo";
import AssetMarket from "pages/nft/assetItem/AssetMarket";
import AssetActivity from "pages/nft/assetItem/AssetActivity";
import Image from "next/image";
import tick from "assets/icons/tick.svg";
import CustomBuyModal from "../../../components/CustomBuyModal";
import BidModal from "../../../components/BidModal";

const NFT_MARKETPLACE_ADDRESS = "0x5d41b5282c77cb95d0b64c308e6b2baf06afebbb";

const nftListingABI = [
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

interface AssetMetaData {
  token: {
    collection: {
      image: string;
      name: string;
      tokenCount: number;
      floorAskPrice: {
        amount: { decimal: number; usd: number };
      };
    };
    image: string;
    tokenId: string;
    name: string;
    kind: any;
    rarity: number;
    rarityRank: number;
    contract: string;
    owner: string;
    createdAt: string;
  };
}

interface CollectionData {
  volume: { "1day": number };
  floorAsk: {
    price: {
      currency: { symbol: string };
      amount: { decimal: number; usd: number };
    };
  };
  rank: { allTime: number };
  floorSale: { "1day": number };
  id: string;
  name: string;
  tokenCount: string;
  onSaleCount: string;
}

interface TraitData {
  value: string;
  key: string;
  floorAsk: {
    price: { amount: { decimal: number } };
  };
  tokenCount: number;
}

interface RarityData {
  collection_name: string;
  rarity_score: number;
  rarity_rank: number;
  mint_date: any;
  owned_by: string;
  hold_time_current: any;
  past_owner_count: number;
  hold_time_longest: any;
  price_fair_estimate: { value: number };
}
const AssetProfile = () => {
	const { chainId, chainCurrency } = useBlockChain();
	const router = useRouter();
	const { addToCart } = useCustomCart();
	const activeAccount = useActiveAccount();
	const [data, setData] = useState<AssetMetaData | null>(null);
	const [collectionData, setCollectionData] = useState<CollectionData | null>(null);
	const [traitsData, setTraitsData] = useState<TraitData[]>([]);
	const [rarityData, setRarityData] = useState<RarityData | null>(null);
	const [expanded, setExpanded] = useState(false);
	const [loading, setLoading] = useState(true);
	const [tooltipVisible, setTooltipVisible] = useState(false);
	const [pos, setPos] = useState(1);
	const [buyModalOpen, setBuyModalOpen] = useState(false);
	const [bidModalOpen, setBidModalOpen] = useState(false);
	const [currentBids, setCurrentBids] = useState<any[]>([]);
	const [currentHighestBid, setCurrentHighestBid] = useState('0');
	const [listingPrice, setListingPrice] = useState('0');
	const contractId = useParams();
  
	const tabsList = ["Info", "Market", "Activity"];
  
	const handleAddToCart = () => {
	  if (activeAccount?.address && data?.token) {
		addToCart({
		  contract: data.token.contract,
		  tokenId: data.token.tokenId,
		  name: data.token.name,
		  image: data.token.image,
		  price: data.token.collection?.floorAskPrice?.amount?.decimal || 0,
		  collection: data.token.collection.name,
		  quantity: 1,
		  selected: true,
		});
	  } else {
		alert("Please connect your wallet to add items to the cart.");
	  }
	};
  
	const getBaseURL = (chainId: number) => {
		switch (chainId) {
		  case 1:
			return "https://api.reservoir.tools";
		  case 137:
			return "https://api-polygon.reservoir.tools";
		  case 56:
			return "https://api-bsc.reservoir.tools";
		  case 42161:
			return "https://api-arbitrum.reservoir.tools";
		  case 42170:
			return "https://api-arbitrum-nova.reservoir.tools";
		  case 43114:
			return "https://api-avalanche.reservoir.tools";
		  case 8453:
			return "https://api-base.reservoir.tools";
		  case 59144:
			return "https://api-linea.reservoir.tools";
		  case 10:
			return "https://api-optimism.reservoir.tools";
		  case 1101:
			return "https://api-polygon-zkevm.reservoir.tools";
		  case 324:
			return "https://api-zksync.reservoir.tools";
		  case 7777777:
			return "https://api-zora.reservoir.tools";
		  case 1502:
			return "https://api-apechain.reservoir.tools";
		  case 175177:
			return "https://api-astar-zkevm.reservoir.tools";
		  case 81457:
			return "https://api-blast.reservoir.tools";
		  case 12340001:
			return "https://api-flow.reservoir.tools";
		  case 180:
			return "https://api-sei.reservoir.tools";
		  default:
			return "https://api-avalanche.reservoir.tools";
		}
	  };
  
	const getProvider = async () => {
	  if (typeof window !== 'undefined' && typeof window.ethereum !== 'undefined') {
		return new ethers.BrowserProvider(window.ethereum);
	  }
	  throw new Error("No ethereum provider found");
	};
	useEffect(() => {
		const fetchData = async () => {
		  if (!chainId || !contractId?.assetId) return;
	
		  const id = contractId.assetId.toString().split(":");
		  const baseURL = getBaseURL(chainId);
	
		  try {
			setLoading(true);
			
			const response = await axios.get(
			  `${baseURL}/tokens/v7?tokens=${contractId.assetId}&sortBy=floorAskPrice`
			);
			setData(response?.data?.tokens[0] || null);
	
			const collectionResponse = await axios.get(
			  `${baseURL}/collections/v7?id=${id[0]}`
			);
			setCollectionData(collectionResponse?.data?.collections[0] || null);
	
			const traitResponse = await axios.get(
			  `${baseURL}/collections/${id[0]}/attributes/explore/v6?tokenId=${id[1]}`
			);
			setTraitsData(traitResponse?.data?.attributes || []);
	
			try {
			  const rarityResponse = await axios.get(
				`/api/unleash/nft/${chainId}/${id[0]}/${id[1]}?currency=eth&include_washtrade=true`,
				{ headers: { "X-API-KEY": BITCRUNCH_API_KEY } }
			  );
			  setRarityData(rarityResponse?.data);
			} catch (rarityError) {
			  console.error("Error fetching rarity data:", rarityError);
			  setRarityData({
				collection_name: "",
				rarity_score: 0,
				rarity_rank: 0,
				mint_date: null,
				owned_by: "",
				hold_time_current: 0,
				past_owner_count: 0,
				hold_time_longest: 0,
				price_fair_estimate: { value: 0 }
			  });
			}
		  } catch (error) {
			console.error("Error fetching data:", error);
		  } finally {
			setLoading(false);
		  }
		};
	
		fetchData();
	  }, [chainId, contractId?.assetId]);
	
	  const fetchCurrentBids = async () => {
		if (!data?.token) return;
	
		try {
		  const provider = await getProvider();
		  const contract = new ethers.Contract(NFT_MARKETPLACE_ADDRESS, nftListingABI, provider);
		  const bids = await contract.getBidsForNFT(data.token.contract, data.token.tokenId);
		  setCurrentBids(bids);
		} catch (error) {
		  console.error("Error fetching current bids:", error);
		}
	  };
	
	  useEffect(() => {
		if (data?.token) {
		  fetchCurrentBids();
		}
	  }, [data?.token]);
	
	  const handlePlaceBid = async (bidAmount: string) => {
		if (!activeAccount?.address || !data?.token) return;
	
		try {
		  const provider = await getProvider();
		  const signer = await provider.getSigner();
		  const contract = new ethers.Contract(NFT_MARKETPLACE_ADDRESS, nftListingABI, signer);
		  const bidAmountWei = ethers.parseEther(bidAmount);
		  const tx = await contract.placeBid(data.token.contract, data.token.tokenId, { value: bidAmountWei });
		  await tx.wait();
		  setBidModalOpen(false);
		  fetchCurrentBids();
		} catch (error) {
		  console.error("Error placing bid:", error);
		  throw error;
		}
	  };
	
	  const handleCopyClick = async (text: string) => {
		try {
		  await navigator.clipboard.writeText(text);
		  setTooltipVisible(true);
		  setTimeout(() => setTooltipVisible(false), 1000);
		} catch (err) {
		  console.error("Failed to copy text: ", err);
		}
	  };
	
	  const getView = useCallback(() => {
		return pos === 1 ? (
		  <AssetInfo />
		) : pos === 2 ? (
		  <AssetMarket />
		) : pos === 3 ? (
		  <AssetActivity />
		) : null;
	  }, [pos]);
	  const categories = [
		{
		  name: "Created By",
		  value: data?.token?.collection?.name ? `${data.token.collection.name.slice(0, 5)}...${data.token.collection.name.slice(-4)}` : '-',
		},
		{
		  name: "Created Date",
		  value: data?.token?.createdAt?.slice(0, 10) || "-",
		},
		{
		  name: "Owner",
		  value: data?.token?.owner ? `${data.token.owner.slice(0, 4)}...${data.token.owner.slice(-4)}` : '-',
		},
		{
		  name: "Floor Price",
		  value: data?.token?.collection?.floorAskPrice?.amount?.decimal || 0,
		  symbol: "ethereum",
		},
		{
		  name: "Supply",
		  value: data?.token?.collection?.tokenCount || 0,
		},
		{
		  name: "Type",
		  value: data?.token?.kind || 0,
		},
	  ];
	
	  const listedData = [
		{
		  name: "Held For",
		  value: `${rarityData?.hold_time_current || 0} Days`,
		},
		{
		  name: "Held Longest",
		  value: rarityData?.hold_time_longest || 0,
		},
		{
		  name: "Past Owners",
		  value: rarityData?.past_owner_count || 0,
		},
		{
		  name: "Price Fair Estimate",
		  value: rarityData?.price_fair_estimate?.value || 0,
		  symbol: "ethereum",
		},
	  ];
	
	  const collectionInfo = [
		{
		  name: "Volume",
		  value: collectionData?.volume?.["1day"] || 0,
		  symbol: "ethereum",
		},
		{
		  name: "Floor Price",
		  value: collectionData?.floorAsk?.price?.amount?.decimal || 0,
		  symbol: "ethereum",
		},
		{
		  name: "Rank",
		  value: collectionData?.rank?.allTime || 0,
		},
		{
		  name: "Floor Sale",
		  value: collectionData?.floorSale?.["1day"] || 0,
		},
	  ];
	
	  if (loading) {
		return (
		  <div className="flex justify-center items-center min-h-screen">
			<div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
		  </div>
		);
	  }
	
	  return (
		<div className="flex flex-col md:flex-row m-4 gap-4">
		  {data?.token && (
			<section id="item-main-data" className="w-full md:w-1/4">
			  {data.token.image && (
				<img
				  src={data.token.image}
				  alt="Token Image"
				  className="rounded-xl w-full"
				/>
			  )}
			  <div className="mt-4">
            <Accordion
              expanded={expanded}
              onChange={() => setExpanded(!expanded)}
              sx={{
                "& .MuiAccordion-region": { height: expanded ? "auto" : 0 },
                "& .MuiAccordionDetails-root": {
                  display: expanded ? "block" : "none",
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
                aria-controls="panel1-content"
                id="panel1-header"
                className="bg-white dark:bg-secondary-dark"
              >
                <p className="text-md font-bold text-black dark:text-white">
                  Collection Info
                </p>
              </AccordionSummary>
              <AccordionDetails className="bg-white dark:bg-secondary-dark">
                <div className="grid grid-cols-2 md:grid-cols-2 gap-5">
                  {collectionInfo.map((category, index) => (
                    <div
                      key={index}
                      className="bg-white dark:bg-secondary-dark rounded-xl flex flex-col gap-2 pl-5 md:pl-0"
                    >
                      <div className="flex flex-col items-start">
                        <div className="flex gap-2 items-center">
                          <span className="text-md font-semibold text-black dark:text-white">
                            {category.name}
                          </span>
                        </div>
                        <div className="flex gap-1 items-center text-md text-black dark:text-white">
                          {category.symbol === "ethereum" ? (
                            <FormatEth
                              amount={category.value || 0}
                              maximumFractionDigits={2}
                            />
                          ) : category.symbol === "usd" ? (
                            `$${toFixedValue(category.value)?.toLocaleString()}`
                          ) : (
                            toFixedValue(category.value)?.toLocaleString()
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionDetails>
            </Accordion>

            <Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
                aria-controls="panel2-content"
                id="panel2-header"
                className="bg-white dark:bg-secondary-dark"
              >
                <p className="text-md font-bold text-black dark:text-white">
                  Details
                </p>
              </AccordionSummary>
              <AccordionDetails className="bg-white dark:bg-secondary-dark">
                <span className="flex text-md text-white items-center justify-between">
                  <p className="text-black dark:text-grey">Name</p>
                  <p className="text-black dark:text-white">
                    {collectionData?.name || '-'}
                  </p>
                </span>
                <span className="flex text-md text-white items-center justify-between">
                  <p className="text-black dark:text-grey">Contract Address</p>
                  <p className="flex items-center gap-1 text-black dark:text-white">
                    {collectionData?.id ? (
                      <>
                        {collectionData.id.slice(0, 4)}...{collectionData.id.slice(-4)}
                        <ToolTip
                          showText={tooltipVisible ? "Address Copied" : "Click to Copy Address"}
                          onClick={() => handleCopyClick(collectionData.id)}
                          style={{ cursor: "pointer" }}
                        >
                          <CopyIcon className="h-4 w-4 fill-primary" />
                        </ToolTip>
                      </>
                    ) : '-'}
                  </p>
                </span>
                <span className="flex text-md text-white items-center justify-between">
                  <p className="text-black dark:text-grey">Total Supply</p>
                  <p className="text-black dark:text-white">
                    {collectionData?.tokenCount || '-'}
                  </p>
                </span>
                <span className="flex text-md text-white items-center justify-between">
                  <p className="text-black dark:text-grey">On Sale Count</p>
                  <p className="text-black dark:text-white">
                    {collectionData?.onSaleCount || '-'}
                  </p>
                </span>
                <span className="flex text-md text-white items-center justify-between">
                  <p className="text-black dark:text-grey">Symbol</p>
                  <p className="text-black dark:text-white">
                    {collectionData?.floorAsk?.price?.currency?.symbol || '-'}
                  </p>
                </span>
              </AccordionDetails>
            </Accordion>
			<Accordion>
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
                aria-controls="panel3-content"
                id="panel3-header"
                className="bg-white dark:bg-secondary-dark"
              >
                <p className="text-md font-bold text-black dark:text-white">
                  Traits
                </p>
              </AccordionSummary>
              <AccordionDetails className="bg-white dark:bg-secondary-dark">
                <div className="grid grid-cols-2 md:grid-cols-2 gap-5">
                  {traitsData.map((category: TraitData, index: number) => (
                    <div
                      key={index}
                      className="bg-white dark:bg-secondary-dark rounded-xl flex flex-col pl-5 md:pl-0"
                    >
                      <div className="">
                        <div className="flex flex-col">
                          <span className="text-xs font text-grey">
                            {category?.key}
                          </span>
                          <span className="flex items-center justify-between">
                            <p className="text-md font-semibold text-black dark:text-white">
                              {category?.value}
                            </p>
                            <p className="text-md font-semibold text-black dark:text-white">
                              {category?.floorAsk?.price?.amount?.decimal}
                            </p>
                          </span>
                          <span className="text-sm font text-grey flex">
                            <p className="font-semibold">
                              {category?.tokenCount}
                            </p>
                            &nbsp;
                            <p>Have this</p>
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </AccordionDetails>
            </Accordion>
          </div>
        </section>
      )}

      <section id="item-meta-data" className="w-full md:w-3/4">
        {data?.token && (
          <>
            <div className="flex font-semibold text-black dark:text-white gap-2">
              <div className="flex items-center">
                <img
                  src={data.token.collection.image}
                  alt="Collection Image"
                  className="w-16 h-16 rounded-md"
                />
              </div>
              <div className="flex flex-col justify-center text-2xl text-black dark:text-white">
                <span className="flex items-center">
                  <p>{data.token.collection.name}</p>
                  <Image height={16} width={16} src={tick} alt="verified-bedge" />
                </span>
                <p>#{data.token.tokenId}</p>
              </div>
            </div>

            <div className="flex gap-2 flex-wrap mt-2">
              <div className="group w-max">
                <div className="cursor-default rounded-full px-2 py-1 flex items-center text-sm bg-light-black-01 group-hover:bg-dark-primary-light/[0.30] dark:bg-dark-black-01">
                  <ToolTip showText="Rarity Score">
                    <span className="text-black dark:text-white">
                      #{data.token.rarity?.toFixed()}
                    </span>
                  </ToolTip>
                </div>
              </div>
              <div className="group w-max">
                <div className="cursor-default rounded-full px-2 py-1 flex items-center text-sm bg-light-black-01 group-hover:bg-dark-primary-light/[0.30] dark:bg-dark-black-01">
                  <ToolTip showText="Rarity Rank">
                    <span className="text-black dark:text-white">
                      #{data.token.rarityRank}
                    </span>
                  </ToolTip>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5 mt-5">
              {categories.map((category, index) => (
                <div key={index} className="flex flex-col items-start">
                  <span className="flex items-center">
                    <p className="text-md font-normal text-black dark:text-grey">
                      {category.name}
                    </p>
                  </span>
                  <span className="flex gap-1 items-center text-xl font-semibold text-black dark:text-white">
                    {category.symbol === "ethereum" ? (
                      <FormatEth
                        amount={category.value || 0}
                        maximumFractionDigits={2}
                      />
                    ) : category.symbol === "usd" ? (
                      `$${category.value?.toLocaleString()}`
                    ) : (
                      category.value?.toLocaleString()
                    )}
                  </span>
                </div>
              ))}
            </div>

            <div className="p-5 border border-grey rounded-md bg-white dark:bg-secondary-dark mt-5">
              <div>
                <p className="flex items-center gap-2">
                  Listed Price
                  <span className="font-semibold">
                    <FormatEth
                      amount={collectionData?.floorAsk?.price?.amount?.decimal || 0}
                      maximumFractionDigits={2}
                    />
                  </span>
                  <span className="font-semibold">
                    {negativeViewNumber(
                      collectionData?.floorAsk?.price?.amount?.usd || 0,
                      true
                    )}
                  </span>
                </p>
              </div>

              <div className="flex mt-4 gap-5">
                <button
                  className="flex w-1/3 justify-center items-center font-bold gap-2 px-2 py-3 bg-primary text-white rounded-xl hover:bg-white hover:text-black hover:bg-grey"
                  onClick={() => setBuyModalOpen(true)}
                >
                  Buy Now
                </button>
                <button
                  className="flex w-1/3 justify-center items-center font-medium gap-2 px-2 py-3 border-2 dark:border-grey text-black dark:text-white rounded-xl hover:bg-grey hover:text-black transition-colors"
                  onClick={() => setBidModalOpen(true)}
                >
                  Make Offer
                </button>
                <button
                  className="flex w-1/3 justify-center items-center font-medium gap-2 px-2 py-3 border-2 dark:border-grey text-black dark:text-white rounded-xl hover:bg-grey hover:text-black transition-colors"
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </button>
              </div>

              <div className="mt-5">
                <h3 className="text-xl font-bold mb-3 text-gray-200">Current Bids</h3>
                {currentBids.map((bid, index) => (
                  <div key={index} className="flex justify-between items-center mb-2 p-2 bg-[#2C2F31] rounded border border-gray-600">
                    <span className="font-semibold mr-2 text-gray-200">Bid {index + 1}</span>
                    <span className="text-gray-300">Bidder: {bid.bidder.slice(0, 6)}...{bid.bidder.slice(-4)}</span>
                    <span className="text-gray-300">Amount: <FormatEth amount={ethers.formatEther(bid.amount)} maximumFractionDigits={4} /></span>
                    {bid.isActive && <span className="text-green-500">Active</span>}
                  </div>
                ))}
              </div>
            </div>

            <div className="my-5">
              <Tabs defaultValue="info">
                <TabsList className="h-12 rounded-none flex justify-start gap-[10px] w-full flex-wrap pl-3 bg-white-light dark:bg-dark-secondary-dark border-b border-light-black-01 dark:border-dark-black-01">
                  {tabsList.map((item, index) => (
                    <TabsTrigger
                      key={index}
                      className="p-3 h-full cursor-pointer text-grey hover:text-primary-slight-light hover:bg-white data-[state=active]:bg-white-light dark:hover:bg-dark-secondary-dark dark:data-[state=active]:bg-dark-secondary-dark dark:data-[state=active]:text-white data-[state=active]:text-dark-secondary-dark data-[state=active]:border-b-2 border-b-primary-light rounded-none"
                      value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "")}
                      onClick={() => setPos(index + 1)}
                    >
                      {item}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {tabsList.map((item, index) => (
                  <TabsContent
                    key={index}
                    className=""
                    value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "")}
                  >
                    {getView()}
                  </TabsContent>
                ))}
              </Tabs>
            </div>
          </>
        )}
      </section>

      {data?.token && (
        <>
          <CustomBuyModal
            isOpen={buyModalOpen}
            setIsOpen={setBuyModalOpen}
            tokenData={{
              contract: data.token.contract,
              tokenId: Number(data.token.tokenId),
              owner: data.token.owner,
              name: data.token.name,
              price: {
                amount: {
                  native: data.token.collection?.floorAskPrice?.amount?.decimal?.toString() || "0",
                },
              },
            }}
            onPurchaseComplete={(purchaseData) => console.log("Purchase Complete", purchaseData)}
            onPurchaseError={(error) => console.log("Transaction Error", error)}
          />

          <BidModal
            isOpen={bidModalOpen}
            onClose={() => setBidModalOpen(false)}
            onPlaceBid={handlePlaceBid}
            currentHighestBid={currentHighestBid}
            listingPrice={listingPrice}
            nftName={data.token.name}
          />
        </>
      )}
    </div>
  );
};

export default AssetProfile;