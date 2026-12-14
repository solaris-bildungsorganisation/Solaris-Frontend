/** Mock users and the row actions / verification data used by the user screens. */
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
