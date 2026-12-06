"use client";

import * as M from "react";
import * as x from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";

export { M, x };
export const xe = motion;

export const Ke = ({
  to,
  ...props
}: { to: string } & Omit<React.ComponentProps<typeof Link>, "href">) => (
  <Link href={to} {...props} />
);

export const fM = motion(Ke);

export const _n = () => ({ pathname: usePathname() });

export const Fx = Swiper;
export const Zx = SwiperSlide;
export const kj = Navigation;
