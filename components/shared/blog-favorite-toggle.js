"use client";

import { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark as solidBookmark } from "@fortawesome/free-solid-svg-icons";
import { faBookmark as regularBookmark } from "@fortawesome/free-regular-svg-icons";

const STORAGE_KEY = "lutonplumb:favourite-blogs";

export function BlogFavoriteToggle({ slug }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const current = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    setSaved(current.includes(slug));
  }, [slug]);

  function toggleSaved() {
    const current = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    const next = current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setSaved(next.includes(slug));
  }

  return (
    <button
      type="button"
      onClick={toggleSaved}
      className="inline-flex items-center gap-2 rounded-full border border-stroke px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-primary hover:text-primary"
    >
      <FontAwesomeIcon icon={saved ? solidBookmark : regularBookmark} className="h-4 w-4" />
      {saved ? "Saved" : "Save"}
    </button>
  );
}
