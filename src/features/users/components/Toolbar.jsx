/** Table toolbar row: record count on the left, controls on the right. */
export function Toolbar({ count, children }) {
  return (
    <div className="flex h-[68px] items-center justify-between px-[22px]">
      <span className="text-[13.5px] font-semibold text-[#1f2d4d]">{count}</span>
      <div className="flex items-center gap-3">{children}</div>
    </div>
  );
}
