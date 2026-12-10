"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  SearchX,
  SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import ServiceCard from "@/components/shared/ServiceCard";
import FilterPanel, {
  defaultFilters,
  type Filters,
} from "@/components/services/FilterPanel";
import { getServices, PRICE_MAX } from "@/lib/api";
import type { Service } from "@/types/service";

const PAGE_SIZE = 9;

type Result = { key: string; services: Service[]; error: boolean };

function pageList(current: number, total: number): (number | "...")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | "...")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push("...");
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push("...");
  pages.push(total);
  return pages;
}

export default function ServicesBrowser() {
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const filters: Filters = useMemo(() => {
    const min = Number(sp.get("min"));
    const max = Number(sp.get("max"));
    return {
      search: sp.get("search") ?? "",
      category: sp.get("category") ?? "all",
      location: sp.get("location") ?? "",
      min: Number.isFinite(min) && min > 0 ? min : 0,
      max: Number.isFinite(max) && max > 0 ? max : PRICE_MAX,
    };
  }, [sp]);

  const sort = sp.get("sort") ?? "default";
  const page = Math.max(1, Number(sp.get("page")) || 1);

  const [sheetOpen, setSheetOpen] = useState(false);

  const queryKey = useMemo(
    () => JSON.stringify({ filters, sort }),
    [filters, sort],
  );
  const [result, setResult] = useState<Result | null>(null);

  // ফলাফলের key বর্তমান ফিল্টারের সাথে না মিললে লোডিং চলছে
  const loading = result?.key !== queryKey;
  const services = result?.services ?? [];
  const error = !loading && (result?.error ?? false);

  const pushParams = useCallback(
    (next: Record<string, string | number | undefined>) => {
      const p = new URLSearchParams(sp.toString());
      Object.entries(next).forEach(([k, v]) => {
        const empty =
          v === undefined ||
          v === "" ||
          v === "all" ||
          v === "default" ||
          (k === "min" && v === 0) ||
          (k === "max" && v === PRICE_MAX) ||
          (k === "page" && v === 1);
        if (empty) p.delete(k);
        else p.set(k, String(v));
      });
      const qs = p.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [sp, router, pathname],
  );

  const applyFilters = (f: Filters) => {
    pushParams({ ...f, page: 1 });
    setSheetOpen(false);
  };

  const clearAll = () => {
    router.replace(pathname, { scroll: false });
    setSheetOpen(false);
  };

  // ডাটা আনা
  useEffect(() => {
    const ctrl = new AbortController();

    getServices(
      {
        search: filters.search,
        location: filters.location,
        category: filters.category === "all" ? undefined : filters.category,
        minPrice: filters.min > 0 ? filters.min : undefined,
        maxPrice: filters.max < PRICE_MAX ? filters.max : undefined,
        sort,
      },
      ctrl.signal,
    )
      .then((data) =>
        setResult({ key: queryKey, services: data, error: false }),
      )
      .catch((e) => {
        if (e.name === "AbortError") return;
        setResult({ key: queryKey, services: [], error: true });
        toast.error("Could not load services. Please try again.");
      });

    return () => ctrl.abort();
  }, [filters, sort, queryKey]);

  const totalPages = Math.max(1, Math.ceil(services.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const visible = services.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const hasFilters =
    JSON.stringify(filters) !== JSON.stringify(defaultFilters) ||
    sort !== "default";

  const goTo = (n: number) => {
    pushParams({ page: n });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[300px_1fr] lg:items-start">
      {/* Desktop sidebar */}
      <aside className="hidden rounded-2xl border bg-card p-5 shadow-sm lg:sticky lg:top-24 lg:block">
        <FilterPanel
          key={JSON.stringify(filters)}
          value={filters}
          onApply={applyFilters}
          onClear={clearAll}
        />
      </aside>

      <div className="min-w-0 space-y-6">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-sans text-lg font-semibold">
            {loading ? (
              "Loading..."
            ) : (
              <>
                <span className="font-heading text-2xl font-bold text-primary">
                  {services.length}
                </span>{" "}
                {services.length === 1 ? "Service" : "Services"} Found
              </>
            )}
          </p>

          <div className="flex items-center gap-3">
            {/* Mobile filter button */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="h-11 lg:hidden">
                  <SlidersHorizontal /> Filters
                </Button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[88%] max-w-sm overflow-y-auto"
              >
                <SheetHeader>
                  <SheetTitle className="sr-only">Filter services</SheetTitle>
                </SheetHeader>
                <div className="px-4 pb-6">
                  <FilterPanel
                    key={JSON.stringify(filters)}
                    value={filters}
                    onApply={applyFilters}
                    onClear={clearAll}
                  />
                </div>
              </SheetContent>
            </Sheet>

            <Select
              value={sort}
              onValueChange={(v) => pushParams({ sort: v, page: 1 })}
            >
              <SelectTrigger
                className="h-11 w-[200px]"
                aria-label="Sort by price"
              >
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">Sort: Default</SelectItem>
                <SelectItem value="price_asc">Price: Low to High</SelectItem>
                <SelectItem value="price_desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="space-y-3">
                <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
                <Skeleton className="h-5 w-2/3" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="py-16 text-center">
            <p className="text-muted-foreground">
              Something went wrong while loading services.
            </p>
            <Button onClick={() => router.refresh()} className="mt-4 h-11">
              Try again
            </Button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && services.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <SearchX className="size-12 text-soft-rose" strokeWidth={1.5} />
            <h3>No services found</h3>
            <p className="max-w-sm text-muted-foreground">
              Try changing your search or filters to see more wedding services.
            </p>
            {hasFilters && (
              <Button
                variant="outline"
                onClick={clearAll}
                className="mt-2 h-11"
              >
                Clear filters
              </Button>
            )}
          </div>
        )}

        {/* List */}
        {!loading && !error && visible.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {visible.map((s) => (
              <ServiceCard key={s._id} service={s} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && !error && totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
          >
            <Button
              variant="outline"
              size="icon"
              className="size-11"
              disabled={currentPage === 1}
              onClick={() => goTo(currentPage - 1)}
              aria-label="Previous page"
            >
              <ChevronLeft />
            </Button>
            {pageList(currentPage, totalPages).map((p, i) =>
              p === "..." ? (
                <span key={`d${i}`} className="px-1 text-muted-foreground">
                  …
                </span>
              ) : (
                <Button
                  key={p}
                  variant={p === currentPage ? "default" : "outline"}
                  className="size-11"
                  onClick={() => goTo(p)}
                  aria-current={p === currentPage ? "page" : undefined}
                >
                  {p}
                </Button>
              ),
            )}
            <Button
              variant="outline"
              size="icon"
              className="size-11"
              disabled={currentPage === totalPages}
              onClick={() => goTo(currentPage + 1)}
              aria-label="Next page"
            >
              <ChevronRight />
            </Button>
          </nav>
        )}
      </div>
    </div>
  );
}
