import React from "react";

interface BadgeProps {
  type: "app-store" | "google-play";
  size?: "sm" | "md" | "lg";
  href?: string;
}

export function StoreBadge({
  type,
  size = "md",
  href = "#download",
}: BadgeProps) {
  const isApple = type === "app-store";
  const src = isApple
    ? "/logos/stores/app-store.svg"
    : "/logos/stores/google-play.svg";
  const alt = isApple
    ? "Download on the App Store"
    : "Get it on Google Play";

  const heightClass = {
    sm: "h-10",
    md: "h-12",
    lg: "h-14",
  }[size];

  return (
    <a
      href={href}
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
