import Image from "next/image";
import * as React from "react";

interface ProductCardProps {
  imageUrl: string;
  title: string;
  brand: string;
  description: string;
  socialIcons: string[];
}

const ProductCard: React.FC<ProductCardProps> = ({
  imageUrl,
  title,
  brand,
  description,
  socialIcons,
}) => {
  return (
    <article className="flex gap-5 self-stretch py-3.5 pr-7 pl-3.5 rounded-xl bg-green-300 bg-opacity-20 max-md:flex-wrap max-md:pr-5">
      <div className="flex-auto max-md:max-w-full">
        <div className="flex gap-5 max-md:flex-col max-md:gap-0">
          <div className="flex flex-col w-[22%] max-md:ml-0 max-md:w-full">
            <Image
              loading="lazy"
              src={imageUrl}
              alt="Product"
              className="grow shrink-0 max-w-full aspect-[0.94] w-[212px] max-md:mt-6"
            />
          </div>
          <div className="flex flex-col ml-5 w-[78%] max-md:ml-0 max-md:w-full">
            <div className="flex flex-col self-stretch my-auto text-xs text-white max-md:mt-10 max-md:max-w-full">
              <h2 className="text-4xl font-bold leading-10 max-md:max-w-full">
                {title}
              </h2>
              <p className="mt-1.5 leading-[150%] max-md:max-w-full">
                by {brand}
              </p>
              <p className="mt-1.5 text-sm leading-6 max-md:max-w-full">
                {description}
              </p>
              <a
                href="#"
                className="mt-1.5 leading-6 underline max-md:max-w-full"
              >
                Read more
              </a>
              <button className="justify-center self-start px-3 py-2.5 mt-3 font-medium text-center rounded-md bg-zinc-900">
                View All Collections
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex gap-5 justify-between self-start mt-3.5">
        {socialIcons.map((icon, index) => (
          <Image
            key={index}
            loading="lazy"
            src={icon}
            alt="Social Icon"
            className="shrink-0 aspect-square w-[22px]"
          />
        ))}
      </div>
    </article>
  );
};

export default ProductCard;
