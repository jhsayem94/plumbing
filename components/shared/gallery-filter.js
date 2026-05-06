"use client";

import { useEffect, useState } from "react";
import { BeforeAfterCard } from "@/components/shared/before-after-card";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "lutonplumb:gallery-filter";

export function GalleryFilter({ items }) {
  const filters = ["All Projects", ...new Set(items.map((item) => item.category))];
  const [active, setActive] = useState("All Projects");

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && filters.includes(stored)) {
      setActive(stored);
    }
  }, [filters]);

  function selectFilter(filter) {
    setActive(filter);
    window.localStorage.setItem(STORAGE_KEY, filter);
  }

  const filtered = active === "All Projects" ? items : items.filter((item) => item.category === active);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <Button
            key={filter}
            type="button"
            variant={filter === active ? "primary" : "secondary"}
            size="sm"
            onClick={() => selectFilter(filter)}
          >
            {filter}
          </Button>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <BeforeAfterCard key={`${item.title}-${item.location}`} item={item} />
        ))}
      </div>
    </div>
  );
}
