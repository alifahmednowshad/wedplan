export default function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className="relative isolate flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden bg-gradient-to-br from-secondary via-background to-surface-alt px-4 py-10"
      // ছবি বসাতে চাইলে এই লাইন যোগ করুন:
      // style={{ backgroundImage: "url(/images/auth-bg.jpg)", backgroundSize: "cover" }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 -z-10 size-96 rounded-full bg-soft-rose/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 -z-10 size-96 rounded-full bg-rose/15 blur-3xl"
      />

      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1>{title}</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
        </div>
        <div className="rounded-3xl border bg-card/95 p-6 shadow-lg sm:p-8">
          {children}
        </div>
      </div>
    </section>
  );
}
