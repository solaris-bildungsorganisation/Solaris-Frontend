import { Footer } from './Footer';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import './dashboard.css';

/** Page shell used by every dashboard screen. */
export default function DashboardLayout({
  theme = 'dark',
  activeId = 'dashboard',
  breadcrumb = ['Dashboard'],
  openMenu = null,
  onNavigate,
  children,
  overlay = null,
}) {
  return (
    <div className="sd-app relative flex min-h-screen w-full bg-[#f2f5f7] text-[#1f2937]">
      <Sidebar theme={theme} activeId={activeId} onNavigate={onNavigate} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar breadcrumb={breadcrumb} openMenu={openMenu} onNavigate={onNavigate} />
        <main className="px-[38px] pb-10 pt-[25px]">{children}</main>
        <Footer />
      </div>
      {overlay}
    </div>
  );
}
