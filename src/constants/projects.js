export const PROJECTS = [
  {
    id: 'PRJ-001',
    name: 'Skyline Tower Phase II',
    status: 'active',
    startDate: '2024-03-01',
    location: 'Downtown Mumbai, Maharashtra',
    contractor: 'Apex Constructions Ltd.',
    progress: 68,
    description: '42-storey mixed-use commercial tower with retail podium',
  },
  {
    id: 'PRJ-002',
    name: 'NH-48 Highway Expansion',
    status: 'active',
    startDate: '2024-01-15',
    location: 'Pune–Mumbai Expressway, MH',
    contractor: 'RoadBuild Infrastructure',
    progress: 34,
    description: '18 km 6-lane highway widening and bridge upgrades',
  },
  {
    id: 'PRJ-003',
    name: 'Greenfield Industrial Park',
    status: 'on-hold',
    startDate: '2023-11-20',
    location: 'Chakan, Pune District',
    contractor: 'BuildRight Corp.',
    progress: 52,
    description: 'Industrial warehouse complex — Phase 1 of 3',
  },
  {
    id: 'PRJ-004',
    name: 'Metro Rail Depot',
    status: 'completed',
    startDate: '2023-06-10',
    location: 'Thane, Maharashtra',
    contractor: 'Urban Metro Builders',
    progress: 100,
    description: 'Maintenance depot facility for metro line extension',
  },
  {
    id: 'PRJ-005',
    name: 'Riverside Residential Complex',
    status: 'active',
    startDate: '2024-05-01',
    location: 'Nashik, Maharashtra',
    contractor: 'HomeCraft Developers',
    progress: 12,
    description: '8-tower residential complex with 1200 units',
  },
];

export const STATUS_CONFIG = {
  active:    { label: 'Active',    bg: 'bg-emerald-100 dark:bg-emerald-900/40', text: 'text-emerald-700 dark:text-emerald-400', dot: 'bg-emerald-500' },
  'on-hold': { label: 'On Hold',   bg: 'bg-amber-100 dark:bg-amber-900/40',    text: 'text-amber-700 dark:text-amber-400',    dot: 'bg-amber-500' },
  completed: { label: 'Completed', bg: 'bg-sky-100 dark:bg-sky-900/40',        text: 'text-sky-700 dark:text-sky-400',        dot: 'bg-sky-500' },
};

export const WEATHER_OPTIONS = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Rainy', 'Stormy', 'Foggy'];

export const MOCK_USER = {
  email: 'test@test.com',
  password: '123456',
  name: 'Amit Kumar',
  role: 'Site Engineer',
  avatar: 'AK',
};
