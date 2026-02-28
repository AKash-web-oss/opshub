import type { Task, SmartBin, PerformanceData } from '@/lib/types';

export const tasks: Task[] = [
  {
    id: 'TSK-001',
    type: 'complaint',
    title: 'Overflowing bin near Meenakshi Amman Temple',
    location: 'North Chittirai St, Madurai',
    priority: 'High',
    deadline: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // 2 hours from now
    status: 'Pending',
    coords: { lat: 9.9195, lng: 78.1196 },
  },
  {
    id: 'TSK-002',
    type: 'bin',
    title: 'Scheduled collection for Smart Bin SB-105',
    location: 'Goripalayam Junction',
    priority: 'Medium',
    deadline: new Date(new Date().getTime() + 4 * 60 * 60 * 1000), // 4 hours from now
    status: 'Pending',
    coords: { lat: 9.9333, lng: 78.1331 },
  },
  {
    id: 'TSK-003',
    type: 'complaint',
    title: 'Garbage pile on sidewalk',
    location: 'Simmakkal, Madurai Main',
    priority: 'Medium',
    deadline: new Date(new Date().getTime() + 6 * 60 * 60 * 1000), // 6 hours from now
    status: 'Accepted',
    coords: { lat: 9.9255, lng: 78.1238 },
  },
  {
    id: 'TSK-004',
    type: 'complaint',
    title: 'Street cleaning required at Vilakkuthoon',
    location: 'South Masi Street',
    priority: 'Low',
    deadline: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // 24 hours from now
    status: 'Pending',
    coords: { lat: 9.9168, lng: 78.1213 },
  },
  {
    id: 'TSK-005',
    type: 'bin',
    title: 'Critical alert for Smart Bin SB-023',
    location: 'Arapalayam Bus Stand',
    priority: 'High',
    deadline: new Date(new Date().getTime() + 1 * 60 * 60 * 1000), // 1 hour from now
    status: 'In Progress',
    coords: { lat: 9.9213, lng: 78.1021 },
  },
];

export const smartBins: SmartBin[] = [
  {
    id: 'SB-105',
    location: 'Goripalayam Junction',
    fillPercentage: 85,
    lastCollected: new Date(new Date().getTime() - 18 * 60 * 60 * 1000), // 18 hours ago
    status: 'Healthy',
    coords: { lat: 9.9333, lng: 78.1331 },
  },
  {
    id: 'SB-023',
    location: 'Arapalayam Bus Stand',
    fillPercentage: 98,
    lastCollected: new Date(new Date().getTime() - 22 * 60 * 60 * 1000), // 22 hours ago
    status: 'Healthy',
    coords: { lat: 9.9213, lng: 78.1021 },
  },
  {
    id: 'SB-078',
    location: 'Mattuthavani Bus Stand',
    fillPercentage: 45,
    lastCollected: new Date(new Date().getTime() - 8 * 60 * 60 * 1000), // 8 hours ago
    status: 'Healthy',
    coords: { lat: 9.936, lng: 78.1466 },
  },
  {
    id: 'SB-112',
    location: 'Periyar Bus Stand',
    fillPercentage: 60,
    lastCollected: new Date(new Date().getTime() - 12 * 60 * 60 * 1000), // 12 hours ago
    status: 'Needs Maintenance',
    coords: { lat: 9.915, lng: 78.1157 },
  },
];

export const performanceData: PerformanceData = {
  tasksCompletedToday: 8,
  avgResolutionTime: '3h 15m',
  monthlyPerformanceScore: 92,
  incentiveEligibility: true,
  weeklySummary: [
    { day: 'Mon', tasks: 10 },
    { day: 'Tue', tasks: 12 },
    { day: 'Wed', tasks: 8 },
    { day: 'Thu', tasks: 14 },
    { day: 'Fri', tasks: 9 },
    { day: 'Sat', tasks: 11 },
    { day: 'Sun', tasks: 7 },
  ],
};
