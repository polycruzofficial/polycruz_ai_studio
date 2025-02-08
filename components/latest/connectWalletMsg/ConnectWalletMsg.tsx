import React, { FC } from "react";
import LinkBtn from "../linkBtn/LinkBtn";
import { Button } from "@/components/ui/button";

interface ConnectWalletMsgProps {
  title: string;
}

const ConnectWalletMsg: FC<ConnectWalletMsgProps> = ({ title }) => {
  return (
    <div className="p-5 pt-10 sm:p-10 flex flex-col justify-center items-center text-center">
      <div className="text-2xl md:text-3xl font-semibold text-black dark:text-white">
        {title}
      </div>
      <div className="text-sm mt-4">
        <span className="text-grey">
          By connecting your wallet, you agree to our
        </span>
        &nbsp;&nbsp;
        <LinkBtn
          text="Terms of Service"
          className="text-black dark:text-white text-sm"
          to="/"
        />
        &nbsp;&nbsp;
        <span className="text-grey">and our</span>&nbsp;&nbsp;
        <LinkBtn
          text="Privacy Policy."
          className="text-black dark:text-white text-sm"
          to="/"
        />
      </div>
      <div className="mt-8">
        <Button className="mt-[6px] bg-secondary-dark px-[10px] py-[12px] rounded-[6px] text-white hover:bg-primary-dark">
          {"Connect Wallet"}
        </Button>
      </div>
    </div>
  );
};

export default ConnectWalletMsg;
