import { useCallback, useState } from 'react';
import { DashboardLayout } from '../../../layout';
import { useDismiss } from '../../../shared/hooks/useDismiss';
import { Icon } from '../../../shared/components/icons';
import { REQUEST_ACTIONS, VERIFICATION_ROWS, VERIFICATION_STATS } from '../../../shared/data';
import { Badge, Checkbox, Pagination, PerPage, RowMenu, SortHead } from '../../../shared/components/ui';
import { BTN, TD } from '../../../shared/constants/styles';
import { Chip, FiltersBtn, PageHead, Person, SearchBox, Toolbar } from '../components';
import { FILTERS } from '../constants';

export default function VerificationRequests({
  theme = 'dark',
  onNavigate,
  openMenu = null,
  openRowMenu = null,
  overlay = null,
}) {
  const [rowMenu, setRowMenu] = useState(openRowMenu);
  const closeRowMenu = useCallback(() => setRowMenu(null), []);
  useDismiss(rowMenu !== null, closeRowMenu);
  return (
    <DashboardLayout
      theme={theme}
      activeId="verification-requests"
      breadcrumb={['User Management', 'Verification Requests']}
      openMenu={openMenu}
      onNavigate={onNavigate}
      overlay={overlay}
    >
      <PageHead title="Verification Requests" subtitle="Review, track, and manage user verification requests across SOLARIS.">
        <button type="button" className={BTN.outline}>
          <Icon name="exportBox" size={14} /> Export Requests
        </button>
      </PageHead>

      <section
        className="mt-[18px] grid h-[120px] grid-cols-4 items-center rounded-[4px] bg-[#0f090c] bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,.06),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(255,255,255,.05),transparent_45%)]"
        aria-label="Verification summary"
      >
        {VERIFICATION_STATS.map((s, i) => (
          <div
            key={s.label}
            className={`flex h-[62px] flex-col items-center justify-center gap-[8px] text-white ${
              i > 0 ? 'border-l border-white/60' : ''
            }`}
          >
            <strong className="text-[22px] font-bold leading-none">{s.value}</strong>
            <span className="text-[14px]">{s.label}</span>
          </div>
        ))}
      </section>

      <div className="mt-[26px] flex items-end justify-between">
        <div>
          <h2 className="text-[18px] font-bold text-[#0f172a]">Verification Requests Overview</h2>
          <p className="mt-[3px] text-[13.5px] text-[#6b7280]">
            All Requests: <b className="font-semibold text-[#1f2937]">2,480</b>
          </p>
        </div>
        <div className="flex gap-3">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`h-[30px] rounded-[4px] border px-3 text-[12.5px] ${
                f === 'All'
                  ? 'border-transparent bg-[linear-gradient(100deg,#2f7d80,#3d9a9b)] font-medium text-white'
                  : 'border-[#d5dae0] bg-white text-[#3b4a63]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <section className="mt-[14px] rounded-[10px] bg-white shadow-[0_1px_3px_rgba(20,30,50,.06)]" aria-label="Requests table">
        <Toolbar count="Showing 10 of 2,480 Requests">
          <SearchBox />
          <Chip label="Sort" value="Latest" />
          <FiltersBtn />
        </Toolbar>
        <table className="w-full">
          <thead>
            <tr>
              <th className="h-[48px] w-[56px] bg-[#f7f8fa] pl-[22px] text-left">
                <Checkbox />
              </th>
              <SortHead>Request ID</SortHead>
              <SortHead>User</SortHead>
              <SortHead>User Type</SortHead>
              <SortHead>Role</SortHead>
              <SortHead>Documents</SortHead>
              <SortHead>Reviewer</SortHead>
              <SortHead>Verification</SortHead>
              <th className="h-[48px] w-[50px] bg-[#f7f8fa]" />
            </tr>
          </thead>
          <tbody>
            {VERIFICATION_ROWS.map((r, idx) => (
              <tr key={r.id} className={r.hover ? 'bg-[#f6f7f8]' : ''}>
                <td className={`${TD} pl-[22px]`}><Checkbox /></td>
                <td className={`${TD} font-bold text-[#1e2430]`}>{r.id}</td>
                <td className={TD}><Person user={r.user} /></td>
                <td className={TD}>{r.user.type}</td>
                <td className={TD}>{r.user.role}</td>
                <td className={TD}>{r.docs}</td>
                <td className={TD}>{r.reviewer}</td>
                <td className={TD}><Badge>{r.status}</Badge></td>
                <td className={`${TD} relative px-0 text-center`} data-popover>
                  <button
                    type="button"
                    aria-label="Row actions"
                    aria-haspopup="menu"
                    aria-expanded={rowMenu === idx}
                    onClick={() => setRowMenu(rowMenu === idx ? null : idx)}
                    className={`mx-auto flex h-[28px] w-[28px] items-center justify-center rounded-[4px] text-[#4b5563] ${
                      rowMenu === idx ? 'border border-[#cfd5dc] bg-white' : ''
                    }`}
                  >
                    <Icon name="kebab" size={16} />
                  </button>
                  {rowMenu === idx && <RowMenu actions={REQUEST_ACTIONS} onSelect={closeRowMenu} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex h-[66px] items-center justify-between border-t border-[#eef0f3] px-[22px]">
          <PerPage />
          <Pagination />
        </div>
      </section>
    </DashboardLayout>
  );
}
