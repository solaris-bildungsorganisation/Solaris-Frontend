/** Page title/subtitle row with an actions slot on the right. */
export function PageHead({ title, subtitle, children }) {
  return (
    <div className="mb-[22px] flex items-start justify-between">
      <div>
        <h1 className="text-[20px] font-semibold leading-[28px] text-[#345575]">{title}</h1>
        <p className="mt-[10px] text-[14px] text-[#4b5675]">{subtitle}</p>
      </div>
      <div className="flex gap-3">{children}</div>
    </div>
  );
}
