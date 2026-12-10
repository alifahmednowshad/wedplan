import type { Service } from "@/types/service";
import { sampleServices } from "@/lib/sample-services";

export const PRICE_MAX = 300000;

export type ServiceQuery = {
  search?: string;
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  sort?: string; // "price_asc" | "price_desc" | "default"
};

function filterSample(q: ServiceQuery): Service[] {
  let list = sampleServices.filter((s) => {
    const matchName =
      !q.search || s.serviceName.toLowerCase().includes(q.search.toLowerCase());
    const matchCat = !q.category || s.category === q.category;
    const matchLoc =
      !q.location ||
      s.location.toLowerCase().includes(q.location.toLowerCase());
    const matchMin = q.minPrice === undefined || s.price >= q.minPrice;
    const matchMax = q.maxPrice === undefined || s.price <= q.maxPrice;
    return matchName && matchCat && matchLoc && matchMin && matchMax;
  });
  if (q.sort === "price_asc")
    list = [...list].sort((a, b) => a.price - b.price);
  if (q.sort === "price_desc")
    list = [...list].sort((a, b) => b.price - a.price);
  return list;
}

export async function getServices(
  q: ServiceQuery,
  signal?: AbortSignal,
): Promise<Service[]> {
  const api = process.env.NEXT_PUBLIC_API_URL;
  if (!api) return filterSample(q);

  const params = new URLSearchParams();
  Object.entries(q).forEach(([k, v]) => {
    if (v !== undefined && v !== "" && v !== "default")
      params.set(k, String(v));
  });

  const res = await fetch(`${api}/api/services?${params.toString()}`, {
    signal,
  });
  if (!res.ok) throw new Error("Failed to load services");
  const data = await res.json();
  return data.services ?? data;
}
