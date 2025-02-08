import type { LinkProps } from "next/link";
import NextLink from "next/link";

const AnchorLink: React.FC<
  LinkProps & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">
> = ({ href, children, ...props }) => {
  return <NextLink href={href}>{children}</NextLink>;
};

export default AnchorLink;
