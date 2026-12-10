export const INITIAL_USER = {
  displayName: 'Alex Morgan',
  email: 'alex.morgan@platform.example.com',
  isEmailVerified: true,
  jobTitle: 'Senior Platform Engineer',
  avatarUrl: 'https://avatars.githubusercontent.com/u/96431149?v=4',
};

export const INITIAL_PREFERENCES = {
  darkMode: false,
  compactTableView: false,
  autoRefreshDashboards: true,
  defaultLandingPage: 'Dashboard',
};

export const INITIAL_CONNECTED_SERVICES = [
  {
    id: 'github',
    name: 'GitHub',
    type: 'oauth',
    connected: true,
    username: '@alex-morgan-dev',
    lastSynced: '10 minutes ago',
    description: 'Repository access, commit tracking, and PR automation',
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    type: 'oauth',
    connected: false,
    username: null,
    lastSynced: null,
    description: 'GitLab CI/CD pipeline integration and issue tracking',
  },
  {
    id: 'google',
    name: 'Google',
    type: 'oauth',
    connected: true,
    username: 'alex.morgan@gmail.com',
    lastSynced: '2 hours ago',
    description: 'Single sign-on and Google Cloud platform resources',
  },
];

export const EMPTY_USER = {
  displayName: 'New User',
  email: 'newuser@example.com',
  isEmailVerified: false,
  jobTitle: '',
  avatarUrl: 'https://avatars.githubusercontent.com/u/96431149?v=4',
};

export const EMPTY_SERVICES = [
  {
    id: 'github',
    name: 'GitHub',
    type: 'oauth',
    connected: false,
    username: null,
    lastSynced: null,
    description: 'Repository access, commit tracking, and PR automation',
  },
  {
    id: 'gitlab',
    name: 'GitLab',
    type: 'oauth',
    connected: false,
    username: null,
    lastSynced: null,
    description: 'GitLab CI/CD pipeline integration and issue tracking',
  },
  {
    id: 'google',
    name: 'Google',
    type: 'oauth',
    connected: false,
    username: null,
    lastSynced: null,
    description: 'Single sign-on and Google Cloud platform resources',
  },
];
