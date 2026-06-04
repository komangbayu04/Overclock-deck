"use client";

import dynamic from "next/dynamic";

const DeckBuilder = dynamic(() => import("@/components/deck/DeckBuilder"), { ssr: false });

export default function BuilderPage() {
  return <DeckBuilder />;
}
