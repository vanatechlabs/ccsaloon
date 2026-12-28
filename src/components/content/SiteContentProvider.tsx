"use client";

import { createContext, useContext, useMemo } from "react";
import type { SiteContent } from "@/lib/content";
import { buildCatalog } from "@/data/services";
import { buildSite } from "@/data/site";
import { buildLocations } from "@/data/locations";

// The parts of the saved content that client components across the site need
// (booking form, footer, menus): settings, the service menu and the locations.
export type ClientContent = Pick<SiteContent, "settings" | "catalog" | "locations" | "subLocations">;

const SiteContentContext = createContext<ClientContent | null>(null);

export function SiteContentProvider({ content, children }: { content: ClientContent; children: React.ReactNode }) {
  return <SiteContentContext.Provider value={content}>{children}</SiteContentContext.Provider>;
}

function useClientContent() {
  const content = useContext(SiteContentContext);
  if (!content) throw new Error("SiteContentProvider is missing");
  return content;
}

export function useCatalog() {
  const { catalog } = useClientContent();
  return useMemo(() => buildCatalog(catalog), [catalog]);
}

export function useSite() {
  const { settings } = useClientContent();
  return useMemo(() => buildSite(settings), [settings]);
}

// The raw saved settings (Admin → HiGlow → Footer) — footer text and links.
export function useSettings() {
  return useClientContent().settings;
}

export function useLocations() {
  const { locations, subLocations } = useClientContent();
  return useMemo(() => buildLocations(locations, subLocations), [locations, subLocations]);
}
