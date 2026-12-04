/**
 * Static mock data that drives the Solaris admin dashboard screens.
 * Values mirror the supplied Figma frames.
 */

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

export const QUICK_ACTIONS = [
  { icon: 'userEdit', title: 'Add User', link: 'Add New User' },
  { icon: 'courseDoc', title: 'Create Course', link: 'Add New Course' },
  { icon: 'folderPlus', title: 'Create Program', link: 'Add New Program' },
  { icon: 'folderPlus', title: 'Create Program', link: 'Add New Program' },
  { icon: 'partnerCard', title: 'Add Partner', link: 'Add New Partner' },
  { icon: 'opportunity', title: 'Create Opportunity', link: 'Add New Opportunity' },
];

export const STATS = [
  { value: '12,450', label: 'Total Users', icon: 'users' },
  { value: '3,820', label: 'Active Enrollments', icon: 'listCheck' },
  { value: '2,000', label: 'Active Trainers & Experts', icon: 'usersGroup' },
  { value: '100', label: 'Active Programs', icon: 'rocket' },
];

export const SCHEDULE = [
  { date: '25 May', time: '10:00 AM', title: 'Digital Skills', subtitle: 'Training Session' },
  { date: '28 May', time: '02:00 PM', title: 'Program Meeting', subtitle: 'Program Coordination Meeting' },
];

export const REMINDERS = [
  { title: 'Review Pending Course Submissions', date: '18 Jun 2024,Friday' },
  { title: 'Follow Up on Enrollment Requests', date: '18 Jun 2024,Friday' },
];

/** September 2021 grid exactly as drawn in the design. */
export const CALENDAR_ROWS = [
  [
    { d: '25', dim: true }, { d: '26', dim: true }, { d: '27', dim: true }, { d: '28', dim: true },
    { d: '29', dim: true }, { d: '30', dim: true }, { d: '01' },
  ],
  ['02', '03', '04', '05', '06', '07', '08'].map((d) => ({ d })),
  ['09', '10', '11', '12', '13', '14', '15'].map((d) => ({ d })),
  [
    { d: '16' }, { d: '17', edge: 'start' }, { d: '18', range: true }, { d: '19', range: true },
    { d: '20', range: true }, { d: '21', range: true }, { d: '22', edge: 'end' },
  ],
  ['23', '24', '25', '26', '27', '28', '29'].map((d) => ({ d })),
  [
    { d: '30' }, { d: '31', outlined: true }, { d: '01', dim: true }, { d: '02', dim: true },
    { d: '03', dim: true }, { d: '04', dim: true }, { d: '05', dim: true },
  ],
];

/** Flat avatar presets used by <Avatar /> (colours only, no photos). */
export const AVATARS = {
  nick: { bg: '#8fb7a3', skin: '#e7b894', hair: '#2b2220', style: 'short', shirt: '#33415a', beard: true, glasses: true },
  jason: { bg: '#8fb7a3', skin: '#e7b894', hair: '#2b2220', style: 'short', shirt: '#33415a', beard: true, glasses: true },
  tyler: { bg: '#d95f4a', skin: '#e2a67f', hair: '#3a2a1e', style: 'short', shirt: '#5b3b2c', beard: true },
  esther: { bg: '#f2c14e', skin: '#f0c9a8', hair: '#d8b25a', style: 'long', shirt: '#f4efe6' },
  jacob: { bg: '#1e88e5', skin: '#8d5a3b', hair: '#161212', style: 'short', shirt: '#f1f1f1', beard: true },
  cody: { bg: '#b9bcc2', skin: '#d9a98a', hair: '#4a3d36', style: 'short', shirt: '#4b4f57', beard: true, glasses: true },
  leslie: { bg: '#e8745a', skin: '#e6b090', hair: '#7a3b22', style: 'long', shirt: '#2f6b60' },
  robert: { bg: '#6fb7d8', skin: '#e0a07a', hair: '#8a4a22', style: 'short', shirt: '#d9503f', beard: true, glasses: true },
  guy: { bg: '#c9cdd2', skin: '#d6a98c', hair: '#c9c9c9', style: 'bald', shirt: '#66707c', beard: true, glasses: true },
  theresa: { bg: '#8e44ad', skin: '#e8b99a', hair: '#1f1416', style: 'long', shirt: '#f4efe6' },
  marvin: { bg: '#d8c7ad', skin: '#d5a07c', hair: '#3a2b22', style: 'short', shirt: '#7e5a45', beard: true },
  ronald: { bg: '#3fa7a0', skin: '#c58b63', hair: '#1f1a18', style: 'short', shirt: '#35506b', beard: true },
  anime1: { bg: '#fbeedd', skin: '#fbd9bd', hair: '#8a5a3a', style: 'bun', shirt: '#f4efe6' },
  anime2: { bg: '#7aa3b4', skin: '#e2b08c', hair: '#201a18', style: 'short', shirt: '#303846', beard: true },
  anime3: { bg: '#fbeedd', skin: '#fbd9bd', hair: '#7a4b32', style: 'bun', shirt: '#f6f0e4' },
};

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Registrations (in thousands) for the dark bar chart on /users (read off the Figma bars). */
export const REGISTRATIONS = [23, 16, 44, 16, 55, 72, 98, 72, 98, 58, 44, 72];

export const USERS = [
  { id: 'SOL-00124', name: 'Tyler Hero', email: 'tyler.hero@gmail.com', avatar: 'tyler', type: 'Platform User', role: 'Admin', status: 'Active', verification: 'Verified', country: 'Estonia', flag: 'EE' },
  { id: 'SOL-00125', name: 'Esther Howard', email: 'esther.howard@gmail.com', avatar: 'esther', type: 'Team Member', role: 'Learner', status: 'Inactive', verification: 'Pending', country: 'Malaysia', flag: 'MY' },
  { id: 'SOL-00126', name: 'Jacob Jones', email: 'jacob.jones@gmail.com', avatar: 'jacob', type: 'Platform User', role: 'UI/UX Designer', status: 'Blocked', verification: 'Rejected', country: 'Ukraine', flag: 'UA' },
  { id: 'SOL-00127', name: 'Cody Fisher', email: 'cody.fisher@gmail.com', avatar: 'cody', type: 'Platform User', role: 'Manager', status: 'Suspended', verification: 'Verified', country: 'Canada', flag: 'CA' },
  { id: 'SOL-00128', name: 'Leslie Alexander', email: 'leslie.alexander@gmail.com', avatar: 'leslie', type: 'Super Admin', role: 'Super Admin', status: 'Active', verification: 'Verified', country: 'India', flag: 'IN', hover: true },
  { id: 'SOL-00129', name: 'Robert Fox', email: 'robert.fox@gmail.com', avatar: 'robert', type: 'Platform User', role: 'Developer', status: 'Active', verification: 'Rejected', country: 'USA', flag: 'US' },
  { id: 'SOL-00130', name: 'Guy Hawkins', email: 'guy.hawkins@gmail.com', avatar: 'guy', type: 'Team Member', role: 'Trainer', status: 'Deactivated', verification: 'Pending', country: 'Turkey', flag: 'TR' },
  { id: 'SOL-00131', name: 'Theresa Webb', email: 'theresa.webb@gmail.com', avatar: 'theresa', type: 'Team Member', role: 'Content Manager', status: 'Blocked', verification: 'Pending', country: 'Brasil', flag: 'BR' },
  { id: 'SOL-00132', name: 'Marvin McKinney', email: 'marvin.mckinney@gmail.com', avatar: 'marvin', type: 'Team Member', role: 'Learner', status: 'Active', verification: 'Verified', country: 'Latvia', flag: 'LV' },
  { id: 'SOL-00133', name: 'Ronald Richards', email: 'ronald.richards@gmail.com', avatar: 'ronald', type: 'Team Member', role: 'Manager', status: 'Active', verification: 'Verified', country: 'Uruguay', flag: 'UY' },
];

export const USER_ACTIONS = [
  { icon: 'eye', label: 'View Profile', primary: true },
  { icon: 'editSquare', label: 'Edit User' },
  { icon: 'shieldCheck', label: 'Manage Roles' },
  { icon: 'history', label: 'View Activity' },
  { icon: 'userMinus', label: 'Suspend Account' },
  { icon: 'userDeactivate', label: 'Deactivate Account', toggle: true },
];

export const VERIFICATION_STATS = [
  { value: '2,480', label: 'Total Requests' },
  { value: '185', label: 'Pending Review' },
  { value: '2,120', label: 'Approved' },
  { value: '175', label: 'Rejected' },
];

export const VERIFICATION_ROWS = [
  { id: 'VR-1028', user: USERS[0], docs: 'Platform User', reviewer: 'Unassigned', status: 'Verified' },
  { id: 'VR-1029', user: USERS[1], docs: 'Team Member', reviewer: 'Wessal', status: 'Verified' },
  { id: 'VR-1030', user: USERS[2], docs: 'Team Member', reviewer: 'Wessal', status: 'Pending' },
  { id: 'VR-1031', user: USERS[3], docs: 'Platform User', reviewer: 'Ahmed', status: 'Under Review' },
  { id: 'VR-1032', user: USERS[4], docs: 'Super Admin', reviewer: 'Muhammed', status: 'Verified', hover: true },
  { id: 'VR-1033', user: USERS[5], docs: 'Platform User', reviewer: 'Ahlam', status: 'Rejected' },
  { id: 'VR-1034', user: USERS[6], docs: 'Team Member', reviewer: 'Wessal', status: 'Pending' },
  { id: 'VR-1035', user: USERS[7], docs: 'Team Member', reviewer: 'Ahlam', status: 'Pending' },
  { id: 'VR-1036', user: USERS[8], docs: 'Team Member', reviewer: 'Ahlam', status: 'Verified' },
  { id: 'VR-1037', user: USERS[9], docs: 'Team Member', reviewer: 'Ahlam', status: 'Verified' },
];

export const REQUEST_ACTIONS = [
  { icon: 'eye', label: 'View Request', primary: true },
  { icon: 'editSquare', label: 'Edit Request' },
  { icon: 'userSearch', label: 'Assign Reviewer' },
  { icon: 'history', label: 'View Review History' },
];

export const PARTICIPATION = [
  { label: 'Education & Training', value: 32, color: '#1f7471' },
  { label: "Women's Empowerment", value: 28, color: '#e0894a' },
  { label: 'Skills & Career Development', value: 18, color: '#2f9a5a' },
  { label: 'Community Initiatives', value: 12, color: '#b5485c' },
  { label: 'Psychosocial Support', value: 10, color: '#c9a43f' },
];

export const PROGRAM_TAGS = [
  'Training Courses', 'Educational Programs', 'Tutoring & Learning Support',
  'Digital Skills Development', 'Professional Skills Development', 'Volunteer Opportunities',
  'Mentorship & Guidance', "Women's Empowerment", 'Youth Development',
  'Psychosocial Support', 'Community Initiatives', 'Skills & Opportunities Matching',
];

export const FLAG_COLORS = {
  EE: ['#1f6fd1', '#111', '#fff'],
  MY: ['#cc0f2f', '#fff', '#1c2f78'],
  UA: ['#1f6fd1', '#f5d000'],
  CA: ['#e11d2e', '#fff', '#e11d2e'],
  IN: ['#f59a2c', '#fff', '#1c9a45'],
  US: ['#d6263b', '#fff', '#1c3f94'],
  TR: ['#e11d2e', '#e11d2e'],
  BR: ['#1c9a45', '#f5d000'],
  LV: ['#9d2235', '#fff', '#9d2235'],
  UY: ['#fff', '#6fa8dc', '#fff'],
};
