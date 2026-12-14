/** Static content for the dashboard home screen. */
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
