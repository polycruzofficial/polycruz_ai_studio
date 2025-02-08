import { useState, ChangeEvent } from 'react';
import { ethers } from 'ethers';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Upload, Image as ImageIcon, X } from "lucide-react";
import { db } from "../../lib/firebase";
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import Layout from "components/ui/Layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Banner from "components/latest/Banner";
import banner1 from "assets/images/home-new-benner-1.svg";
import NFTSales from "./components/master/NFTSales";
import TopCollection from "./components/master/TopCollection";
import TopSales from "./components/master/TopSales";
import TopMintsRanking from "./components/master/TopMintsRanking";

const contractAddress = "0x2fd6c68c1a5adbaea3cb4bbc331ecd2990ac58aa";
const contractABI = [
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "approve",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [],
		"stateMutability": "nonpayable",
		"type": "constructor"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "ERC721IncorrectOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "ERC721InsufficientApproval",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "approver",
				"type": "address"
			}
		],
		"name": "ERC721InvalidApprover",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			}
		],
		"name": "ERC721InvalidOperator",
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
		"name": "ERC721InvalidOwner",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "receiver",
				"type": "address"
			}
		],
		"name": "ERC721InvalidReceiver",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "sender",
				"type": "address"
			}
		],
		"name": "ERC721InvalidSender",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "ERC721NonexistentToken",
		"type": "error"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "tokenURI",
				"type": "string"
			}
		],
		"name": "mint",
		"outputs": [],
		"stateMutability": "payable",
		"type": "function"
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
				"name": "owner",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "approved",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "Approval",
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
				"name": "operator",
				"type": "address"
			},
			{
				"indexed": false,
				"internalType": "bool",
				"name": "approved",
				"type": "bool"
			}
		],
		"name": "ApprovalForAll",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "_fromTokenId",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "_toTokenId",
				"type": "uint256"
			}
		],
		"name": "BatchMetadataUpdate",
		"type": "event"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "_tokenId",
				"type": "uint256"
			}
		],
		"name": "MetadataUpdate",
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
		"inputs": [],
		"name": "renounceOwnership",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "safeTransferFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			},
			{
				"internalType": "bytes",
				"name": "data",
				"type": "bytes"
			}
		],
		"name": "safeTransferFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			},
			{
				"internalType": "bool",
				"name": "approved",
				"type": "bool"
			}
		],
		"name": "setApprovalForAll",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "_newBaseURI",
				"type": "string"
			}
		],
		"name": "setBaseURI",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "_price",
				"type": "uint256"
			}
		],
		"name": "setMintPrice",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": true,
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"indexed": true,
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "Transfer",
		"type": "event"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "from",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "to",
				"type": "address"
			},
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "transferFrom",
		"outputs": [],
		"stateMutability": "nonpayable",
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
		"name": "withdraw",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "address",
				"name": "owner",
				"type": "address"
			}
		],
		"name": "balanceOf",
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
		"name": "baseURI",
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
		"inputs": [
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "getApproved",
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
				"name": "owner",
				"type": "address"
			},
			{
				"internalType": "address",
				"name": "operator",
				"type": "address"
			}
		],
		"name": "isApprovedForAll",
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
		"inputs": [],
		"name": "MINT_PRICE",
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
		"name": "name",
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
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "ownerOf",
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
				"internalType": "bytes4",
				"name": "interfaceId",
				"type": "bytes4"
			}
		],
		"name": "supportsInterface",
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
		"inputs": [],
		"name": "symbol",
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
		"inputs": [
			{
				"internalType": "uint256",
				"name": "tokenId",
				"type": "uint256"
			}
		],
		"name": "tokenURI",
		"outputs": [
			{
				"internalType": "string",
				"name": "",
				"type": "string"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

interface FormData {
    name: string;
    description: string;
    price: string;
    image: File | null;
}

interface NFTData {
    name: string;
    description: string;
    ownerAddress: string;
    transactionHash: string;
    price: string;
    image: string;
    createdAt: any;
    status: string;
}
const NFTMinting = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState<FormData>({ 
        name: "", 
        description: "", 
        price: "0.01", 
        image: null 
    });
    const [previewUrl, setPreviewUrl] = useState("");

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                setError("Image size should be less than 5MB");
                return;
            }
            setFormData({ ...formData, image: file });
            const reader = new FileReader();
            reader.onloadend = () => { 
                if (typeof reader.result === 'string') {
                    setPreviewUrl(reader.result);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const saveToFirestore = async (imageBase64: string, nftData: Omit<NFTData, 'image' | 'createdAt' | 'status'>) => {
        const nftCollection = collection(db, 'nft-minting');
        await addDoc(nftCollection, {
            ...nftData,
            image: imageBase64,
            createdAt: serverTimestamp(),
            status: 'minted'
        });
    };

    const mintNFT = async () => {
        try {
            if (!formData.image || !formData.name || !formData.description) {
                throw new Error("Please fill all required fields");
            }
            setIsLoading(true);
            setError("");

            if (!window.ethereum) throw new Error("Please install MetaMask");

            const imageBase64 = previewUrl;
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            const provider = new ethers.BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const contract = new ethers.Contract(contractAddress, contractABI, signer);

            const mintPrice = await contract.MINT_PRICE();
            const metadata = { 
                name: formData.name, 
                description: formData.description, 
                image: imageBase64 
            };
            const tx = await contract.mint(JSON.stringify(metadata), { value: mintPrice });
            await tx.wait();

            await saveToFirestore(imageBase64, {
                name: formData.name,
                description: formData.description,
                ownerAddress: await signer.getAddress(),
                transactionHash: tx.hash,
                price: formData.price
            });

            setFormData({ name: "", description: "", price: "0.01", image: null });
            setPreviewUrl("");
            setShowForm(false);

        } catch (error) {
            console.error("Minting error:", error);
            setError(error instanceof Error ? error.message : "Error minting NFT");
        } finally {
            setIsLoading(false);
        }
    };
	return (
        <>
            <Button
                onClick={() => setShowForm(true)}
                className="absolute left-10 top-50 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg transform transition-all duration-300 ease-in-out hover:scale-105"
            >
                <span className="flex items-center gap-2">
                    <ImageIcon className="w-5 h-5" />
                    Mint NFT
                </span>
            </Button>
            {showForm && (
                <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-1/2 bg-gray-900 border border-gray-700 rounded-lg shadow-2xl overflow-y-auto z-50">
                    <Card className="bg-slate-900 w-full">
                        <CardHeader className="pt-4 pb-2">
                            <CardTitle className="text-2xl font-bold text-white">Create Your NFT</CardTitle>
                            <CardDescription className="text-slate-400">Fill in the details to mint your unique NFT</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-slate-200 mb-1 block">NFT Name</label>
                                <Input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, name: e.target.value})}
                                    placeholder="Enter a unique name"
                                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-200 mb-1 block">Description</label>
                                <Input
                                    type="text"
                                    value={formData.description}
                                    onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({...formData, description: e.target.value})}
                                    placeholder="Tell the story behind your NFT"
                                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-slate-200 mb-1 block">Upload Image (Max 5MB)</label>
                                <div className="relative">
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                        id="nft-image"
                                    />
                                    <label
                                        htmlFor="nft-image"
                                        className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-slate-700 rounded-xl bg-slate-800 hover:bg-slate-700 transition-colors cursor-pointer"
                                    >
                                        {!previewUrl ? (
                                            <div className="flex flex-col items-center">
                                                <Upload className="w-8 h-8 text-slate-400 mb-1" />
                                                <p className="text-sm text-slate-400">Click to upload image</p>
                                            </div>
                                        ) : (
                                            <div className="relative w-full h-full">
                                                <img 
                                                    src={previewUrl} 
                                                    alt="Preview"
                                                    className="w-full h-full object-cover rounded-xl"
                                                />
                                                <button
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        setPreviewUrl("");
                                                        setFormData({...formData, image: null});
                                                    }}
                                                    className="absolute top-2 right-2 p-1 bg-red-500 rounded-full hover:bg-red-600 transition-colors"
                                                >
                                                    <X className="w-4 h-4 text-white" />
                                                </button>
                                            </div>
                                        )}
                                    </label>
                                </div>
                            </div>
                            {error && (
                                <div className="p-3 bg-red-900/20 border border-red-900 rounded-lg">
                                    <p className="text-red-400 text-sm">{error}</p>
                                </div>
                            )}
                        </CardContent>
                        <CardFooter className="flex gap-3 pt-2 pb-4">
                            <Button 
                                onClick={mintNFT}
                                disabled={isLoading}
                                className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-bold"
                            >
                                {isLoading ? "Creating NFT..." : "Create NFT (0.0001 ETH)"}
                            </Button>
                            <Button 
                                onClick={() => setShowForm(false)}
                                variant="outline"
                                className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800"
                            >
                                Cancel
                            </Button>
                        </CardFooter>
                    </Card>
                </div>
            )}
        </>
    );
};

const NFTMasterTabsList = ["Top Collections", "NFT Sales", "Top Sales", "Top Mint Ranking"];

const NFTMaster = () => {
    return (
        <Layout>
            <div className="self-stretch flex-col justify-center gap-5 flex">
                <div className="relative">
                    <Banner
                        className="bg-gradient-to-r from-primary to-purple-01 m-3 sm:5"
                        titleClass="text-xs xs:text-2xl text-white"
                        image={banner1}
                        title="NFT Master"
                    />
                </div>
            </div>

            <div className="mt-16">
                <Tabs defaultValue="top-collections" className="w-full">
                    <TabsList className="h-12 rounded-none flex justify-start gap-[10px] w-full flex-wrap pl-3 bg-white-light dark:bg-dark-secondary-dark border-b border-light-black-01 dark:border-dark-black-01">
                        {NFTMasterTabsList.map((item, index) => (
                            <TabsTrigger
                                className="h-full cursor-pointer text-[#777E90] hover:text-primary-slight-light hover:bg-[#1C1C1C] data-[state=active]:bg-[#1C1C1C] data-[state=active]:text-white data-[state=active]:border-b-2 border-b-[#A49BFF] rounded-none"
                                value={item.toLowerCase().replace(/&/g, "").replace(/ /g, "-")}
                                key={index}
                            >
                                {item}
                            </TabsTrigger>
                        ))}
                    </TabsList>
                    <TabsContent value="top-collections" className="p-2 sm:p-5">
                        <TopCollection />
                    </TabsContent>
                    <TabsContent value="nft-sales" className="p-2 sm:p-5">
                        <NFTSales />
                    </TabsContent>
                    <TabsContent value="top-sales" className="p-2 sm:p-5">
                        <TopSales />
                    </TabsContent>
                    <TabsContent value="top-mint-ranking" className="p-2 sm:p-5">
                        <TopMintsRanking />
                    </TabsContent>
                </Tabs>
            </div>
        </Layout>
    );
};

export default NFTMaster;