import Image from "next/image";
import { FC } from "react";
import { IoMdClose } from "react-icons/io";

interface MetadataModalProps {
  show: boolean;
  onClose: () => void;
}

const MetadataModal: FC<MetadataModalProps> = ({ show, onClose }) => {
  const jsonData = {
    name: "ApeX DAO AI - Cyber Samurai Ape",
    description:
      "A cybernetically enhanced blue-furred ape, dressed in futuristic samurai streetwear, combining raw power with high-tech precision.",
    image: "ipfs://your_ipfs_hash_here",
    attributes: [
      {
        trait_type: "Base",
        value: "Cybernetic Ape",
        rarity: "Legendary",
      },
      {
        trait_type: "Pose",
        value: "Crouching Combat Stance",
        rarity: "Epic",
      },
      {
        trait_type: "Theme",
        value: "Cyber Samurai",
        rarity: "Legendary",
      },
      {
        trait_type: "Color Scheme",
        value: "White, Blue, Red",
        rarity: "Rare",
      },
      {
        trait_type: "Finish",
        value: "Hybrid Fur and Cybernetic Armor",
        rarity: "Epic",
      },
      {
        trait_type: "Head",
        value: "Blue Fur with Red Cyber Ears",
        rarity: "Ultra Rare",
      },
      {
        trait_type: "Torso",
        value: "White Tactical Hoodie with Cyber Enhancements",
        rarity: "Epic",
      },
      {
        trait_type: "Arms",
        value: "Cybernetic with Combat-Grade Armor",
        rarity: "Ultra Rare",
      },
      {
        trait_type: "Hands",
        value: "Red High-Tech Gloves with Reinforced Knuckles",
        rarity: "Ultra Rare",
      },
      {
        trait_type: "Legs",
        value: "White Samurai Joggers with Cybernetic Weave",
        rarity: "Epic",
      },
      {
        trait_type: "Feet",
        value: "Red Cybernetic Combat Boots",
        rarity: "Ultra Rare",
      },
      {
        trait_type: "Accessories",
        value: "Silver Pendant and Tactical Arm Patches",
        rarity: "Epic",
      },
      {
        trait_type: "Mobility",
        value: "Enhanced Agility with AI Reflexes",
        rarity: "Legendary",
      },
      {
        trait_type: "Energy Source",
        value: "Fusion Core AI Engine",
        rarity: "Legendary",
      },
      {
        trait_type: "Special Features",
        value: "Red Cyberpunk Glasses",
        rarity: "Ultra Rare",
      },
      {
        trait_type: "Background",
        value: "Minimalist Grey",
        rarity: "Epic",
      },
      {
        trait_type: "Eyes",
        value: "Cybernetic Vision with Enhanced Targeting",
        rarity: "Ultra Rare",
      },
      {
        trait_type: "Mouth",
        value: "Determined Expression",
        rarity: "Rare",
      },
      {
        display_type: "boost_number",
        trait_type: "Combat Efficiency",
        value: 99,
      },
      {
        display_type: "boost_percentage",
        trait_type: "Stealth Operations",
        value: 92,
      },
    ],
  };

  const formatJSON = (obj: any) => {
    return JSON.stringify(obj, null, 2)
      .replace(/"(\w+)":/g, '<span style="color: #d9534f;">"$1"</span>:')
      .replace(
        /:\s*("[^"]*"|\d+|true|false|null)/g,
        ': <span style="color: #5bc0de;">$1</span>'
      );
  };

  return (
    <>
      {show ? (
        <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-50">
          <div className="relative max-w-[738px] max-h-[738px] w-full h-full p-10 rounded-[40px] overflow-auto bg-black">
            <button
              onClick={onClose}
              className="px-3 py-1 absolute top-5 right-5 flex justify-center items-center gap-2 text-sm rounded-full bg-opacity-50 text-white bg-light-gray"
            >
              <IoMdClose size={18} />
              <span>Close</span>
            </button>

            <pre
              style={{ fontFamily: "monospace", whiteSpace: "pre-wrap" }}
              dangerouslySetInnerHTML={{ __html: formatJSON(jsonData) }}
            />
          </div>
        </div>
      ) : null}
    </>
  );
};

export default MetadataModal;
