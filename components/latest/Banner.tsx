import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Image from "next/image";
import banner1 from "assets/images/banner1.svg";
import banner2 from "assets/images/banner2.svg";
import banner3 from "assets/images/banner3.svg";

interface BannerProps {
  title: string | JSX.Element;
  subtitle?: string;
  buttonText?: string;
  className?: string;
  titleClass?: string;
  subtitleClass?: string;
  buttonClass?: string;
  image?: any;
  imageClass?: string;
  containerClass?: string;
  contentClass?: string;
  imageContainerClass?: string;
  height?: string;
  width?: string;
  imageWidth?: number;
  imageHeight?: number;
  autoSlide?: boolean;
  slideInterval?: number;
  onClick?: () => void;
  onImageClick?: () => void;
  disabled?: boolean;
  showButton?: boolean;
  customButton?: React.ReactNode;
  overlayClass?: string;
  imageAlt?: string;
  priority?: boolean;
  children?: React.ReactNode;
}

const Banner = ({
  title,
  subtitle,
  buttonText,
  className,
  titleClass,
  subtitleClass,
  buttonClass,
  image,
  imageClass,
  containerClass,
  contentClass,
  imageContainerClass,
  height = "200px",
  width = "100%",
  imageWidth = 1392,
  imageHeight = 189,
  autoSlide = true,
  slideInterval = 5000,
  onClick,
  onImageClick,
  disabled = false,
  showButton = true,
  customButton,
  overlayClass,
  imageAlt = "Banner Image",
  priority = true,
  children
}: BannerProps) => {
  const bannerImages = [banner1, banner2, banner3];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (!autoSlide) return;
    
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === bannerImages.length - 1 ? 0 : prevIndex + 1
      );
    }, slideInterval);

    return () => clearInterval(interval);
  }, [autoSlide, slideInterval]);

  const handleClick = () => {
    if (!disabled && onClick) {
      onClick();
    }
  };

  const handleImageClick = () => {
    if (!disabled && onImageClick) {
      onImageClick();
    }
  };

  return (
    <div
      className={cn(
        "relative rounded-xl flex justify-between items-center overflow-hidden",
        containerClass,
        className
      )}
      style={{ height, width }}
      onClick={handleClick}
    >
      <Image
        src={bannerImages[currentImageIndex]}
        alt="Banner Background"
        className={cn(
          "absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-500",
          overlayClass
        )}
        width={imageWidth}
        height={imageHeight}
        priority={priority}
      />

      <div className={cn(
        "relative flex flex-col max-w-[60%] items-start justify-center gap-2 px-3 sm:px-4 py-3 md:px-7 md:py-5 z-10",
        contentClass
      )}>
        <div className={cn("lg:text-4xl font-sans-serif font-semibold", titleClass)}>
          {title}
        </div>
        {subtitle && (
          <span className={cn("text-sm md:text-base text-white", subtitleClass)}>
            {subtitle}
          </span>
        )}
        {showButton && buttonText && !customButton && (
          <Button
            className={cn(
              "px-3 py-2.5 text-xs font-medium rounded-md justify-center items-center gap-0.5 flex bg-black hover:bg-black/90 text-white",
              buttonClass
            )}
            disabled={disabled}
          >
            {buttonText}
          </Button>
        )}
        {customButton}
        {children}
      </div>

      {image && (
        <div 
          className={cn(
            "relative flex items-center justify-center h-full z-10 pr-16",
            imageContainerClass
          )}
          onClick={handleImageClick}
        >
          <Image
            src={image}
            alt={imageAlt}
            className={cn(
              "w-28 h-20 sm:h-28 sm:w-44 md:w-56 md:h-36 lg:h-48 object-contain",
              imageClass
            )}
          />
        </div>
      )}
    </div>
  );
};

export default Banner;