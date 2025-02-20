import { cn } from "lib/utils";
import React, { FC, PropsWithChildren, useState } from "react";

import NewDrawer from "./NewDrawer";
import NetworkWarning from "./NetworkWarning";
import Header from "components/header/Header";

type Props = PropsWithChildren & {
  noPadding?: boolean;
  header?: React.ReactNode;
};

const Layout: FC<Props> = ({ children }) => {
  const [isMenuExpanded, setIsMenuExpanded] = useState(false);

  return (
    <>
      <NetworkWarning />
      <main
        className={cn(
          "flex max-w-screen h-screen overflow-hidden bg-black antialiased font-inter"
        )}
      >
        <nav
          className={`z-50 mt-[57px] lg:mt-auto w-full sm:w-auto h-screen 
                        fixed shrink-0 overflow-y-auto overflow-x-hidden transition-[width] lg:block ${
                          isMenuExpanded ? "block" : "hidden"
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

          <div
            className={`flex-1 flex flex-col overflow-hidden overflow-y-auto`}
          >
            {children}
          </div>
        </div>
      </main>
    </>
  );
};

export default React.memo(Layout);
