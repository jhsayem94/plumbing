"use client";

import dynamic from "next/dynamic";

const LutonMap = dynamic(() => import("@/components/shared/luton-map").then((mod) => mod.LutonMap), {
  ssr: false
});

export function LutonMapShell() {
  return <LutonMap />;
}
