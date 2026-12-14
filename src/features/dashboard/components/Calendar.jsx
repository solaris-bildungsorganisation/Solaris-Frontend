import { Icon } from '../../../shared/components/icons';
import { CALENDAR_ROWS } from '../../../shared/data';
import { BTN } from '../../../shared/constants/styles';
import { NEUMORPH, WEEKDAYS } from '../constants';

/** Neumorphic September 2021 calendar card. */
export function Calendar() {
  return (
    <section className={`${NEUMORPH} flex h-[372px] flex-col px-[33px] pb-[16px] pt-[34px]`} aria-label="Calendar">
      <header className="mb-[14px] flex items-center justify-between text-[#8b93a1]">
        <Icon name="chevronLeft" size={14} />
        <strong className="text-[14px] font-semibold text-[#2f3b52]">September 2021</strong>
        <Icon name="chevronRight" size={14} />
      </header>
      <div className="grid grid-cols-7 gap-y-[4px] text-center">
        {WEEKDAYS.map((d) => (
          <span key={d} className="h-[30px] pt-[6px] text-[12px] font-bold text-[#2f3b52]">
            {d}
          </span>
        ))}
        {CALENDAR_ROWS.flat().map((c, i) => {
          const base = 'relative mx-auto flex h-[30px] w-full items-center justify-center text-[14px]';
          let cls = 'text-[#2b2f36]';
          if (c.dim) cls = 'text-[#b4b7c1]';
          let extra = '';
          if (c.range) extra = 'bg-[#cdd1de]';
          if (c.edge)
            extra = 'z-10 mx-auto w-[40px] rounded-[5px] bg-[linear-gradient(90deg,#1b2a47,#3d5c82)] font-bold text-white shadow-[0_6px_10px_rgba(27,42,71,.35)]';
          if (c.outlined) extra = 'w-[40px] rounded-[5px] border border-[#1b2a47] text-[#1b2a47]';
          return (
            <span key={i} className={`${base} ${cls} ${extra}`}>
              {c.d}
            </span>
          );
        })}
      </div>
      <button type="button" className={`${BTN.outline} mt-auto h-[28px] self-start rounded-[3px] px-[7px] text-[13px] text-[#444]`}>
        Manage Calendar
      </button>
    </section>
  );
}
