import React, { FC } from "react";
import Sun from "public/icons/header/theme-toggle-sun.svg";
import Moon from "public/icons/header/theme-toggle-moon.svg";
import Image from "next/image";
import { useTheme } from "next-themes";

const ThemeSwitcher: FC = () => {
  const { theme, setTheme } = useTheme();
  return (
    <div className="flex items-center">
      <Image
        src={theme === "dark" ? Sun : Moon}
        alt={theme === "dark" ? "Sun" : "Moon"}
        width="24"
        height="24"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="cursor-pointer"
      />
    </div>
  );
};

export default ThemeSwitcher;
