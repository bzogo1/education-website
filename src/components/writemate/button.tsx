"use client";

import type { ReactNode } from "react";
import { xe, fM } from "./runtime";

export const AnimatedButton = ({
  text,
  children,
  className,
  to,
  onClick,
}: {
  text?: ReactNode;
  children?: ReactNode;
  className?: string;
  to?: string;
  onClick?: () => void;
}) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Component: any = to ? fM : xe.button;
  const content = text || children;
  return (
    <Component
      to={to}
      className={`cursor-pointer relative overflow-hidden group inline-flex items-center justify-center ${className}`}
      onClick={onClick}
      initial="initial"
      whileHover="hover"
    >
      <span className="block relative h-full w-full overflow-hidden">
        <xe.span
          className="flex h-full w-full items-center justify-center"
          variants={{
            initial: { y: 0 },
            hover: { y: "-100%" },
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {content}
        </xe.span>
        <xe.span
          className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
          variants={{
            initial: { y: "100%" },
            hover: { y: 0 },
          }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
        >
          {content}
        </xe.span>
      </span>
    </Component>
  );
};
