import Image from "next/image";
import Link from "next/link";
import { MapPin, Store } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Service } from "@/types/service";

export default function ServiceCard({ service }: { service: Service }) {
  const image = service.images?.[0];
  const vendorName = service.vendor?.businessName || service.vendor?.name;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] bg-secondary">
        {image && (
          <Image
            src={image}
            alt={service.serviceName}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover"
          />
        )}
        <Badge className="absolute left-3 bottom-3 bg-white/95 text-primary hover:bg-white">
          {service.category}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="line-clamp-1 !text-xl">{service.serviceName}</h3>

        <div className="text-small space-y-1.5 text-muted-foreground">
          <p className="flex items-center gap-2">
            <MapPin className="size-4 shrink-0 text-rose" />
            <span className="truncate">{service.location}</span>
          </p>
          {vendorName && (
            <p className="flex items-center gap-2">
              <Store className="size-4 shrink-0 text-rose" />
              <span className="truncate">{vendorName}</span>
            </p>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <p className="font-semibold text-primary">
            ৳ {service.price.toLocaleString("en-BD")}
          </p>
          <Button asChild variant="secondary" className="h-11 font-semibold">
            <Link href={`/services/${service._id}`}>View Details</Link>
          </Button>
        </div>
      </div>
    </article>
  );
}
