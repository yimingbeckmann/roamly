export function MessageBubble({ role, children }: { role: "user" | "assistant"; children: React.ReactNode }) {
  if (role === "user") {
    return (
      <div className="flex justify-end my-2">
        <div className="max-w-[80%] rounded-2xl rounded-br-md bg-[var(--card)] border border-[var(--card-border)] px-4 py-2.5 text-sm leading-relaxed">
          {children}
        </div>
      </div>
    );
  }
  return (
    <div className="my-2 text-sm leading-relaxed text-[var(--fg)]/90 px-1">{children}</div>
  );
}
