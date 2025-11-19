// Analytics Types

export interface DateRange {
  from: Date;
  to: Date;
}

export interface OverviewMetrics {
  totalUsers: number;
  activeUsersToday: number;
  activeUsersWeek: number;
  activeUsersMonth: number;
  totalCourses: number;
  totalModules: number;
  totalRevenue: number;
  newUsersToday: number;
  avgCompletionRate: number;
}

export interface TrendData {
  date: string;
  count?: number;
  amount?: number;
  value?: number;
}

export interface AnalyticsOverview {
  overview: OverviewMetrics;
  registrationTrends: TrendData[];
  revenueTrends: TrendData[];
}

// User Metrics
export interface ActiveUsersMetrics {
  daily: number;
  weekly: number;
  monthly: number;
}

export interface EngagementMetrics {
  activeRate: number;
  avgTimeSpentMinutes: number;
  totalTimeSpentHours: number;
  avgCompletionRate: number;
}

export interface DropoutMetrics {
  inactiveUsers: {
    thirtyDays: number;
    sixtyDays: number;
    ninetyDays: number;
    thirtyDaysRate: number;
    sixtyDaysRate: number;
    ninetyDaysRate: number;
  };
  incompleteCount: number;
  dropoffModules: Array<{
    moduleId: string;
    _count: number;
  }>;
}

export interface GeographicData {
  country: string;
  count: number;
  percentage: number;
}

export interface UserAnalytics {
  activeUsers?: ActiveUsersMetrics;
  registrationTrends?: TrendData[];
  engagement?: EngagementMetrics;
  dropout?: DropoutMetrics;
  geographic?: GeographicData[];
  users?: UserListItem[];
  pagination?: PaginationData;
}

export interface UserListItem {
  id: string;
  email: string;
  name: string;
  role: string;
  company: string;
  country: string;
  lastLogin: Date | null;
  createdAt: Date;
  modulesCompleted: number;
  totalTimeSpent: number;
  badgeCount: number;
  subscription: string;
}

// Content Metrics
export interface ModuleStats {
  id: string;
  title: string;
  courseTitle: string;
  totalAttempts: number;
  completedCount: number;
  completionRate: number;
  avgCompletion: number;
}

export interface TimeStats {
  id: string;
  title: string;
  courseTitle: string;
  estimatedMinutes: number;
  avgTimeMinutes: number;
  totalTimeHours: number;
  userCount: number;
  estimatedVsActual: number;
}

export interface AssessmentStats {
  id: string;
  title: string;
  moduleTitle: string;
  courseTitle: string;
  passingScore: number;
  totalAttempts: number;
  passedCount: number;
  passRate: number;
  avgScore: number;
  avgAttempts: number;
}

export interface SimulatorStats {
  byType: Array<{
    type: string;
    sessions: number;
    avgDurationMinutes: number;
    avgScore: number;
    totalHours: number;
  }>;
  totalSessions: number;
  completedSessions: number;
  completionRate: number;
  dailyUsage: TrendData[];
}

export interface BottleneckData {
  id: string;
  title: string;
  courseTitle: string;
  orderIndex: number;
  totalUsers: number;
  stoppedUsers: number;
  dropoffRate: number;
  avgTimeBeforeAbandonMinutes: number;
  severity: 'high' | 'medium' | 'low';
}

export interface ContentAnalytics {
  completion?: {
    mostCompleted: ModuleStats[];
    leastCompleted: ModuleStats[];
    allModules: ModuleStats[];
  };
  timeSpent?: TimeStats[];
  assessments?: {
    highestPassRate: AssessmentStats[];
    lowestPassRate: AssessmentStats[];
    allAssessments: AssessmentStats[];
  };
  simulator?: SimulatorStats;
  bottlenecks?: BottleneckData[];
  courses?: Array<{
    id: string;
    title: string;
    category: string;
    moduleCount: number;
    totalEnrollments: number;
    avgCompletion: number;
    totalTimeHours: number;
  }>;
}

// Revenue Metrics
export interface MRRData {
  current: number;
  arr: number;
  byPlan: Record<string, { count: number; mrr: number }>;
  trend: Array<{ month: string; mrr: number }>;
}

export interface ChurnData {
  currentRate: number;
  churned: number;
  trend: Array<{
    month: string;
    churnRate: number;
    churned: number;
  }>;
  recentChurns: number;
}

export interface PaymentFailure {
  id: string;
  amount: number;
  reason: string | null;
  user: string;
  company: string;
  date: Date;
}

export interface FailuresData {
  total: number;
  totalAmount: number;
  failureRate: number;
  byReason: Record<string, { count: number; amount: number }>;
  trend: Array<{ date: string; failed: number }>;
  recentFailures: PaymentFailure[];
}

export interface CouponStats {
  id: string;
  code: string;
  description: string | null;
  discountPercent: number;
  discountAmount: number;
  usedCount: number;
  maxUses: number | null;
  isActive: boolean;
  totalDiscountGiven: number;
  totalRevenue: number;
  validUntil: Date | null;
}

export interface CouponsData {
  total: number;
  active: number;
  totalDiscountGiven: number;
  mostUsed: CouponStats[];
  allCoupons: CouponStats[];
}

export interface RevenueBySource {
  companies: {
    total: number;
    count: number;
    top: Array<{
      companyId: string;
      companyName: string;
      revenue: number;
      transactions: number;
    }>;
  };
  individuals: {
    total: number;
    count: number;
    top: Array<{
      userId: string;
      email: string;
      name: string;
      revenue: number;
      transactions: number;
    }>;
  };
}

export interface RevenueOverview {
  totalRevenue: number;
  avgTransaction: number;
  transactionCount: number;
  trend: Array<{ date: string; revenue: number }>;
}

export interface RevenueAnalytics {
  mrr?: MRRData;
  churn?: ChurnData;
  failures?: FailuresData;
  coupons?: CouponsData;
  bySource?: RevenueBySource;
  overview?: RevenueOverview;
}

// Pagination
export interface PaginationData {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// Export
export interface ExportData {
  format: 'json' | 'csv';
  data: Record<string, unknown>;
  generated: string;
  dateRange?: {
    from: string;
    to: string;
  };
}

// Report Schedule
export interface ReportSchedule {
  id: string;
  name: string;
  reportType: 'daily' | 'weekly' | 'monthly';
  recipients: string[];
  filters: Record<string, unknown> | null;
  lastSentAt: Date | null;
  nextSendAt: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
