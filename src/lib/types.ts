export type Task = {
  id: string;
  type: 'complaint' | 'bin';
  title: string;
  location: string;
  priority: 'High' | 'Medium' | 'Low';
  deadline: Date;
  status: 'Pending' | 'Accepted' | 'In Progress' | 'Completed' | 'Rejected';
  coords: { lat: number; lng: number };
};

export type SmartBin = {
  id: string;
  location: string;
  fillPercentage: number;
  lastCollected: Date;
  status: 'Healthy' | 'Needs Maintenance' | 'Offline';
  coords: { lat: number; lng: number };
};

export type PerformanceData = {
  tasksCompletedToday: number;
  avgResolutionTime: string;
  monthlyPerformanceScore: number;
  incentiveEligibility: boolean;
  weeklySummary: { day: string; tasks: number }[];
};
