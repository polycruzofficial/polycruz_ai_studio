import React, { useState } from "react";
import ConnectWalletMsg from "components/latest/connectWalletMsg/ConnectWalletMsg";
import { Button } from "@/components/ui/button";

const OwnedTab = () => {

  const [isWalletConnect, setIsWalletConnect] = useState(true);

  return (
    <>
      {
        isWalletConnect ?
          <div className="p-5">
            <p className="text-3xl font-semibold text-black dark:text-white">My Collections</p>
            <p className="mt-3 text-sm text-grey">NFT Collections that your own.</p>
            <div className="flex justify-center mt-5 border-t border-light-black-01 dark:border-dark-black-01">
              <div className="pt-8 flex flex-col justify-center items-center">
                <div className="text-sm font-semibold text-black dark:text-white">
                  💼 No Collections Owned
                </div>
                <div className="text-sm mt-2 text-grey">
                  Explore the latest Collections and get your NFT portfolio started.
                </div>
                <div className="mt-8">
                  <Button variant="StrokeToWhite">
                    Explore Collections
                  </Button>
                </div>
              </div>
            </div>
          </div>
          :
          <ConnectWalletMsg title="Connect your wallet" />
      }
    </>
  )
};

export default OwnedTab;
