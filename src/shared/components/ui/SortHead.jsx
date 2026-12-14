export function SortHead({ children, className = '' }) {
  return (
    <th className={`h-[48px] whitespace-nowrap bg-[#f7f8fa] px-4 text-left text-[12.5px] font-medium text-[#4b5563] ${className}`}>
      <span className="inline-flex items-center gap-2">
        {children}
        <svg width="9" height="12" viewBox="0 0 9 12" aria-hidden="true">
          <path d="M4.5 1 7.5 4.5h-6L4.5 1Z" fill="#9aa3ad" />
          <path d="M4.5 11 1.5 7.5h6L4.5 11Z" fill="#9aa3ad" />
        </svg>
      </span>
    </th>
  );
}
