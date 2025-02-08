import { Button } from "@/components/ui/button";
import Banner from "components/latest/Banner";
import Layout from "components/ui/Layout";
import Image from "next/image";
import React from "react";
import discordIcon from "public/icons/social/discord.svg";
import worldIcon from "public/icons/brands/world.svg";
import { cn } from "lib/utils";
import Link from "next/link";
import brandPlaceHolder from "assets/brands/brandPlaceHolder.svg";
import InfoIcon from "components/Icon/InfoIcon";
import Cards from "components/latest/card/CustomCards";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import HeadingTitle from "components/latest/HeadingTitle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import downIcon from "public/icons/menu/down.svg";

import infoIcon from "public/icons/card/info.svg";
import walletLight from "assets/icons/walletWhite.svg";

import { BarList } from "@tremor/react";
import { DonutChart, Legend } from "@tremor/react";

import { PieChart, Pie, Sector, Cell, ResponsiveContainer } from "recharts";

const buyingData = [
  { name: "Group A", value: 400 },
  { name: "Group B", value: 300 },
  { name: "Group C", value: 300 },
  { name: "Group D", value: 200 },
];
const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const data = [
  {
    name: "Ethereum",
    value: 456,
    // color: "#A49BFF",
    href: "https://twitter.com/tremorlabs",
    // icon: function TwitterIcon() {
    //   return (
    //     <svg
    //       xmlns="http://www.w3.org/2000/svg"
    //       className="mr-2.5 fill-blue-500"
    //       viewBox="0 0 24 24"
    //       width="20"
    //       height="20"
    //     >
    //       <path fill="none" d="M0 0h24v24H0z" />
    //       <path d="M22.162 5.656a8.384 8.384 0 0 1-2.402.658A4.196 4.196 0 0 0 21.6 4c-.82.488-1.719.83-2.656 1.015a4.182 4.182 0 0 0-7.126 3.814 11.874 11.874 0 0 1-8.62-4.37 4.168 4.168 0 0 0-.566 2.103c0 1.45.738 2.731 1.86 3.481a4.168 4.168 0 0 1-1.894-.523v.052a4.185 4.185 0 0 0 3.355 4.101 4.21 4.21 0 0 1-1.89.072A4.185 4.185 0 0 0 7.97 16.65a8.394 8.394 0 0 1-6.191 1.732 11.83 11.83 0 0 0 6.41 1.88c7.693 0 11.9-6.373 11.9-11.9 0-.18-.005-.362-.013-.54a8.496 8.496 0 0 0 2.087-2.165z" />
    //     </svg>
    //   );
    // },
  },
  {
    name: "Crypto-org Chain",
    value: 351,
    href: "https://google.com",
    // icon: function GoogleIcon() {
    //   return (
    //     <svg
    //       xmlns="http://www.w3.org/2000/svg"
    //       className="mr-2.5 fill-slate-500"
    //       viewBox="0 0 24 24"
    //       width="20"
    //       height="20"
    //     >
    //       <path fill="none" d="M0 0h24v24H0z" />
    //       <path d="M3.064 7.51A9.996 9.996 0 0 1 12 2c2.695 0 4.959.99 6.69 2.605l-2.867 2.868C14.786 6.482 13.468 5.977 12 5.977c-2.605 0-4.81 1.76-5.595 4.123-.2.6-.314 1.24-.314 1.9 0 .66.114 1.3.314 1.9.786 2.364 2.99 4.123 5.595 4.123 1.345 0 2.49-.355 3.386-.955a4.6 4.6 0 0 0 1.996-3.018H12v-3.868h9.418c.118.654.182 1.336.182 2.045 0 3.046-1.09 5.61-2.982 7.35C16.964 21.105 14.7 22 12 22A9.996 9.996 0 0 1 2 12c0-1.614.386-3.14 1.064-4.49z" />
    //     </svg>
    //   );
    // },
  },
  {
    name: "Polygon",
    value: 271,
    href: "https://github.com/tremorlabs/tremor",
    // icon: function GitHubIcon() {
    //   return (
    //     <svg
    //       xmlns="http://www.w3.org/2000/svg"
    //       className="mr-2.5 fill-slate-900"
    //       viewBox="0 0 24 24"
    //       width="20"
    //       height="20"
    //     >
    //       <path fill="none" d="M0 0h24v24H0z" />
    //       <path d="M12 2C6.475 2 2 6.475 2 12a9.994 9.994 0 0 0 6.838 9.488c.5.087.687-.213.687-.476 0-.237-.013-1.024-.013-1.862-2.512.463-3.162-.612-3.362-1.175-.113-.288-.6-1.175-1.025-1.413-.35-.187-.85-.65-.013-.662.788-.013 1.35.725 1.538 1.025.9 1.512 2.338 1.087 2.912.825.088-.65.35-1.087.638-1.337-2.225-.25-4.55-1.113-4.55-4.938 0-1.088.387-1.987 1.025-2.688-.1-.25-.45-1.275.1-2.65 0 0 .837-.262 2.75 1.026a9.28 9.28 0 0 1 2.5-.338c.85 0 1.7.112 2.5.337 1.912-1.3 2.75-1.024 2.75-1.024.55 1.375.2 2.4.1 2.65.637.7 1.025 1.587 1.025 2.687 0 3.838-2.337 4.688-4.562 4.938.362.312.675.912.675 1.85 0 1.337-.013 2.412-.013 2.75 0 .262.188.574.688.474A10.016 10.016 0 0 0 22 12c0-5.525-4.475-10-10-10z" />
    //     </svg>
    //   );
    // },
  },
  {
    name: "Solana",
    value: 191,
    href: "https://reddit.com",
    // icon: function RedditIcon() {
    //   return (
    //     <svg
    //       xmlns="http://www.w3.org/2000/svg"
    //       className="mr-2.5 fill-orange-500"
    //       viewBox="0 0 24 24"
    //       width="20"
    //       height="20"
    //     >
    //       <path fill="none" d="M0 0h24v24H0z" />
    //       <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm6.67-10a1.46 1.46 0 0 0-2.47-1 7.12 7.12 0 0 0-3.85-1.23L13 6.65l2.14.45a1 1 0 1 0 .13-.61L12.82 6a.31.31 0 0 0-.37.24l-.74 3.47a7.14 7.14 0 0 0-3.9 1.23 1.46 1.46 0 1 0-1.61 2.39 2.87 2.87 0 0 0 0 .44c0 2.24 2.61 4.06 5.83 4.06s5.83-1.82 5.83-4.06a2.87 2.87 0 0 0 0-.44 1.46 1.46 0 0 0 .81-1.33zm-10 1a1 1 0 1 1 2 0 1 1 0 0 1-2 0zm5.81 2.75a3.84 3.84 0 0 1-2.47.77 3.84 3.84 0 0 1-2.47-.77.27.27 0 0 1 .38-.38A3.27 3.27 0 0 0 12 16a3.28 3.28 0 0 0 2.09-.61.28.28 0 1 1 .39.4v-.04zm-.18-1.71a1 1 0 1 1 1-1 1 1 0 0 1-1.01 1.04l.01-.04z" />
    //     </svg>
    //   );
    // },
  },
];

function Index() {
  const sales = [
    {
      name: "New York",
      sales: 31,
    },
    {
      name: "London",
      sales: 69,
    },
  ];

  const valueFormatter = (number: number) =>
    `$ ${Intl.NumberFormat("us").format(number).toString()}`;

  return (
    <Layout>
      <div
        className={cn(
          "flex relative min-h-[253px]   p-[14px] bg-[#9BE19833]  gap-6 items-center  flex-grow mx-6 rounded-xl overflow-clip"
        )}
      >
        <Image
          src={brandPlaceHolder}
          width={212}
          height={225}
          alt="banner 1"
          className="rounded-xl"
        />
        <div className="flex flex-col gap-3 h-full items-start max-w-[50%]">
          <div className="flex flex-col gap-[6px]">
            <h1 className="text-[38px] font-bold">The Gucci Gail</h1>
            <span className="text-[12px]">by Gucci</span>

            <span className="text-[14px]">
              A Mint Pass granted holders the ability to mint an NFT from the
              10KTF x GUCCI collectionThis Mint Pass came in the form of a
              Digital Magic Globe, gifted by Alessandro Michele to Wagmi-san and
              their respective communities...
            </span>
            <Link href="/" className="underline">
              Read more
            </Link>
          </div>
          <Button className="mt-[6px] bg-secondary-dark px-[10px] py-[12px] rounded-[6px] text-white hover:bg-primary-dark">
            View All Collections
          </Button>
        </div>

        <div className="absolute top-[10px] right-[10px] flex gap-6">
          <Image src={worldIcon} alt="World Icon" height={22} width={22} />
          <Image src={discordIcon} alt="Discord Icon" height={24} width={24} />
        </div>
      </div>

      <Tabs defaultValue="eth" className="w-full px-6 items-end flex flex-col">
        <TabsList className="flex justify-end items-end bg-transparent border-[1px] border-black01">
          <TabsTrigger value="eth">ETH</TabsTrigger>
          <TabsTrigger value="usd">USD</TabsTrigger>
        </TabsList>
        <TabsContent value="eth" className="w-full">
          <div className="grid grid-cols-3 w-full gap-5 ">
            {Array.from({ length: 6 }).map((item, index) => (
              <>
                <Cards key={index} />
              </>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="usd" className="w-full">
          <div className="grid grid-cols-3 w-full gap-5">
            {Array.from({ length: 6 }).map((item, index) => (
              <>
                <Cards key={index} />
              </>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* <div className="grid grid-cols-3 w-full gap-5 p-6">
        {Array.from({ length: 6 }).map((item, index) => (
          <>
            <Cards key={index} />
          </>
        ))}
      </div> */}
      <NFTBrandSection
        title="Opportunity - Fashion"
        sectionTitle="Industry Trends"
      >
        <div className="flex gap-5">
          <div className="p-8 w-full flex-[4]  bg-blackLight rounded-xl flex gap-8">
            <NFTBrandDetailCard
              headingVersion={2}
              className="bg-secondary-dark min-h-[295px] "
              title="Avg spend per item"
            >
              <div className="flex flex-col h-full justify-center items-center">
                <span className="text-[38px] font-bold text-white">$1162</span>
              </div>
            </NFTBrandDetailCard>
            <NFTBrandDetailCard
              headingVersion={2}
              className="bg-secondary-dark "
              title="Avg market cap per collection"
            >
              <div className="flex flex-col h-full justify-center items-center">
                <span className="text-[38px] font-bold text-white">$3.5M</span>
              </div>
            </NFTBrandDetailCard>
            <NFTBrandDetailCard
              headingVersion={2}
              className="bg-secondary-dark flex-[2]"
              title="Popular blockchains"
            >
              <div className="flex flex-col h-full justify-center items-center">
                <BarList
                  data={data}
                  className="mt-2 w-full bg-opacity-100 "
                  // color={"primary-light"}
                />
              </div>
            </NFTBrandDetailCard>
          </div>
          <NFTBrandDetailCard
            title="Projection"
            subtitle={`Web3 Sports Industry \n Estimated Value`}
          >
            <div className="flex flex-col h-full justify-center items-center">
              <span className="text-[38px] font-bold text-white">$41B</span>
              <span className="text-grey font-medium">by 2030</span>
            </div>
          </NFTBrandDetailCard>
        </div>
      </NFTBrandSection>

      {/* Utility Section */}
      <NFTBrandSection title="Utility trends - Fashion" sectionTitle="Utility">
        <div className=" w-full rounded-xl flex gap-8">
          <NFTBrandDetailCard
            headingVersion={2}
            className="bg-blackLight min-h-[295px] "
            title="Collectibles"
          >
            <div className="flex flex-col h-full justify-center items-center">
              <DonutChart
                // showTooltip={false}
                data={sales}
                category="sales"
                index="name"
                // label={`Collecibles \n Value`}
                valueFormatter={valueFormatter}
                colors={["blue", "transparent"]}
                className="w-40 font-bold"
              />
              {/* <Legend
                categories={[
                  "New York",
                  "London",
                  "Hong Kong",
                  "San Francisco",
                  "Singapore",
                ]}
                colors={["blue", "cyan", "indigo", "violet", "fuchsia"]}
                className="max-w-xs"
              /> */}
            </div>
          </NFTBrandDetailCard>
          <NFTBrandDetailCard
            headingVersion={2}
            className="bg-blackLight "
            title="Avg market cap per collection"
          >
            <div className="flex flex-col h-full justify-center items-center">
              <span className="text-[38px] font-bold text-white">$1162</span>
            </div>
          </NFTBrandDetailCard>
          <NFTBrandDetailCard
            headingVersion={2}
            className="bg-blackLight "
            title="Popular blockchains"
          >
            <div className="flex flex-col h-full justify-center items-center">
              <span className="text-[38px] font-bold text-white">$1162</span>
            </div>
          </NFTBrandDetailCard>
          <NFTBrandDetailCard
            headingVersion={2}
            className="bg-blackLight "
            title="Popular blockchains"
          >
            <div className="flex flex-col h-full justify-center items-center">
              <span className="text-[38px] font-bold text-white">$1162</span>
            </div>
          </NFTBrandDetailCard>
        </div>
      </NFTBrandSection>

      <section className="px-6 flex flex-col gap-5">
        <HeadingTitle title={"Wallet Tracker"} />

        <div className="bg-secondary-dark rounded-xl w-full flex flex-col gap-5 p-6">
          <div className="flex w-full relative flex-col gap-[10px] items-start">
            <div className="flex gap-1 items-center">
              <span className="text-[18px] font-medium text-white">
                Purchasing power
              </span>
              <Image src={infoIcon} height={24} width={24} alt="Info Icon" />
            </div>
            <span>
              adidas Originals: Into the Metaverse (Phase 1) holders have this
              wallet balance & distribution
            </span>

            <div className="absolute top-0 right-0 ">
              <div className=" rounded-full w-[200px] bg-primary-light bg-opacity-20 flex items-center gap-4 p-[4px] px-[4px] ">
                <div className="h-[50px] w-[50px] flex items-center justify-center rounded-full bg-primary">
                  <Image
                    src={walletLight}
                    height={24}
                    width={24}
                    alt="Info Icon"
                  />
                </div>
                <span className="text-primary-light text-[1rem] whitespace-nowrap font-medium">
                  Wallet Tracker
                </span>
              </div>
            </div>
          </div>

          <div className="flex gap-8">
            <NFTBrandDetailCard title="Total buying power" className="">
              <DonutChart
                // showTooltip={false}
                data={buyingData}
                category="value"
                index="name"
                // label={`Collecibles \n Value`}
                // valueFormatter={valueFormatter}
                className="w-40 font-bold"
              />
            </NFTBrandDetailCard>
          </div>
        </div>

        <div className="bg-secondary-dark rounded-xl w-full flex flex-col gap-5 p-6">
          <div className="flex w-full relative flex-col gap-[10px] items-start">
            <div className="flex gap-1 items-center">
              <span className="text-[18px] font-medium text-white">
                Purchase intent
              </span>
              <Image src={infoIcon} height={24} width={24} alt="Info Icon" />
            </div>
            <span>
              adidas Originals: Into the Metaverse (Phase 1) holders level of
              intent to purchase a Web3 product in the next 1-3 months
            </span>
          </div>

          <div className="flex gap-8">
            <NFTBrandDetailCard
              headingVersion={2}
              className="bg-blackLight min-h-[295px] "
              title="Collectibles"
            >
              <div className="flex flex-col h-full justify-center items-center">
                <DonutChart
                  // showTooltip={false}
                  data={sales}
                  category="sales"
                  index="name"
                  // label={`Collecibles \n Value`}
                  valueFormatter={valueFormatter}
                  colors={["blue", "transparent"]}
                  className="w-40 font-bold"
                />
                {/* <Legend
                categories={[
                  "New York",
                  "London",
                  "Hong Kong",
                  "San Francisco",
                  "Singapore",
                ]}
                colors={["blue", "cyan", "indigo", "violet", "fuchsia"]}
                className="max-w-xs"
              /> */}
              </div>
            </NFTBrandDetailCard>
            <NFTBrandDetailCard
              headingVersion={2}
              className="bg-blackLight min-h-[295px] "
              title="Collectibles"
            >
              <div className="flex flex-col h-full justify-center items-center">
                <DonutChart
                  // showTooltip={false}
                  data={sales}
                  category="sales"
                  index="name"
                  // label={`Collecibles \n Value`}
                  valueFormatter={valueFormatter}
                  colors={["blue", "transparent"]}
                  className="w-40 font-bold"
                />
                {/* <Legend
                categories={[
                  "New York",
                  "London",
                  "Hong Kong",
                  "San Francisco",
                  "Singapore",
                ]}
                colors={["blue", "cyan", "indigo", "violet", "fuchsia"]}
                className="max-w-xs"
              /> */}
              </div>
            </NFTBrandDetailCard>
            <NFTBrandDetailCard
              headingVersion={2}
              className="bg-blackLight min-h-[295px] "
              title="Collectibles"
            >
              <div className="flex flex-col h-full justify-center items-center">
                <DonutChart
                  // showTooltip={false}
                  data={sales}
                  category="sales"
                  index="name"
                  // label={`Collecibles \n Value`}
                  valueFormatter={valueFormatter}
                  colors={["blue", "transparent"]}
                  className="w-40 font-bold"
                />
                {/* <Legend
                categories={[
                  "New York",
                  "London",
                  "Hong Kong",
                  "San Francisco",
                  "Singapore",
                ]}
                colors={["blue", "cyan", "indigo", "violet", "fuchsia"]}
                className="max-w-xs"
              /> */}
              </div>
            </NFTBrandDetailCard>
            <NFTBrandDetailCard
              headingVersion={2}
              className="bg-blackLight min-h-[295px] "
              title="Collectibles"
            >
              <div className="flex flex-col h-full justify-center items-center">
                <DonutChart
                  // showTooltip={false}
                  data={sales}
                  category="sales"
                  index="name"
                  // label={`Collecibles \n Value`}
                  valueFormatter={valueFormatter}
                  colors={["blue", "transparent"]}
                  className="w-40 font-bold"
                />
                {/* <Legend
                categories={[
                  "New York",
                  "London",
                  "Hong Kong",
                  "San Francisco",
                  "Singapore",
                ]}
                colors={["blue", "cyan", "indigo", "violet", "fuchsia"]}
                className="max-w-xs"
              /> */}
              </div>
            </NFTBrandDetailCard>
            <NFTBrandDetailCard
              headingVersion={2}
              className="bg-blackLight min-h-[295px] "
              title="Collectibles"
            >
              <div className="flex flex-col h-full justify-center items-center">
                <DonutChart
                  // showTooltip={false}
                  data={sales}
                  category="sales"
                  index="name"
                  // label={`Collecibles \n Value`}
                  valueFormatter={valueFormatter}
                  colors={["blue", "transparent"]}
                  className="w-40 font-bold"
                />
                {/* <Legend
                categories={[
                  "New York",
                  "London",
                  "Hong Kong",
                  "San Francisco",
                  "Singapore",
                ]}
                colors={["blue", "cyan", "indigo", "violet", "fuchsia"]}
                className="max-w-xs"
              /> */}
              </div>
            </NFTBrandDetailCard>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export default Index;

interface NFTBrandDetailCardProps {
  className?: string;
  children?: React.ReactNode;
  title: string;
  subtitle?: string;
  headingVersion?: number;
}

const NFTBrandDetailCard = ({
  className,
  children,
  title,
  subtitle,
  headingVersion,
}: NFTBrandDetailCardProps) => {
  return (
    <div
      className={cn(
        "flex flex-col flex-1 p-5 rounded-xl bg-primary-light bg-opacity-20",
        className
      )}
    >
      <div className="flex flex-col gap-[10px]">
        <div
          className={cn(
            "flex gap-1 items-center",
            headingVersion == 2 ? "justify-between" : ""
          )}
        >
          <span
            className={cn(
              "text-[18px] font-semibold text-white",
              headingVersion == 2
                ? "justify-between text-grey text-[16px] font-medium"
                : ""
            )}
          >
            {title}
          </span>
          <Image src={infoIcon} height={24} width={24} alt="Info Icon" />
          {/* <InfoIcon height={24} width={24} /> */}
        </div>
        {subtitle && <span className="text-grey font-medium">{subtitle}</span>}
      </div>
      {children}
    </div>
  );
};

interface NFTBrandSectionProps {
  title: string;
  className?: string;
  sectionTitle: string;
  children?: React.ReactNode;
}

const NFTBrandSection = ({
  title,
  className,
  sectionTitle,
  children,
}: NFTBrandSectionProps) => {
  return (
    <section className="px-6 flex flex-col gap-5">
      <HeadingTitle title={sectionTitle} />
      <div className="bg-secondary-dark rounded-xl w-full flex flex-col gap-5 p-6">
        {/* TODO Header of Section need seperate component  */}
        <div className="justify-between flex">
          <span className="text-[18px] font-medium">{title}</span>
          <DropdownMenu>
            <DropdownMenuTrigger className="text-light-text-color py-[5px] pl-[10px] pr-[6px] border border-black01 rounded-lg flex items-center justify-between min-w-[120px]">
              <span>Fashion</span>{" "}
              <Image
                src={downIcon}
                alt="DropDown Icon"
                height={24}
                width={24}
              />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Billing</DropdownMenuItem>
              <DropdownMenuItem>Team</DropdownMenuItem>
              <DropdownMenuItem>Subscription</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {children}
      </div>
    </section>
  );
};
