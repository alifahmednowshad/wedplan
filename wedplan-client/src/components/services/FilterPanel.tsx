"use client";

import { useState } from "react";
import { Filter, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { categories } from "@/lib/categories";
import { PRICE_MAX } from "@/lib/api";

export type Filters = {
  search: string;
  category: string; // "all" বা ক্যাটাগরির নাম
  location: string;
  min: number;
  max: number;
};

export const defaultFilters: Filters = {
  search: "",
  category: "all",
  location: "",
  min: 0,
  max: PRICE_MAX,
};

type Props = {
  value: Filters;
  onApply: (f: Filters) => void;
  onClear: () => void;
};

export default function FilterPanel({ value, onApply, onClear }: Props) {
  const [draft, setDraft] = useState<Filters>(value);

  const set = <K extends keyof Filters>(k: K, v: Filters[K]) =>
    setDraft((d) => ({ ...d, [k]: v }));

  const clampNum = (n: number) =>
    Math.min(Math.max(Number.isNaN(n) ? 0 : n, 0), PRICE_MAX);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-sans !text-lg font-semibold !text-primary">
          <Filter className="size-5" /> Filter Services
        </h2>
        <button
          type="button"
          onClick={onClear}
          className="text-small min-h-11 px-2 font-semibold text-rose hover:underline"
        >
          Clear All
        </button>
      </div>

      {/* Search */}
      <div className="space-y-2">
        <Label htmlFor="f-search" className="font-semibold">
          Search Service
        </Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="f-search"
            value={draft.search}
            onChange={(e) => set("search", e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onApply(draft)}
            placeholder="Search services..."
            className="h-11 pl-9"
          />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-3 border-t pt-5">
        <h3 className="font-sans !text-base font-semibold !text-foreground">
          Category
        </h3>
        <RadioGroup
          value={draft.category}
          onValueChange={(v) => set("category", v)}
          className="gap-1"
        >
          {[{ value: "all", title: "All Services" }, ...categories].map((c) => (
            <Label
              key={c.value}
              htmlFor={`cat-${c.value}`}
              className="flex min-h-10 cursor-pointer items-center gap-3 font-normal"
            >
              <RadioGroupItem id={`cat-${c.value}`} value={c.value} />
              {c.title}
            </Label>
          ))}
        </RadioGroup>
      </div>

      {/* Location */}
      <div className="space-y-2 border-t pt-5">
        <Label htmlFor="f-location" className="font-semibold">
          Location
        </Label>
        <Input
          id="f-location"
          value={draft.location}
          onChange={(e) => set("location", e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onApply(draft)}
          placeholder="e.g. Dhaka"
          className="h-11"
        />
      </div>

      {/* Price */}
      <div className="space-y-4 border-t pt-5">
        <h3 className="font-sans !text-base font-semibold !text-foreground">
          Price Range
        </h3>
        <Slider
          min={0}
          max={PRICE_MAX}
          step={5000}
          value={[draft.min, draft.max]}
          onValueChange={([a, b]) =>
            setDraft((d) => ({ ...d, min: a, max: b }))
          }
          aria-label="Price range"
        />
        <div className="flex items-center gap-2">
          <Input
            type="number"
            inputMode="numeric"
            aria-label="Minimum price"
            value={draft.min}
            onChange={(e) =>
              set("min", Math.min(clampNum(Number(e.target.value)), draft.max))
            }
            className="h-11"
          />
          <span className="text-muted-foreground">–</span>
          <Input
            type="number"
            inputMode="numeric"
            aria-label="Maximum price"
            value={draft.max}
            onChange={(e) =>
              set("max", Math.max(clampNum(Number(e.target.value)), draft.min))
            }
            className="h-11"
          />
        </div>
        <p className="text-caption text-muted-foreground">Price in ৳ (BDT)</p>
      </div>

      <Button
        onClick={() => onApply(draft)}
        className="h-12 w-full text-base font-semibold"
      >
        <Filter /> Apply Filters
      </Button>
    </div>
  );
}
