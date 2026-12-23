"use client";

import React, { useState } from "react";
import Link from "next/link";

/**
 * Link for long lists (footer, tool grid, blog grid, chips). A normal Link loads
 * every page visible on screen in advance, dozens at a time; this one loads only
 * the page the visitor is about to open: pointer over it, finger on it, or focus.
 */
export default function HoverLink(props: React.ComponentProps<typeof Link>) {
  const [near, setNear] = useState(false);
  const wake = near ? undefined : () => setNear(true);
  return (
    <Link
      {...props}
      prefetch={near ? null : false}
      onMouseEnter={wake}
      onTouchStart={wake}
      onFocus={wake}
    />
  );
}
