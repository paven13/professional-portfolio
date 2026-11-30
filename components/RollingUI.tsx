"use client";

import React from "react";
import Link from "next/link";

interface RollingTextProps {
  label: string;
  heightClass?: string;
  leadingClass?: string;
}

export function RollingText({
  label,
  heightClass = "h-[1.25em]",
  leadingClass = "leading-[1.25em]",
}: RollingTextProps) {
  return (
    <span className={`rolling-wrap ${heightClass}`}>
      <span className="rolling-inner">
        <span className={leadingClass}>{label}</span>
        <span className={leadingClass} aria-hidden="true">
          {label}
        </span>
      </span>
    </span>
  );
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
      className={`rolling-trigger group relative inline-flex items-center text-sm font-medium tracking-wide transition-colors ${className}`}
      aria-current={active ? "page" : undefined}
    >
      <RollingText label={label} />
      {active && (
        <span
          aria-hidden="true"
          className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-[#E59A3C]"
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
      ? "border-2 border-[#E59A3C] bg-[#E59A3C] text-[#0C0C0C] hover:bg-transparent hover:text-[#E59A3C]"
      : "border-2 border-white/90 bg-transparent text-white hover:border-white";

  const content = (
    <RollingText
      label={label}
      heightClass="h-[1.3em]"
      leadingClass="leading-[1.3em]"
    />
  );

  const sharedClasses = `rolling-trigger inline-flex h-[52px] items-center justify-center rounded-full px-9 text-[15px] font-medium tracking-wide transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${baseClasses} ${className}`;

  if (href) {
    return (
      <Link href={href} className={sharedClasses}>
        {content}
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
      {content}
    </button>
  );
}
