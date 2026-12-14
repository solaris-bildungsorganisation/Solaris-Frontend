import { Icon } from '../icons';

export function Pagination({ from = 1, to = 10, total = 52, page = 2 }) {
  const btn = 'flex h-[28px] min-w-[28px] items-center justify-center rounded-[4px] text-[13px] text-[#4b5563]';
  return (
    <div className="flex items-center gap-2 text-[13px] text-[#6b7280]">
      <span className="mr-3">
        {from}-{to} of {total}
      </span>
      <button type="button" className={btn} aria-label="Previous">
        <Icon name="arrowLeft" size={14} />
      </button>
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" className={`${btn} ${n === page ? 'bg-[#e9ecef] font-semibold text-[#1f2937]' : ''}`}>
          {n}
        </button>
      ))}
      <button type="button" className={`${btn} text-[#111827]`} aria-label="Next">
        <Icon name="arrowRight" size={14} />
      </button>
    </div>
  );
}
