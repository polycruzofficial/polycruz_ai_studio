import { useEffect, useState } from "react";

export const useTitleNo = () => {
  const [Width, setWidth] = useState<number>(0);

  useEffect(() => {
    setWidth(window.innerWidth);

    function handleResize() {
      setWidth(window.innerWidth);
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return Math.floor(Width / 100) + 2;
};
