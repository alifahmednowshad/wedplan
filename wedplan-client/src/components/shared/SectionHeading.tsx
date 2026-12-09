import { Heart } from "lucide-react";

export default function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <h2>{title}</h2>
      <div
        className="my-4 flex items-center justify-center gap-3"
        aria-hidden="true"
      >
        <span className="h-px w-16 bg-soft-rose" />
        <Heart className="size-4 text-rose" />
        <span className="h-px w-16 bg-soft-rose" />
      </div>
      {subtitle && <p className="text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
