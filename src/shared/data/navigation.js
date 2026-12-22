/** Sidebar navigation tree for the dashboard shell. */
export const NAV_SECTIONS = [
  {
    id: 'main',
    label: 'Main',
    tone: 'plain',
    items: [{ id: 'dashboard', label: 'Dashboard', icon: 'grid', path: '/dashboard' }],
  },
  {
    id: 'management',
    label: 'MANAGEMENT',
    items: [
      {
        id: 'users',
        label: 'User Management',
        icon: 'users',
        children: [
          { id: 'all-users', label: 'All Users', path: '/dashboard/users' },
          { id: 'add-user', label: 'Add User', path: '/dashboard/users/add' },
          {
            id: 'verification-requests',
            label: 'Verification Requests',
            path: '/dashboard/users/verification',
          },
        ],
      },
      { id: 'roles', label: 'Roles & Permissions', icon: 'shieldUser' },
      { id: 'orgs', label: 'Organizations & Partners', icon: 'idCard' },
    ],
  },
  {
    id: 'learning',
    label: 'LEARNING MANAGEMENT',
    items: [
      { id: 'learning', label: 'Learning Management', icon: 'cap' },
      { id: 'courses', label: 'Course Management', icon: 'book' },
      { id: 'enrollment', label: 'Enrollment Management', icon: 'listCheck' },
      { id: 'assessment', label: 'Assessment & Evaluation', icon: 'clipCheck' },
      { id: 'skills', label: 'Skills & Certificates', icon: 'award' },
      { id: 'content', label: 'Content Review', icon: 'contentReview' },
    ],
  },
  {
    id: 'programs',
    label: 'PROGRAMS & SERVICES',
    items: [
      { id: 'mentorship', label: 'Mentorship & Guidance', icon: 'mentor' },
      { id: 'programs', label: 'Programs & Initiatives', icon: 'rocket' },
      { id: 'opportunities', label: 'Opportunities & Careers', icon: 'briefcase' },
      { id: 'psychosocial', label: 'Psychosocial Support', icon: 'handHeart' },
    ],
  },
  {
    id: 'reporting',
    label: 'REPORTING & COMMUNICATION',
    items: [
      { id: 'reports', label: 'Reports & Analytics', icon: 'chartLine' },
      { id: 'communication', label: 'Communication', icon: 'chat' },
      { id: 'support', label: 'Support Center', icon: 'help' },
    ],
  },
  {
    id: 'system',
    label: 'SYSTEM ADMINISTRATION',
    items: [
      { id: 'regional', label: 'Regional & Service', icon: 'mapPin' },
      { id: 'operations', label: 'Operations & Monitoring', icon: 'activity' },
      { id: 'settings', label: 'System Settings', icon: 'settings' },
    ],
  },
];
