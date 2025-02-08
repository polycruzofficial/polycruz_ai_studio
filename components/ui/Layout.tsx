import React, { FC, PropsWithChildren, useState } from "react";
import NetworkWarning from "./NetworkWarning";

import NewDrawer from "./NewDrawer";
import { cn } from "lib/utils";

import Footer from "components/latest/footer/Footer";
import Header from "components/header/Header";
import NftCategoryFooter from "components/latest/footer/NftCategoryFooter";
import { useRouter } from "next/router";
import RightSidebar from "pages/trendingCollections/rightSidebar/RightSidebar";

type Props = PropsWithChildren & {
  noPadding?: boolean;
  header?: React.ReactNode;
};

const Layout: FC<Props> = ({ children, header, noPadding = false }) => {

  const router = useRouter();
  const { pathname } = router;

  const isTrendingCollectionsPage =
    pathname === '/trendingCollections' || pathname.startsWith('/trendingCollections/');

  const [isMenuExpanded, setIsMenuExpanded] = useState(false);

  return (
    <>
      <NetworkWarning />
      <main
        className={cn(
          "flex max-w-screen h-screen overflow-hidden  bg-light-black-light dark:bg-dark-black-light antialiased font-inter"
        )}
      >
        <nav
          className={`z-50 mt-[57px] lg:mt-auto w-full sm:w-auto h-screen 
                        fixed shrink-0 overflow-y-auto overflow-x-hidden transition-[width] lg:block ${isMenuExpanded ? "block" : "hidden"
            }`}
        >
          <NewDrawer
            isMenuExpanded={isMenuExpanded}
            setIsMenuExpanded={setIsMenuExpanded}
          />
        </nav>

        <div className="flex flex-col max-w-full w-full overflow-hidden lg:ml-[72px]">
          <Header
            isMenuExpanded={isMenuExpanded}
            setIsMenuExpanded={setIsMenuExpanded}
          />

          {/* <div className={`h-full flex flex-col overflow-hidden overflow-y-auto 
                            ${isTrendingCollectionsPage && (isNftCategorySidebarOpen ? 'lg:mr-[400px]' : 'md:mr-12')}`}> */}
          {/* <div className={`h-full flex flex-col overflow-hidden overflow-y-auto ${isTrendingCollectionsPage && 'md:mr-8 '}`}>
            <div className="flex flex-row">
              <div className="flex flex-col w-full ">
                {children}
              </div>
              {isTrendingCollectionsPage && <RightSidebar />}
            </div>
            {isTrendingCollectionsPage ? <NftCategoryFooter /> : <Footer />}
          </div> */}

          {/* <div className={`h-full flex flex-col overflow-hidden overflow-y-auto ${isTrendingCollectionsPage && 'md:mr-8 '}`}>
            <div className="flex flex-row">
              <div className="flex flex-col w-full">
                {children}
              </div>
              {isTrendingCollectionsPage && <RightSidebar />}
            </div>
            {isTrendingCollectionsPage ? <NftCategoryFooter /> : <Footer />}
          </div> */}

          <div className={`h-full flex flex-col overflow-hidden overflow-y-auto`}>
            {children}
          </div>
          {/* disable right side bar */}
          {/* <div className={`h-full flex flex-col overflow-hidden overflow-y-auto ${isTrendingCollectionsPage && "md:mr-8"}`}>
            {children}
            {isTrendingCollectionsPage && <RightSidebar />}
          </div> */}
          {/* <div className={`${isTrendingCollectionsPage && "md:mr-8 "}`}>
            {isTrendingCollectionsPage ? <NftCategoryFooter /> : <Footer />}
          </div> */}
        </div>
      </main>
    </>
  );
};

export default React.memo(Layout);
