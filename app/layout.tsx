import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Polycruz Mint",
  description: "Polycruz Mint",
};

interface RootLayoutProps {
  children: React.ReactNode;
}

const RootLayout: React.FC<RootLayoutProps> = ({ children }) => {
  return (
    <html lang="en">
      <body>
        <div className="h-screen flex"></div>
      </body>
    </html>
  );
};

export default RootLayout;
