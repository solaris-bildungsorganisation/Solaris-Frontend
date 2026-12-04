import { useCallback, useEffect, useState } from 'react';
import DashboardLayout from '../DashboardLayout';
import { useDismiss } from '../hooks';
import PATHS from '../../routes/paths';
import { BrandGlyph, Icon } from '../icons';
import { Avatar, DeactivatedIllustration, HqMap, WelcomeIllustration } from '../art';
import { ParticipationDonut } from '../charts';
import { PARTICIPATION, PROGRAM_TAGS } from '../data';
import { BTN, MENU_BOX } from '../styles';
import { Toggle } from '../ui';
import { PageHead } from './AllUsers';
import logoLight from '../logo-light.png';

const CARD = 'rounded-[10px] bg-white shadow-[0_1px_3px_rgba(20,30,50,.06)]';
const TEAL = 'text-[#3b8486]';

function CardHead({ title, children }) {
  return (
    <header className="flex h-[50px] items-center justify-between border-b border-[#eceff2] px-[22px]">
      <h3 className="text-[15px] font-bold text-[#0f172a]">{title}</h3>
      {children}
    </header>
  );
}

function Row({ label, children, action, tall = false, mono = false, compact = false, last = false }) {
  return (
    <div
      className={`flex items-center px-[22px] ${compact ? 'min-h-[32px]' : tall ? 'min-h-[74px]' : 'min-h-[46px]'} ${
        last || compact ? '' : 'border-b border-[#eef0f2]'
      }`}
    >
      <span className="w-[122px] shrink-0 text-[13px] text-[#6b7280]">{label}</span>
      <div className={`flex-1 text-[13px] text-[#1f2937] ${mono ? 'font-mono text-[12.5px]' : ''}`}>{children}</div>
      {action === 'edit' && <Icon name="editSquare" size={15} className={TEAL} />}
      {action && action !== 'edit' && (
        <a href="#a" className="border-b border-dotted border-[#3b8486] text-[11.5px] font-medium text-[#3b8486]">
          {action}
        </a>
      )}
    </div>
  );
}

const Social = ({ name }) => (
  <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full border border-[#dfe3e8] bg-white">
    <BrandGlyph name={name} size={14} />
  </span>
);

const Tag = ({ children }) => (
  <em className="rounded-[3px] border border-[#c9ced6] bg-[#fafbfc] px-2 py-[3px] text-[10.5px] not-italic text-[#4b5563]">
    {children}
  </em>
);

const CloseX = ({ onClick }) => (
  <button
    type="button"
    aria-label="Close"
    onClick={onClick}
    className="absolute right-[-1px] top-[-1px] flex h-[26px] w-[26px] items-center justify-center rounded-full border border-[#d5dae0] bg-white text-[#6b7280]"
  >
    <Icon name="close" size={12} strokeWidth={2} />
  </button>
);

/** Closes a modal with the Escape key. */
function useEscape(onClose) {
  useEffect(() => {
    if (!onClose) return undefined;
    const onKeyDown = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose]);
}

export function DeactivatedModal({ onClose, onHome }) {
  useEscape(onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75" role="dialog" aria-modal="true" aria-label="Account Deactivated">
      <div className="relative flex w-[500px] flex-col items-center rounded-[6px] bg-white px-[60px] pb-[44px] pt-[34px] text-center">
        <CloseX onClick={onClose} />
        <DeactivatedIllustration />
        <h2 className="mt-[26px] text-[18px] font-bold text-[#101a35]">Account Deactivated</h2>
        <p className="mt-[16px] text-[14px] leading-[34px] text-[#4b5675]">
          Your account has been deactivated. Please contact support if this is an error or for reactivation.
        </p>
        <button type="button" onClick={onHome} className={`${BTN.navy} mt-[26px] h-[44px] px-9 text-[14px]`}>
          Go to Home
        </button>
      </div>
    </div>
  );
}

export function WelcomeModal({ onClose, onTour }) {
  useEscape(onClose);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75" role="dialog" aria-modal="true" aria-label="Welcome to Solaris">
      <div className="relative flex w-[500px] flex-col items-center rounded-[6px] bg-white px-[44px] pb-[34px] pt-[34px] text-center">
        <CloseX onClick={onClose} />
        <WelcomeIllustration />
        <h2 className="mt-[24px] text-[16px] font-bold tracking-[.2px] text-[#101a35]">WELCOME TO SOLARIS</h2>
        <h3 className="mt-[22px] text-[17px] font-semibold text-[#4b5675]">Together, We Build Opportunities</h3>
        <p className="mt-[22px] text-[14px] leading-[22px] text-[#4b5675]">
          Empowering learning, connecting skills, and creating meaningful opportunities for a brighter future.
        </p>
        <button type="button" onClick={onTour ?? onClose} className={`${BTN.navy} mt-[34px] h-[42px] px-8 text-[14px]`}>
          Show me around
        </button>
        <button type="button" onClick={onClose} className="mt-[26px] text-[13px] text-[#345575]">
          Skip the tour
        </button>
      </div>
    </div>
  );
}

export default function AdminProfile({
  theme = 'dark',
  onNavigate,
  openMenu = null,
  companyMenu = false,
  modal = null,
  onCloseModal,
  overlay = null,
}) {
  const [companyOpen, setCompanyOpen] = useState(companyMenu);
  const closeCompany = useCallback(() => setCompanyOpen(false), []);
  useDismiss(companyOpen, closeCompany);
  const modalOverlay =
    modal === 'deactivated' ? (
      <DeactivatedModal onClose={onCloseModal} onHome={() => onNavigate?.(PATHS.DASHBOARD)} />
    ) : modal === 'welcome' ? (
      <WelcomeModal onClose={onCloseModal} />
    ) : null;
  return (
    <DashboardLayout
      theme={theme}
      activeId="profile"
      breadcrumb={['My Profile']}
      openMenu={openMenu}
      onNavigate={onNavigate}
      overlay={modalOverlay ?? overlay}
    >
      <PageHead
        title="Admin Profile"
        subtitle="Manage your personal information, administrative details, account security, and preferences."
      >
        <button type="button" className={BTN.outline}>Edit Profile</button>
        <button type="button" className={BTN.navy}>Account Settings</button>
      </PageHead>

      <div className="mt-[18px] grid grid-cols-[465px_1fr] items-start gap-[30px]">
        <div className="flex flex-col gap-[22px]">
          <section className={CARD}>
            <CardHead title="Personal Info" />
            <Row label="Photo" tall>
              <span className="flex items-center justify-between pr-6 text-[12px] text-[#6b7280]">
                150×150px JPEG, PNG Image
                <span className="relative">
                  <Avatar who="jason" size={56} ring />
                </span>
              </span>
            </Row>
            <Row label="Name" action="edit">Jason Tatum</Row>
            <Row label="Availability" action="edit">
              <span className="rounded-[3px] border border-[#b7ebc9] bg-[#e9f9ef] px-2 py-[2px] text-[10.5px] text-[#16a34a]">
                Available now
              </span>
            </Row>
            <Row label="Birthday" action="edit">28 May 1996</Row>
            <Row label="Gender" action="edit">Male</Row>
            <Row label="Address" action="Add" last>
              <span className="text-[#6b7280]">You have no address yet</span>
            </Row>
          </section>

          <section className={CARD}>
            <CardHead title="Contact Info">
              <label className="flex items-center gap-2 text-[12px] text-[#345575]">
                Public Profile <Toggle on />
              </label>
            </CardHead>
            <Row label="Email" action="edit">admin@solaris.com</Row>
            <Row label="Password" action="edit"><span className={TEAL}>Password last changed 2 months ago</span></Row>
            <Row label="2FA" action="Setup"><span className={TEAL}>To be set</span></Row>
            <Row label="Sign-in with" action="edit">
              <span className="flex gap-2"><Social name="google" /><Social name="facebook" /><Social name="apple" /></span>
            </Row>
            <Row label="Team Account" action="Setup"><span className={TEAL}>To be set</span></Row>
            <Row label="Social Profiles" action="edit">
              <span className="flex gap-2">
                <Social name="linkedin" /><Social name="x" /><Social name="facebook" /><Social name="instagram" />
              </span>
            </Row>
            <Row label="Referral Link" action="Re-create" last>
              <span className="flex items-center gap-2 text-[12.5px]">https://solaris.co/W3gvQOI35dt <Icon name="copy" size={13} /></span>
            </Row>
          </section>

          <section className={CARD}>
            <CardHead title="Work Info">
              <label className="flex items-center gap-2 text-[12px] text-[#345575]">
                Available now <Toggle />
              </label>
            </CardHead>
            <div className="border-b border-[#eef0f2] py-[6px]">
              <Row label="Language" action="edit" compact>Arabic / English / German<span className="text-[#6b7280]">- Fluent</span></Row>
              <Row label="Job Title" action="edit" compact>System Administrator</Row>
              <Row label="Department" action="edit" compact>&nbsp;Administration</Row>
              <Row label="Work Email" action="edit" compact>admin@solaris.com</Row>
              <Row label="Work Phone" action="edit" compact>+963 111 111 111</Row>
              <Row label="Employee ID" action="edit" compact mono>SOL-ADM-001</Row>
              <Row label="Engagement Type" action="edit" compact>Volunteer</Row>
              <Row label="Work Model" action="edit" compact>Remote / Online</Row>
              <Row label="Work Location" action="edit" compact>Syria / Switzerland</Row>
            </div>
            <Row label="Availability" action="edit">32 hours a week</Row>
            <Row label="Skills" action="edit" tall>
              <span className="flex max-w-[210px] flex-wrap gap-[6px] py-3">
                {['Web Design', 'Code Review', 'noCode', 'UX', 'Figma', 'Webflow', 'AI', 'Management'].map((t) => (
                  <em key={t} className="rounded-[3px] bg-[#eef0f2] px-2 py-[3px] text-[10.5px] not-italic text-[#374151]">{t}</em>
                ))}
              </span>
            </Row>
            <Row label="About" action="edit" tall last>
              <p className="max-w-[210px] py-4 text-[13px] leading-[22px]">
                I am part of the SOLARIS team, contributing to the organization’s mission through my role and
                professional expertise. I am passionate about collaboration, continuous learning, and creating
                meaningful impact through my work.
              </p>
            </Row>
          </section>
        </div>

        <div className="flex flex-col gap-[22px]">
          <section className={CARD}>
            <CardHead title="Solaris Info">
              <span className="relative" data-popover>
                <button
                  type="button"
                  aria-label="More"
                  aria-haspopup="menu"
                  aria-expanded={companyOpen}
                  onClick={() => setCompanyOpen((o) => !o)}
                  className="text-[#6b7280]"
                >
                  <Icon name="kebab" size={16} />
                </button>
                {companyOpen && (
                  <div role="menu" className={`${MENU_BOX} right-0 top-[28px] w-[196px] p-2`}>
                    <button type="button" role="menuitem" onClick={closeCompany} className="flex h-[34px] w-full items-center gap-3 px-2 text-left text-[12px] text-[#4b5563] hover:bg-[#f3f6f9]">
                      <Icon name="editSquare" size={14} /> <span className="flex-1">Edit Profile</span>
                      <Icon name="chevronRight" size={13} />
                    </button>
                    <button type="button" role="menuitem" onClick={closeCompany} className="flex h-[34px] w-full items-center gap-3 px-2 text-left text-[12px] text-[#4b5563] hover:bg-[#f3f6f9]">
                      <Icon name="building2" size={14} /> <span className="flex-1">Go to Company Profile</span>
                      <Icon name="chevronRight" size={13} />
                    </button>
                  </div>
                )}
              </span>
            </CardHead>
            <div className="px-[22px] pb-[24px] pt-[18px]">
              <h4 className="text-[14px] font-bold text-[#0f172a]">Headquarter</h4>
              <div className="mt-3 flex gap-4">
                <div className="h-[154px] w-[180px] shrink-0 overflow-hidden rounded-[10px]"><HqMap /></div>
                <ul className="flex flex-col gap-[14px] text-[12.5px] text-[#1f2937]">
                  <li><img src={logoLight} alt="Solaris" className="h-[44px] w-auto" /></li>
                  <li className={`flex items-center gap-2 ${TEAL}`}><Icon name="globe" size={14} /> https://solaris.com</li>
                  <li className={`flex items-center gap-2 ${TEAL}`}><Icon name="link" size={14} /> solaris</li>
                  <li className={`flex items-center gap-2 ${TEAL}`}><Icon name="video" size={14} /> solaris-emp</li>
                  <li className="flex items-center gap-2"><Icon name="phone" size={14} /> +963 111 111 111</li>
                  <li className="flex items-center gap-2 text-[10.5px]"><Icon name="mapPin" size={14} /> Switzerland &amp; Syria | Remote / Online Operations</li>
                </ul>
              </div>
              <h4 className="mt-[22px] text-[14px] font-bold text-[#0f172a]">About Solaris</h4>
              <p className="mt-3 text-justify text-[13px] leading-[23px] text-[#1f2937]">
                SOLARIS is an emerging non-profit organization focused on education, humanitarian support, and
                empowering underserved communities.
                <br />
                We are building a collaborative organization that brings together experienced professionals,
                passionate volunteers, educators, and specialists to create meaningful and sustainable social impact.
              </p>
              <h4 className="mt-[22px] text-[14px] font-bold text-[#0f172a]">Programs &amp; Services</h4>
              <div className="mt-3 flex flex-wrap gap-[8px]">{PROGRAM_TAGS.map((t) => <Tag key={t}>{t}</Tag>)}</div>
            </div>
          </section>

          <section className={CARD}>
            <CardHead title="Participation Distribution">
              <button type="button" aria-label="More" className="text-[#6b7280]"><Icon name="kebab" size={16} /></button>
            </CardHead>
            <div className="flex items-center gap-8 px-[30px] py-[26px]">
              <ParticipationDonut />
              <ul className="flex flex-col gap-[14px] text-[12.5px] text-[#1f2937]">
                {PARTICIPATION.map((p) => (
                  <li key={p.label} className="flex items-center gap-2">
                    <i className="h-[8px] w-[8px] rounded-full" style={{ background: p.color }} />
                    {p.label}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
}
