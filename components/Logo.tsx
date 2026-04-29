export function Logo({ size = "default" }: { size?: "default" | "lg" }) {
  const text = size === "lg" ? "text-lg" : "text-sm";
  const dot = size === "lg" ? "size-2" : "size-1.5";
  return (
    <span className={`inline-flex items-center gap-1.5 font-semibold tracking-tight ${text}`}>
      <span>Roamly</span>
      <span
        className={`${dot} rounded-full bg-sunset shadow-[0_0_12px_var(--sunset)]`}
        aria-hidden
      />
    </span>
  );
}
