export function DemoNotice({
  label = "DEMO DATA",
  text,
  tone = "light",
}: {
  label?: string;
  text: string;
  tone?: "light" | "dark";
}) {
  const wrapperClass =
    tone === "dark"
      ? "border-white/15 bg-white/10 text-white/90"
      : "border-[#ec7438]/35 bg-[#fff6f0] text-[#0e0a34]";

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2 rounded-[10px] border px-3 py-1.5 text-xs ${wrapperClass}`}
      role="note"
    >
      <span className="rounded bg-[#ec7438] px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-[#0f0164]">
        {label}
      </span>
      <span>{text}</span>
    </div>
  );
}

