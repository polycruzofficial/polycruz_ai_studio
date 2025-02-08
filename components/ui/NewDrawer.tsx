import routes from "config/router";
import Image from "next/image";
import React from "react";
import Link from "next/link";
import navLogo from "public/icons/logo.svg";
import { useRouter } from "next/router";
import { cn } from "lib/utils";
import { ConnectWalletButton } from "components/ConnectWalletButton";
import ExploreIcon from "components/Icon/ExploreIcon";
import WalletPortfolioIcon from "components/Icon/WalletPortfolioIcon";
import { useActiveWalletConnectionStatus } from "thirdweb/react";

interface NavListProps {
  logo: JSX.Element;
  link: string;
  title: string;
  display: boolean;
}

function NewDrawer({
  className,
  isMenuExpanded,
  setIsMenuExpanded,
  ...props
}: {
  className?: string;
  isMenuExpanded: boolean;
  setIsMenuExpanded: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const router = useRouter();
  const connectionStatus = useActiveWalletConnectionStatus();
  const isWalletConnected = connectionStatus === "connected";

  const handleMouseEnter = () => {
    setIsMenuExpanded(true);
  };

  const handleMouseLeave = () => {
    setIsMenuExpanded(false);
  };

  const checkUrl = (link: string) => {
    if (link == "/") {
      return router.pathname == link;
    } else {
      return router.pathname.includes(link);
    }
  };

  const baseNavItems: NavListProps[] = [
    {
      logo: (
        <ExploreIcon
          className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
            checkUrl(routes.home)
              ? "dark:fill-dark-primary-light fill-primary"
              : "fill-grey"
          }`}
        />
      ),
      link: routes.home,
      title: "Home",
      display: true,
    },
    {
      logo: (
        <ExploreIcon
          className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
            checkUrl(routes.nftCraft)
              ? "dark:fill-dark-primary-light fill-primary"
              : "fill-grey"
          }`}
        />
      ),
      link: routes.nftCraft,
      title: "NFTCraft",
      display: true,
    },
    {
      logo: (
        <ExploreIcon
          className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
            checkUrl(routes.digiCraft)
              ? "dark:fill-dark-primary-light fill-primary"
              : "fill-grey"
          }`}
        />
      ),
      link: routes.digiCraft,
      title: "DigiCraft",
      display: true,
    },
    {
      logo: (
        <ExploreIcon
          className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
            checkUrl(routes.traitCraft)
              ? "dark:fill-dark-primary-light fill-primary"
              : "fill-grey"
          }`}
        />
      ),
      link: routes.traitCraft,
      title: "TraitCraft",
      display: true,
    },
    {
      logo: (
        <ExploreIcon
          className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
            checkUrl(routes.audio)
              ? "dark:fill-dark-primary-light fill-primary"
              : "fill-grey"
          }`}
        />
      ),
      link: routes.audio,
      title: "Audio",
      display: true,
    },
    {
      logo: (
        <ExploreIcon
          className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
            checkUrl(routes.video)
              ? "dark:fill-dark-primary-light fill-primary"
              : "fill-grey"
          }`}
        />
      ),
      link: routes.video,
      title: "Video",
      display: true,
    },
    {
      logo: (
        <ExploreIcon
          className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
            checkUrl(routes.exportAssets)
              ? "dark:fill-dark-primary-light fill-primary"
              : "fill-grey"
          }`}
        />
      ),
      link: routes.exportAssets,
      title: "Export Assets",
      display: true,
    },
    {
      logo: (
        <ExploreIcon
          className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
            checkUrl(routes.settings)
              ? "dark:fill-dark-primary-light fill-primary"
              : "fill-grey"
          }`}
        />
      ),
      link: routes.settings,
      title: "Settings",
      display: true,
    },
    /* {
      logo: (
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 24 24" 
          className={`w-6 h-6 fill-grey dark:hover:fill-dark-primary-light hover:fill-primary
            ${
              checkUrl(routes.watchlist)
                ? "dark:fill-dark-primary-light fill-primary"
                : "fill-grey"
            }`}
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>
      ),
      link: routes.watchlist,
      title: "Compare",
      display: true,
    } */
  ];

  const walletNavItems: NavListProps[] = isWalletConnected
    ? [
        {
          logo: (
            <WalletPortfolioIcon
              className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary
                    ${
                      checkUrl(routes.walletPortfolio)
                        ? "dark:fill-dark-primary-light fill-primary"
                        : "fill-grey"
                    }`}
            />
          ),
          link: routes.walletPortfolio,
          title: "Profile",
          display: true,
        },
      ]
    : [];

  const navList = [...baseNavItems, ...walletNavItems];

  return (
    <div
      className={cn(
        `h-screen group dark:bg-dark-secondary-dark dark:text-white border-r-2 dark:border-dark-black-01 border-light-black-01 bg-white-light
                  flex flex-col transition-all duration-300 ease-in-out w-full overflow-x-hidden
                  ${
                    isMenuExpanded
                      ? "items-start w-full sm:w-56"
                      : "sm:w-[4.6rem]"
                  }
              `,
        className
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div className="hidden lg:flex w-full items-center justify-center group-hover:justify-start p-4 gap-2">
        <Image
          src={navLogo}
          alt="logo"
          className="w-7 h-7 xs:w-8.5 xs:h-8.5 lg:w-10 lg:h-10"
        />
        {isMenuExpanded && (
          <span className="font-sans-serif text-base xs:text-xl font-extrabold dark:text-white">
            Polycruz
          </span>
        )}
      </div>

      <div className="justify-start items-center gap-2.5 px-4 py-3 lg:hidden flex">
        <ConnectWalletButton />
      </div>

      <div className="flex gap-3 flex-col justify-center items-center w-full">
        {navList.map((item, index) => (
          <Link
            href={item.link}
            className={cn(
              `px-4 py-3 items-center ${
                isMenuExpanded ? "justify-start" : "justify-center"
              } group-hover:pl-[14px] w-full flex min-h-[44px] transition-colors duration-200 ease-in-out 
                group-hover:pr-[41px] text-grey dark:hover:text-white dark:hover:bg-dark-black-01 hover:bg-light-black-01 hover:text-black`,
              checkUrl(item.link)
                ? "border-r-2 dark:border-dark-primary-light dark:bg-dark-black-01 border-light-primary-light bg-light-black-01"
                : ""
            )}
            key={item.link}
          >
            <div
              className={`inline-flex items-center w-auto  ${
                checkUrl(item.link) && "dark:text-white text-black"
              }`}
            >
              {item.logo}
              <span
                className={cn(
                  `whitespace-nowrap ml-2 text-sm truncate ${
                    isMenuExpanded ? "inline-block" : "hidden"
                  }`
                )}
              >
                {item.title}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default NewDrawer;
