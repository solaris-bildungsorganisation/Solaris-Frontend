import { useState } from 'react';
import { DashboardLayout } from '../../../layout';
import { Icon } from '../../../shared/components/icons';
import { BTN } from '../../../shared/constants/styles';
import { PageHead } from '../components';

const inputClass =
  'h-[39px] w-full rounded-lg border border-[#d0d5dd] bg-white px-3 text-sm text-[#3b4a63] outline-none placeholder:text-gray-400 focus:border-[#3b4a63]';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-gray-700';

function SectionCard({ title, description, children }) {
  return (
    <section className="rounded-xl border border-gray-200 bg-white px-5 py-5 shadow-sm">
      <div className="mb-5 border-b border-gray-100 pb-3">
        <h2 className="text-sm font-semibold text-gray-800">{title}</h2>
        <p className="mt-0.5 text-xs text-gray-500">{description}</p>
      </div>

      {children}
    </section>
  );
}

export default function AddUser({ theme = 'dark', onNavigate, openMenu = null, overlay = null }) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    displayName: '',
    email: '',
    phone: '',
    country: '',
    region: '',
    language: '',
    timeZone: '',
    organization: '',
    membership: '',
  });

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('New User:', formData);
  };

  return (
    <DashboardLayout
      theme={theme}
      activeId="add-user"
      breadcrumb={['User Management', 'Add User']}
      openMenu={openMenu}
      onNavigate={onNavigate}
      overlay={overlay}
    >
      <PageHead
        title="Add User"
        subtitle="Create a user account and assign their regional, language, and organization membership settings."
      />

      <div className="max-w-5xl">
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Personal Information */}
          <SectionCard
            title="Personal & Contact Information"
            description="Core profile identity and primary communication channels"
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>First Name</label>
                <input
                  value={formData.firstName}
                  onChange={(e) => updateField('firstName', e.target.value)}
                  placeholder="Enter first name"
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Last Name</label>
                <input
                  value={formData.lastName}
                  onChange={(e) => updateField('lastName', e.target.value)}
                  placeholder="Enter last name"
                  className={inputClass}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Display Name</label>
                <input
                  value={formData.displayName}
                  onChange={(e) => updateField('displayName', e.target.value)}
                  placeholder="Name shown across the workspace (e.g. Layla Al-Harbi)"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <div className="relative">
                  <Icon
                    name="mail"
                    size={16}
                    strokeWidth={1.7}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="username@organization.com"
                    className={`${inputClass} pl-10`}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Phone Number</label>
                <div className="relative">
                  <Icon
                    name="phone"
                    size={16}
                    strokeWidth={1.7}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                  />

                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="+966 50 000 0000"
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>
            </div>
          </SectionCard>

          {/* Locale & Organization */}
          <SectionCard
            title="Locale & Organization Assignment"
            description="Regional preferences, interface language, and organization access"
          >
            <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Country ID</label>
                <select
                  value={formData.country}
                  onChange={(e) => updateField('country', e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    Select country
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Region ID</label>
                <select
                  value={formData.region}
                  onChange={(e) => updateField('region', e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    Select region
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Interface Language ID</label>
                <select
                  value={formData.language}
                  onChange={(e) => updateField('language', e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    Select interface language
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Time Zone</label>
                <select
                  value={formData.timeZone}
                  onChange={(e) => updateField('timeZone', e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    Select time zone
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Organization ID</label>
                <select
                  value={formData.organization}
                  onChange={(e) => updateField('organization', e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    Select organization
                  </option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Membership Type</label>
                <select
                  value={formData.membership}
                  onChange={(e) => updateField('membership', e.target.value)}
                  className={`${inputClass} cursor-pointer`}
                >
                  <option value="" disabled>
                    Select membership type
                  </option>
                </select>
              </div>
            </div>
          </SectionCard>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-4">
            <button type="button" className={BTN.outline}>
              Cancel
            </button>
            <button type="submit" className={BTN.navy}>
              Create User
            </button>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
}
