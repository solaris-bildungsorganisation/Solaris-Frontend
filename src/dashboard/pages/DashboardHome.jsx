import DashboardLayout from '../DashboardLayout';
import { Icon } from '../icons';
import { Avatar, AvatarLetter, SpaceBanner } from '../art';
import { EnrollmentChart, PerformanceBubbles } from '../charts';
import { CALENDAR_ROWS, QUICK_ACTIONS, REMINDERS, SCHEDULE, STATS } from '../data';
import { BTN } from '../styles';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const CARD = 'rounded-[10px] bg-white shadow-[0_1px_3px_rgba(20,30,50,.06)]';
const NEUMORPH =
  'rounded-[8px] bg-[linear-gradient(180deg,#f6f7fb,#e8eaf1)] shadow-[0_8px_22px_rgba(70,80,110,.2),inset_0_0_0_1px_rgba(255,255,255,.7)]';
const LINK = 'border-b border-dotted border-current text-[#206f6f]';

function Calendar() {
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

export default function DashboardHome({ theme = 'dark', onNavigate, openMenu = null, overlay = null }) {
  return (
    <DashboardLayout
      theme={theme}
      activeId="dashboard"
      breadcrumb={['Dashboard']}
      openMenu={openMenu}
      onNavigate={onNavigate}
      overlay={overlay}
    >
      <div className="mb-[22px] flex items-start justify-between">
        <div>
          <h1 className="text-[20px] font-semibold leading-[28px] text-[#345575]">Dashboard</h1>
          <p className="mt-[10px] text-[14px] text-[#4b5675]">Your Central Hub for Platform Management &amp; Insights</p>
        </div>
        <button type="button" className={BTN.outline} onClick={() => onNavigate?.('/dashboard/profile')}>
          View Profile
        </button>
      </div>

      {/* Row 1: hero + calendar */}
      <div className="grid grid-cols-[1fr_410px] gap-[25px]">
        <section className="relative h-[372px] overflow-hidden rounded-[4px] bg-black" aria-label="Welcome banner">
          <SpaceBanner />
          <div className="relative flex h-[320px] flex-col justify-center px-[39px] pt-[10px] text-white">
            <div className="flex -space-x-[10px]">
              <Avatar who="anime1" size={38} ring />
              <Avatar who="anime2" size={38} ring />
              <Avatar who="anime3" size={38} ring />
              <AvatarLetter letter="w" size={38} />
            </div>
            <h2 className="mt-[14px] text-[27px] font-bold leading-[37px]">
              Manage SOLARIS &amp;
              <br />
              Create Lasting Impact
            </h2>
            <p className="mt-[16px] max-w-[330px] text-[15.5px] font-medium leading-[24px]">
              Manage users, oversee learning programs, coordinate opportunities, and monitor your
              organization’s progress—all from one place.
            </p>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex h-[52px] items-center justify-center border-t border-white/15 bg-black/55">
            <a href="#reports" className="border-b border-dotted border-[#d7b85c] text-[14px] font-semibold text-[#d7b85c]">
              View Reports
            </a>
          </div>
        </section>
        <Calendar />
      </div>

      {/* Row 2 */}
      <div className="mt-[25px] grid grid-cols-[344px_294px_1fr] gap-[18px]">
        <div className="grid grid-cols-2 grid-rows-3 gap-x-[18px] gap-y-[19px]">
          {QUICK_ACTIONS.map((a, i) => (
            <article key={i} className={`${CARD} sd-gridbg flex h-[130px] flex-col justify-end px-4 pb-[17px] pt-5`}>
              <span className="mb-auto text-[#206f6f]">
                <Icon name={a.icon} size={26} strokeWidth={1.4} />
              </span>
              <strong className="whitespace-nowrap text-[14px] font-bold text-[#1f2329]">{a.title}</strong>
              <a href="#add" className={`${LINK} mt-[10px] self-start whitespace-nowrap text-[12.5px]`}>
                {a.link}
              </a>
            </article>
          ))}
        </div>

        <section className={`${CARD} flex h-[431px] flex-col px-[22px] pb-4 pt-[24px]`} aria-label="Learning performance">
          <header className="flex items-start justify-between">
            <h3 className="text-[17px] font-semibold text-[#2b3d5b]">
              Learning <span className="text-[#5b7ea6]">Performance</span>
            </h3>
            <a href="#all" className={`${LINK} mt-1 text-[12px] font-semibold`}>
              View All
            </a>
          </header>
          <div className="mt-[14px] h-[257px] rounded-[14px] bg-[#f9f8ff]">
            <PerformanceBubbles />
          </div>
          <ul className="mt-[10px] flex flex-col gap-[16px] pt-[2px] text-[14px] font-semibold">
            {[
              ['Completion Rate', 'text-[#4b9697] border-[#4b9697]'],
              ['Attendance Rate', 'text-[#345575] border-[#345575]'],
              ['Assessment Pass Rate', 'text-[#c5a34a] border-[#c5a34a]'],
            ].map(([l, c]) => (
              <li key={l} className={`flex items-center gap-[10px] ${c.split(' ')[0]}`}>
                <i className={`h-[12px] w-[12px] rounded-full border-2 ${c.split(' ')[1]}`} />
                {l}
              </li>
            ))}
          </ul>
        </section>

        <section className={`${NEUMORPH} h-[431px] bg-white px-5 pt-[20px]`} aria-label="Schedule and reminders">
          <header className="flex items-center justify-between">
            <h3 className="text-[17px] font-bold text-[#2c4261]">Schedule</h3>
            <a href="#all" className={`${LINK} text-[12px] font-semibold`}>
              View All
            </a>
          </header>
          {SCHEDULE.map((s) => (
            <div key={s.date} className="mt-[10px]">
              <span className="text-[12px] text-[#6b7280]">{s.date}</span>
              <div className="mt-[6px] flex h-[78px] items-center gap-[24px] rounded-[8px] border-l-[3px] border-[#2e575c] bg-[#f2f5f7] px-[16px]">
                <time className="w-[72px] text-[12px] text-[#3b7e80]">{s.time}</time>
                <div className="flex flex-col gap-[6px]">
                  <strong className="text-[12px] font-semibold text-[#4a9496]">{s.title}</strong>
                  <span className="text-[13px] text-[#1f2937]">{s.subtitle}</span>
                </div>
              </div>
            </div>
          ))}
          <header className="mt-[14px] flex items-center justify-between">
            <h3 className="text-[17px] font-semibold text-[#2f7d80]">Reminders</h3>
            <a href="#all" className={`${LINK} text-[12px] font-semibold`}>
              View All
            </a>
          </header>
          {REMINDERS.map((r) => (
            <div key={r.title} className="mt-[10px] flex items-center gap-4">
              <span className="flex h-[44px] w-[64px] items-center justify-center rounded-[4px] bg-[#e8eaec] text-[#8b919a]">
                <Icon name="mail" size={20} />
              </span>
              <div className="flex flex-col gap-[3px]">
                <strong className="text-[12.5px] font-semibold text-[#222]">{r.title}</strong>
                <span className="text-[11.5px] text-[#6b7280]">{r.date}</span>
              </div>
            </div>
          ))}
        </section>
      </div>

      {/* Row 3: stats */}
      <div className="mt-[25px] grid grid-cols-4 gap-[18px]">
        {STATS.map((s) => (
          <article key={s.label} className={`${CARD} sd-gridbg flex h-[138px] items-center justify-between px-6`}>
            <div className="flex flex-col gap-[14px]">
              <strong className="text-[32px] font-bold leading-[38px] text-[#292a28]">{s.value}</strong>
              <span className="text-[13.5px] font-semibold text-[#206f6f]">{s.label}</span>
            </div>
            <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[6px] bg-[#eff6ff] text-[#206f6f]">
              <Icon name={s.icon} size={20} />
            </span>
          </article>
        ))}
      </div>

      {/* Row 4: enrollment */}
      <section className={`${CARD} mt-[25px] overflow-hidden`} aria-label="Enrollment">
        <header className="flex h-[54px] items-center justify-between border-b border-[#eceff2] px-[29px]">
          <h3 className="text-[16px] font-bold text-[#0f172a]">Enrollment</h3>
          <button type="button" aria-label="More" className="text-[#6b7280]">
            <Icon name="kebab" size={16} />
          </button>
        </header>
        <EnrollmentChart />
      </section>
    </DashboardLayout>
  );
}
