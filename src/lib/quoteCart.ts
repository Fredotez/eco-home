"use client";

import { useCallback, useEffect, useState } from "react";

const storageKey = "eco-home-quote-cart";
const cartChangedEvent = "eco-home-quote-cart-changed";

export type QuoteProject = {
  id: string;
  service: string;
  estimate?: string;
  details: string;
};

function readQuoteCart(): QuoteProject[] {
  const saved = window.localStorage.getItem(storageKey);
  if (!saved) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(saved);
  } catch (error) {
    console.error("Could not read the saved quote cart.", error);
    window.localStorage.removeItem(storageKey);
    return [];
  }

  if (!Array.isArray(parsed)) return [];

  return parsed.flatMap((item, index): QuoteProject[] => {
    if (typeof item === "string") {
      return [{ id: `legacy-${index}-${item}`, service: item, details: "Project details to follow." }];
    }

    if (
      typeof item === "object" &&
      item !== null &&
      "service" in item &&
      typeof item.service === "string" &&
      "details" in item &&
      typeof item.details === "string"
    ) {
      const estimate =
        "estimate" in item && typeof item.estimate === "string"
          ? item.estimate
          : undefined;
      const id =
        "id" in item && typeof item.id === "string"
          ? item.id
          : crypto.randomUUID();

      return [{ id, service: item.service, details: item.details, estimate }];
    }

    return [];
  });
}

function saveQuoteCart(projects: QuoteProject[]) {
  window.localStorage.setItem(storageKey, JSON.stringify(projects));
  window.dispatchEvent(new Event(cartChangedEvent));
}

export function useQuoteCart() {
  const [projects, setProjects] = useState<QuoteProject[]>([]);

  useEffect(() => {
    const sync = () => setProjects(readQuoteCart());
    sync();
    window.addEventListener(cartChangedEvent, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(cartChangedEvent, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const addProject = useCallback((project: Omit<QuoteProject, "id">) => {
    const next = [...readQuoteCart(), { ...project, id: crypto.randomUUID() }];
    saveQuoteCart(next);
  }, []);

  const removeProject = useCallback((id: string) => {
    saveQuoteCart(readQuoteCart().filter((project) => project.id !== id));
  }, []);

  const replaceProjects = useCallback((next: QuoteProject[]) => {
    saveQuoteCart(next);
  }, []);

  return { projects, addProject, removeProject, replaceProjects };
}
