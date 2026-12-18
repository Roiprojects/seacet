"use client";

import React from "react";

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  // Rely on native hardware-composited scrolling for 60/120fps zero-jank performance
  return <>{children}</>;
}
