export function PureVegBadge({
  showLabel = false,
}: {
  showLabel?: boolean;
}) {
  return (
    <span
      className="inline-flex items-center gap-1.5"
      title="100% Pure Veg"
      aria-label="Pure Veg"
    >
      <span className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border-[1.5px] border-[#16A34A] bg-white">
        <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
      </span>
      {showLabel && (
        <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#16A34A]">
          Pure Veg
        </span>
      )}
    </span>
  );
}
