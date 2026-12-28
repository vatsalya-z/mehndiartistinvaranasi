import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type ContainerSize = "narrow" | "default" | "wide";

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: "max-w-4xl",
  default: "max-w-7xl",
  wide: "max-w-[88rem]",
};

interface ContainerProps {
  children: ReactNode;
  size?: ContainerSize;
  className?: string;
}

export function Container({
  children,
  size = "default",
  className,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-12",
        SIZE_CLASSES[size],
        className
      )}
    >
      {children}
    </div>
  );
}
