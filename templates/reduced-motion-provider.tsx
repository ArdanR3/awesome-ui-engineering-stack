"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";

/**
 * Wrap your Next.js App Router RootLayout children with this provider
 * so every Framer Motion animation automatically respects OS-level
 * `prefers-reduced-motion` while keeping `layout.tsx` a Server Component.
 */
export function ReducedMotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
