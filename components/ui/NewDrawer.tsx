import routes from "config/router";
import Image from "next/image";
import React, { useEffect, useState } from "react";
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
  subItems?: NavListProps[];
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
  const [expandedMenus, setExpandedMenus] = useState<{
    [key: string]: boolean;
  }>({});

  const handleMouseEnter = () => {
    setIsMenuExpanded(true);
  };

  const handleMouseLeave = () => {
    setIsMenuExpanded(false);
  };

  const toggleSubMenu = (link: string, hasSubItems: boolean) => {
    setExpandedMenus((prev) => ({ ...prev, [link]: !prev[link] }));
    router.push(link);
  };

  const checkUrl = (link: string) => {
    if (link == "/") {
      return router.pathname == link;
    } else {
      return router.pathname.includes(link);
    }
  };

  useEffect(() => {
    const newExpandedMenus: { [key: string]: boolean } = {};
    baseNavItems.forEach((item) => {
      if (
        router.pathname.includes(item.link) ||
        item.subItems?.some((subItem) => router.pathname.includes(subItem.link))
      ) {
        newExpandedMenus[item.link] = true;
      }
    });
    setExpandedMenus(newExpandedMenus);
  }, [router.pathname]);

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
      subItems: [
        {
          logo: (
            <ExploreIcon
              className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
                checkUrl(routes.audioStandard)
                  ? "dark:fill-dark-primary-light fill-primary"
                  : "fill-grey"
              }`}
            />
          ),
          link: routes.audioStandard,
          title: "Audio Standard",
          display: true,
        },
        {
          logo: (
            <ExploreIcon
              className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
                checkUrl(routes.audioPro)
                  ? "dark:fill-dark-primary-light fill-primary"
                  : "fill-grey"
              }`}
            />
          ),
          link: routes.audioPro,
          title: "Pro Audio",
          display: true,
        },
      ],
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
      subItems: [
        {
          logo: (
            <ExploreIcon
              className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
                checkUrl(routes.videoStandard)
                  ? "dark:fill-dark-primary-light fill-primary"
                  : "fill-grey"
              }`}
            />
          ),
          link: routes.videoStandard,
          title: "Video Standard",
          display: true,
        },
        {
          logo: (
            <ExploreIcon
              className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
                checkUrl(routes.videoCinematic)
                  ? "dark:fill-dark-primary-light fill-primary"
                  : "fill-grey"
              }`}
            />
          ),
          link: routes.videoCinematic,
          title: "Video Cinematic",
          display: true,
        },
        {
          logo: (
            <ExploreIcon
              className={`fill-grey dark:hover:fill-dark-primary-light hover:fill-primary ${
                checkUrl(routes.videoCinematic)
                  ? "dark:fill-dark-primary-light fill-primary"
                  : "fill-grey"
              }`}
            />
          ),
          link: routes.videoShort,
          title: "Video Short",
          display: true,
        },
      ],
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
        {navList.map((item) => (
          <div key={item.link} className="w-full">
            <button
              className={cn(
                `px-4 py-3 items-center ${
                  isMenuExpanded ? "justify-start" : "justify-center"
                } group-hover:pl-[14px] w-full flex min-h-[44px] transition-colors duration-200 ease-in-out 
                group-hover:pr-[41px] text-grey dark:hover:text-white dark:hover:bg-dark-black-01 hover:bg-light-black-01 hover:text-black`,
                checkUrl(item.link) || expandedMenus[item.link]
                  ? "border-r-2 dark:border-dark-primary-light dark:bg-dark-black-01 border-light-primary-light bg-light-black-01"
                  : ""
              )}
              onClick={() => toggleSubMenu(item.link, !!item.subItems)}
            >
              <div
                className={`inline-flex items-center w-auto ${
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
            </button>
            {item.subItems && expandedMenus[item.link] && (
              <div className="ml-6 flex flex-col gap-3">
                {item.subItems.map((subItem) => (
                  <button
                    key={subItem.link}
                    className={cn(
                      `first-of-type:mt-3 p-2 flex items-center transition-colors duration-200 ease-in-out text-grey dark:hover:text-white dark:hover:bg-dark-black-01 hover:bg-light-black-01 hover:text-black`,
                      checkUrl(subItem.link) ? "bg-dark-black-01" : ""
                    )}
                    onClick={() => toggleSubMenu(subItem.link, false)}
                  >
                    {subItem.logo}
                    {isMenuExpanded && (
                      <span className="ml-2">{subItem.title}</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default NewDrawer;
