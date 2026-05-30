"use client";

import { track } from "@vercel/analytics";
import type { AnchorHTMLAttributes, ReactNode } from "react";

export type PhoneLocation = "header" | "footer";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  location: PhoneLocation;
  children: ReactNode;
};

export function PhoneLink({ location, children, onClick, ...rest }: Props) {
  return (
    <a
      {...rest}
      onClick={(event) => {
        track("phone_click", { location });
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
