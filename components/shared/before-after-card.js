"use client";

import { useState } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { Card } from "@/components/ui/card";

export function BeforeAfterCard({ item }) {
  const [position, setPosition] = useState(50);

  return (
    <Card className="overflow-hidden">
      <div className="relative h-80 overflow-hidden">
        <Image src={item.beforeImage} alt={`${item.title} before`} fill className="object-cover" />
        <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${position}%` }}>
          <div className="relative h-full w-[42rem] max-w-none">
            <Image src={item.afterImage} alt={`${item.title} after`} fill className="object-cover" />
          </div>
        </div>
        <div className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-sm font-bold uppercase tracking-wide text-white">
          Before
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-sm font-bold uppercase tracking-wide text-white">
          After
        </div>
        <div
          className="absolute inset-y-0 z-10 w-1 bg-white shadow-[0_0_0_1px_rgba(15,23,42,0.08)]"
          style={{ left: `calc(${position}% - 2px)` }}
        >
          <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-primary shadow-soft">
            <FontAwesomeIcon icon={faChevronLeft} className="h-4 w-4" />
            <FontAwesomeIcon icon={faChevronRight} className="h-4 w-4" />
          </div>
        </div>
        <input
          aria-label={`${item.title} before and after slider`}
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="absolute inset-x-0 bottom-0 z-20 h-full cursor-ew-resize opacity-0"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-3xl font-semibold text-ink">{item.title}</h3>
          <span className="rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            {item.category}
          </span>
        </div>
        <p className="text-lg leading-8 text-slate-500">{item.summary}</p>
        <div className="flex items-center gap-2 text-base text-slate-500">
          <FontAwesomeIcon icon={faLocationDot} className="h-4 w-4" />
          {item.location}
        </div>
      </div>
    </Card>
  );
}
