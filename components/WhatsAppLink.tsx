"use client";

import { track } from "@vercel/analytics";
import type { AnchorHTMLAttributes, ReactNode } from "react";

export type WhatsAppLocation =
  | "header"
  | "hero"
  | "fab"
  | "final_cta"
  | "footer";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  location: WhatsAppLocation;
  children: ReactNode;
};

export function WhatsAppLink({
  location,
  children,
  onClick,
  target = "_blank",
  rel = "noopener noreferrer",
  ...rest
}: Props) {
  return (
    <a
      {...rest}
      target={target}
      rel={rel}
      onClick={(event) => {
        track("whatsapp_click", { location });
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
