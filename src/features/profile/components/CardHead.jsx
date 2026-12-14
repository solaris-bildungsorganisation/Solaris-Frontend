/** Card header with a title on the left and optional controls on the right. */
export function CardHead({ title, children }) {
  return (
    <header className="flex h-[50px] items-center justify-between border-b border-[#eceff2] px-[22px]">
      <h3 className="text-[15px] font-bold text-[#0f172a]">{title}</h3>
      {children}
    </header>
  );
}
