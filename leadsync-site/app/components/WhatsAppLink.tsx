"use client";

import type { ReactNode } from "react";
import { trackEvent } from "../lib/track";

// Client-side wrapper so server components (like the footer) can
// report WhatsApp taps to the Meta Pixel as a Contact event.
export default function WhatsAppLink({
  href,
  label = "WhatsApp",
  className,
  children,
}: {
  href: string;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent("Contact", { content_name: label })}
    >
      {children}
    </a>
  );
}
