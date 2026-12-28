import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "gold" | "outline" | "ghost" | "ivory";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-maroon-900 text-ivory-50 border border-maroon-900 hover:bg-maroon-800 hover:border-maroon-800 shadow-[var(--shadow-ivory-card)]",
  gold:
    "bg-gold-500 text-maroon-950 border border-gold-400 hover:bg-gold-400 hover:border-gold-300 shadow-[var(--shadow-gold-glow)]",
  outline:
    "bg-transparent text-maroon-900 border border-maroon-900/35 hover:border-maroon-900 hover:bg-maroon-900/5",
  ghost:
    "bg-transparent text-maroon-900 border border-transparent hover:bg-maroon-900/5",
  ivory:
    "bg-ivory-50 text-maroon-900 border border-gold-300/60 hover:bg-gold-100",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.12em]",
  md: "px-6 py-3 text-sm tracking-[0.06em]",
  lg: "px-8 py-3.5 text-sm tracking-[0.08em]",
};

interface ButtonStyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  children: ReactNode;
}

type ButtonAsLink = ButtonStyleProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type ButtonAsButton = ButtonStyleProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

export type ButtonProps = ButtonAsLink | ButtonAsButton;

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    leftIcon,
    rightIcon,
    className,
    children,
  } = props;

  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-full font-medium uppercase transition-all duration-300 ease-[var(--ease-luxury)]",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-500",
    "disabled:pointer-events-none disabled:opacity-50",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (typeof props.href === "string") {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={props.onClick}
          className={classes}
        >
          {leftIcon}
          <span>{children}</span>
          {rightIcon}
        </a>
      );
    }

    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {leftIcon}
        <span>{children}</span>
        {rightIcon}
      </Link>
    );
  }

  const {
    variant: _v,
    size: _s,
    leftIcon: _l,
    rightIcon: _r,
    className: _c,
    children: _ch,
    href: _h,
    type = "button",
    ...rest
  } = props;
  void _v;
  void _s;
  void _l;
  void _r;
  void _c;
  void _ch;
  void _h;

  return (
    <button type={type} className={classes} {...rest}>
      {leftIcon}
      <span>{children}</span>
      {rightIcon}
    </button>
  );
}
