"use client";

import Image from "next/image";
import Link from "next/link";
import { FC } from "react";

interface ProductCardProps {
  title: string;
  subtitle?: string;
  price: string;
  currency?: string;
  imageSrc: string;
  discount?: string;
  buttonText: string;
  buttonLink: string;
}

const ProductCard: FC<ProductCardProps> = ({
  title,
  subtitle,
  price,
  currency = "USD",
  imageSrc,
  discount,
  buttonText,
  buttonLink,
}) => (
  <div className="relative overflow-hidden rounded-lg bg-white shadow-md">
    {discount && (
      <div className="absolute right-2 top-2 z-10 rounded bg-yellow-500 px-2 py-1 text-xs font-bold text-white">
        {discount} OFF
      </div>
    )}
    <div className="flex h-full flex-col justify-between p-4">
      <div className="mb-4">
        {subtitle && <p className="text-xs font-medium text-yellow-500">{subtitle}</p>}
        <h3 className="mb-1 text-lg font-bold text-gray-900">{title}</h3>
        <div className="flex items-center">
          <span className="text-lg font-bold text-gray-900">
            {currency === "USD" ? "$" : currency} {price}
          </span>
        </div>
      </div>
      <div className="relative mx-auto mb-4 h-32 w-32 sm:h-40 sm:w-40">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-contain"
          sizes="(max-width: 640px) 128px, 160px"
          priority
        />
      </div>
      <Link
        href={buttonLink}
        className="flex w-full items-center justify-center rounded-md bg-orange-500 px-4 py-2 text-center text-sm font-medium text-white transition-colors hover:bg-orange-600"
      >
        {buttonText}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="ml-2 h-4 w-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M14 5l7 7m0 0l-7 7m7-7H3"
          />
        </svg>
      </Link>
    </div>
  </div>
);

interface ServiceFeatureProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceFeature: FC<ServiceFeatureProps> = ({ icon, title, description }) => (
  <div className="flex items-center gap-3 p-2">
    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border border-gray-200">
      {icon}
    </div>
    <div>
      <h4 className="text-sm font-semibold text-gray-900">{title}</h4>
      <p className="text-xs text-gray-500">{description}</p>
    </div>
  </div>
);

interface BannerProps {
  featuredProducts?: ProductCardProps[];
  showServices?: boolean;
}

const Banner: FC<BannerProps> = ({
  featuredProducts = [
    {
      title: "Xbox Consoles",
      subtitle: "THE BEST PLACE TO PLAY",
      price: "299",
      imageSrc: "/images/xbox-console.svg", // Updated path to our SVG
      buttonText: "SHOP NOW",
      buttonLink: "/products/xbox",
    },
    {
      title: "Google Pixel 6 Pro",
      subtitle: "SUMMER SALES",
      price: "699",
      discount: "25%",
      imageSrc: "/images/pixel-phone.svg", // Updated path to our SVG
      buttonText: "SHOP NOW",
      buttonLink: "/products/pixel",
    },
    {
      title: "Xiaomi FlipBuds Pro",
      price: "299",
      imageSrc: "/images/flipbuds.svg", // Updated path to our SVG
      buttonText: "SHOP NOW",
      buttonLink: "/products/flipbuds",
    },
  ],
  showServices = true,
}) => {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8">
      {/* Main Banner Section */}
      <div className="mb-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* Main Product - Takes full width on mobile, half on tablet, 1/3 on desktop */}
        <div className="relative overflow-hidden rounded-lg bg-slate-100 p-6 md:col-span-1 lg:col-span-2">
          <div className="flex flex-col justify-between md:flex-row md:items-center">
            <div className="mb-6 md:mb-0 md:max-w-xs">
              <p className="text-xs font-medium uppercase text-blue-600">
                {featuredProducts[0].subtitle}
              </p>
              <h2 className="mb-4 text-3xl font-bold text-gray-900">
                {featuredProducts[0].title}
              </h2>
              <p className="mb-6 text-sm text-gray-600">
                Save up to 50% on select Xbox games. Get 3 months of PC Game Pass for $2 USD.
              </p>
              <Link
                href={featuredProducts[0].buttonLink}
                className="inline-flex items-center rounded-md bg-orange-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-orange-600"
              >
                {featuredProducts[0].buttonText}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-2 h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>
            <div className="relative h-48 w-full md:h-64 md:w-64 lg:h-80 lg:w-80">
              <div className="absolute right-0 top-1/2 flex h-16 w-16 -translate-y-1/2 items-center justify-center rounded-full bg-blue-500 text-white md:h-20 md:w-20">
                <span className="text-lg font-bold md:text-xl">${featuredProducts[0].price}</span>
              </div>
              <Image
                src={featuredProducts[0].imageSrc}
                alt={featuredProducts[0].title}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                priority
              />
            </div>
          </div>
          <div className="mt-4 flex justify-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-gray-800"></span>
            <span className="h-2 w-2 rounded-full bg-gray-300"></span>
            <span className="h-2 w-2 rounded-full bg-gray-300"></span>
          </div>
        </div>

        {/* Side Products - Stack vertically */}
        <div className="flex flex-col space-y-4">
          {featuredProducts.slice(1, 3).map((product, index) => (
            <ProductCard key={index} {...product} />
          ))}
        </div>
      </div>

      {/* Services Section */}
      {showServices && (
        <div className="grid grid-cols-2 gap-2 rounded-lg border border-gray-200 bg-white p-4 md:grid-cols-4">
          <ServiceFeature
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                />
              </svg>
            }
            title="FASTED DELIVERY"
            description="Delivery in 24 H"
          />
          <ServiceFeature
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            }
            title="24 HOURS RETURN"
            description="100% money-back guarantee"
          />
          <ServiceFeature
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            }
            title="SECURE PAYMENT"
            description="Your money is safe"
          />
          <ServiceFeature
            icon={
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                />
              </svg>
            }
            title="SUPPORT 24/7"
            description="Live contact/message"
          />
        </div>
      )}
    </div>
  );
};

export default Banner;