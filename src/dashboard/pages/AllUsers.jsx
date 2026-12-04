import { useCallback, useState } from 'react';
import DashboardLayout from '../DashboardLayout';
import { useDismiss } from '../hooks';
import { Icon } from '../icons';
import { Avatar, SpaceBanner } from '../art';
import { RegistrationChart } from '../charts';
import { USERS, USER_ACTIONS } from '../data';
import { BTN, TD } from '../styles';
import { Badge, Checkbox, Flag, Pagination, PerPage, RowMenu, SortHead } from '../ui';

const CARD = 'rounded-[10px] bg-white shadow-[0_1px_3px_rgba(20,30,50,.06)]';
const USER_STATS = [
  { value: '12,450', label: 'Total Users', icon: 'users' },
  { value: '3,820', label: 'Active Users', icon: 'userCheck' },
  { value: '2,000', label: 'Pending Verification', icon: 'shield' },
  { value: '100', label: 'Suspended Users', icon: 'userCog' },
];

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

export function Person({ user, size = 32 }) {
  return (
    <div className="flex items-center gap-3">
      <Avatar who={user.avatar} size={size} />
      <div className="flex flex-col gap-[3px] leading-none">
        <strong className="text-[13.5px] font-semibold text-[#4b5563]">{user.name}</strong>
        <span className="text-[11.5px] text-[#6b7280]">{user.email}</span>
      </div>
    </div>
  );
}

export function Toolbar({ count, children }) {
  return (
    <div className="flex h-[68px] items-center justify-between px-[22px]">
      <span className="text-[13.5px] font-semibold text-[#1f2d4d]">{count}</span>
      <div className="flex items-center gap-3">{children}</div>
    </div>
  );
}

export const SearchBox = () => (
  <label className="flex h-[32px] w-[238px] items-center gap-2 rounded-[4px] border border-[#e1e5ea] bg-[#fafbfc] px-3 text-[12px] text-[#9aa3ad]">
    <Icon name="search" size={14} /> Search users
  </label>
);

export const Chip = ({ label, value }) => (
  <span className="flex h-[32px] items-center gap-2 rounded-[4px] border border-[#d5dae0] bg-white px-3 text-[11px] text-[#6b7280]">
    {label} <b className="text-[12px] font-medium text-[#1f2937]">{value}</b>
    <Icon name="close" size={13} strokeWidth={2} className="ml-1 text-[#1f2937]" />
  </span>
);

export const FiltersBtn = () => (
  <button
    type="button"
    className="flex h-[32px] items-center gap-2 rounded-[4px] border border-[#8fc3c3] bg-[#eef7f7] px-3 text-[12px] font-medium text-[#206f6f]"
  >
    <Icon name="filter" size={14} /> Filters
  </button>
);

export default function AllUsers({ theme = 'dark', onNavigate, openMenu = null, openRowMenu = null, overlay = null }) {
  const [rowMenu, setRowMenu] = useState(openRowMenu);
  const closeRowMenu = useCallback(() => setRowMenu(null), []);
  useDismiss(rowMenu !== null, closeRowMenu);
  return (
    <DashboardLayout
      theme={theme}
      activeId="all-users"
      breadcrumb={['User Management', 'All Users']}
      openMenu={openMenu}
      onNavigate={onNavigate}
      overlay={overlay}
    >
      <PageHead title="All Users" subtitle="Manage and monitor all registered users across the platform.">
        <button type="button" className={BTN.outline}>
          <Icon name="exportBox" size={14} /> Export
        </button>
        <button type="button" className={BTN.navy}>
          Add New User
        </button>
      </PageHead>

      <div className="grid grid-cols-4 gap-[18px]">
        {USER_STATS.map((s) => (
          <article key={s.label} className={`${CARD} sd-gridbg flex h-[104px] items-center justify-between px-6`}>
            <div className="flex flex-col gap-[10px]">
              <strong className="text-[32px] font-bold leading-[38px] text-[#292a28]">{s.value}</strong>
              <span className="text-[13px] font-semibold text-[#206f6f]">{s.label}</span>
            </div>
            <span className="flex h-[42px] w-[42px] items-center justify-center rounded-[6px] bg-[#eff6ff] text-[#206f6f]">
              <Icon name={s.icon} size={20} />
            </span>
          </article>
        ))}
      </div>

      <section className="relative mt-[25px] overflow-hidden rounded-[4px] bg-[#0b0d12]" aria-label="User Registration Overview">
        <SpaceBanner variant="wide" className="opacity-20" />
        <RegistrationChart />
        <header className="absolute inset-x-0 top-0 flex items-center justify-between px-[22px] pt-[22px]">
          <h3 className="text-[18px] font-bold text-white">User Registration Overview</h3>
          <button
            type="button"
            className="flex h-[34px] w-[108px] items-center justify-between rounded-[4px] bg-[linear-gradient(100deg,#2f7d80,#3d9a9b)] px-3 text-[13px] text-white"
          >
            Yearly <Icon name="chevronDown" size={15} />
          </button>
        </header>
      </section>

      <div className="mt-[28px] flex items-end justify-between">
        <div>
          <h2 className="text-[17px] font-bold text-[#0f172a]">All Users</h2>
          <p className="mt-[3px] text-[13.5px] text-[#6b7280]">
            All User: <b className="font-semibold text-[#1f2937]">49,053</b>
          </p>
        </div>
        <div className="flex gap-3">
          <button type="button" className={BTN.outline}>Import CSV</button>
          <button type="button" className={BTN.navy}>Add Member</button>
        </div>
      </div>

      <section className={`${CARD} mt-[14px]`} aria-label="Users table">
        <Toolbar count="Showing 10 of 49,053 users">
          <SearchBox />
          <Chip label="Status" value="Active" />
          <Chip label="Sort" value="Latest" />
          <FiltersBtn />
        </Toolbar>
        <table className="w-full">
          <thead>
            <tr>
              <th className="h-[48px] w-[56px] bg-[#f7f8fa] pl-[22px] text-left">
                <Checkbox />
              </th>
              <SortHead>User ID</SortHead>
              <SortHead>User</SortHead>
              <SortHead>User Type</SortHead>
              <SortHead>Role</SortHead>
              <SortHead>Status</SortHead>
              <SortHead>Verification</SortHead>
              <SortHead>Location</SortHead>
              <th className="h-[48px] w-[50px] bg-[#f7f8fa]" />
            </tr>
          </thead>
          <tbody>
            {USERS.map((u, idx) => (
              <tr key={u.id} className={u.hover ? 'bg-[#f6f7f8]' : ''}>
                <td className={`${TD} pl-[22px]`}><Checkbox /></td>
                <td className={`${TD} font-bold text-[#1e2430]`}>{u.id}</td>
                <td className={TD}><Person user={u} /></td>
                <td className={TD}>{u.type}</td>
                <td className={TD}>{u.role}</td>
                <td className={TD}>
                  <Badge dot={u.status === 'Active' || u.status === 'Blocked'}>{u.status}</Badge>
                </td>
                <td className={TD}><Badge>{u.verification}</Badge></td>
                <td className={TD}>
                  <span className="flex items-center gap-2"><Flag code={u.flag} />{u.country}</span>
                </td>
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
                  {rowMenu === idx && <RowMenu actions={USER_ACTIONS} onSelect={closeRowMenu} />}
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
