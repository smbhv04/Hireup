"use client";

import React, { useState } from "react";
import Link from "next/link";
import { StyleProvider } from "./ui/StyleProvider";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "outline" | "ghost";
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export default function MagneticButton({
  children,
  className = "",
  variant = "default",
  href,
  onClick,
  type = "button",
}: MagneticButtonProps) {
  const [isHovered, setIsHovered] = useState(false);

  const buttonClasses = `relative px-6 py-3 rounded-full transition-all duration-300 ${
    variant === "default"
      ? "bg-accent text-white hover:bg-accent/90"
      : variant === "outline"
      ? "border border-accent text-accent hover:bg-accent/10"
      : "text-accent hover:bg-accent/5"
  } ${className}`;

  if (href) {
    return (
      <StyleProvider>
        <Link
          href={href}
          className={buttonClasses}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <span className="relative z-10 font-ibm-plex font-medium">
            {children}
          </span>
          {isHovered && (
            <div className="absolute inset-0 rounded-full bg-accent/20" />
          )}
        </Link>
      </StyleProvider>
    );
  }

  return (
    <StyleProvider>
      <button
        type={type}
        onClick={onClick}
        className={buttonClasses}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <span className="relative z-10 font-ibm-plex font-medium">
          {children}
        </span>
        {isHovered && (
          <div className="absolute inset-0 rounded-full bg-accent/20" />
        )}
      </button>
    </StyleProvider>
  );
}
