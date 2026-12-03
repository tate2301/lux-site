import React from "react";
import { ArrowSquareOut } from "@/components/Icons";

export const TESTFLIGHT_URL = "https://testflight.apple.com/join/gvad9v7e";
export const GOOGLE_PLAY_URL =
  "https://play.google.com/store/apps/details?id=zw.co.luxliqour.shop&pcampaignid=web_share";

interface BadgeProps {
  type: "app-store" | "google-play" | "testflight";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function StoreBadge({
  type,
  size = "md",
  href,
}: BadgeProps) {
  if (type === "testflight") {
    const heightClass = {
      sm: "h-10 px-4 gap-2.5",
      md: "h-12 px-5 gap-3",
      lg: "h-14 px-6 gap-3.5",
    }[size];

    return (
      <a
        href={href || TESTFLIGHT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center rounded-xl bg-makro-yellow text-makro-ink hover:bg-makro-yellowHover transition-[background-color,transform] duration-150 hover:scale-[1.02] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow focus-visible:ring-offset-2 focus-visible:ring-offset-[#101010] shadow-sm ${heightClass}`}
        aria-label="Join the Lux Liquor iOS beta on Apple TestFlight"
      >
        <svg
          className="w-5 h-5 fill-current flex-shrink-0"
          viewBox="0 0 384 512"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
        <div className="flex flex-col text-left leading-tight">
          <span className="text-[10px] font-medium uppercase tracking-wider opacity-80">
            iOS Beta on
          </span>
          <span className="text-[15px] font-semibold tracking-tight -mt-0.5 flex items-center gap-1.5">
            TestFlight
            <ArrowSquareOut size={15} weight="duotone" className="opacity-80" />
          </span>
        </div>
      </a>
    );
  }

  const isApple = type === "app-store";
  const src = isApple
    ? "/logos/stores/app-store.svg"
    : "/logos/stores/google-play.svg";
  const alt = isApple
    ? "Download on the App Store"
    : "Get it on Google Play";
  const targetUrl = href || (isApple ? "/download" : GOOGLE_PLAY_URL);
  const isExternal = targetUrl.startsWith("http");

  const heightClass = {
    sm: "h-10",
    md: "h-12",
    lg: "h-14",
  }[size];

  return (
    <a
      href={targetUrl}
      {...(isExternal
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {})}
      className="inline-block transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-makro-yellow rounded-lg"
      aria-label={alt}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className={`${heightClass} w-auto block select-none`}
      />
    </a>
  );
}
