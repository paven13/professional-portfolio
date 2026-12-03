"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface RollingTextProps {
  label: string;
  heightClass?: string;
  leadingClass?: string;
}

export function RollingText({ label }: RollingTextProps) {
  return <span className="link-underline">{label}</span>;
}

interface RollingLinkProps {
  href: string;
  label: string;
  className?: string;
  active?: boolean;
  onClick?: () => void;
}

export function RollingLink({
  href,
  label,
  className = "",
  active = false,
  onClick,
}: RollingLinkProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`rolling-trigger group relative inline-flex items-center text-sm font-medium tracking-wide transition-colors duration-200 ${className}`}
      aria-current={active ? "page" : undefined}
    >
      <RollingText label={label} />
      {active && (
        <motion.span
          layoutId="nav-active-dot"
          transition={{ type: "spring", stiffness: 380, damping: 30 }}
          aria-hidden="true"
          className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#4F5D34] ring-1 ring-[#F2EFE6]/30"
        />
      )}
    </Link>
  );
}

interface RollingButtonProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  label: string;
  disabled?: boolean;
  className?: string;
  variant?: "outline" | "amber";
}

export function RollingButton({
  href,
  onClick,
  type = "button",
  label,
  disabled = false,
  className = "",
  variant = "outline",
}: RollingButtonProps) {
  const baseClasses =
    variant === "amber"
      ? "border-2 border-[#4F5D34] bg-[#4F5D34] text-[#F2EFE6] hover:-translate-y-0.5 hover:bg-transparent hover:text-[#F2EFE6]"
      : "border-2 border-[#F2EFE6]/85 bg-transparent text-[#F2EFE6] hover:-translate-y-0.5 hover:border-[#4F5D34] hover:bg-[#4F5D34] hover:text-[#F2EFE6]";

  const sharedClasses = `inline-flex h-[52px] items-center justify-center rounded-full px-9 text-[15px] font-medium tracking-wide transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-not-allowed disabled:opacity-50 ${baseClasses} ${className}`;

  if (href) {
    return (
      <Link href={href} className={sharedClasses}>
        <span>{label}</span>
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={sharedClasses}
    >
      <span>{label}</span>
    </button>
  );
}
