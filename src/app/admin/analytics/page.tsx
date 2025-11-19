'use client';

import { useState, useEffect, useCallback } from 'react';
import { format, subMonths } from 'date-fns';
import {
  Users,
  BookOpen,
  DollarSign,
  Activity,
  TrendingUp,
  TrendingDown,
  Clock,
  Award,
  AlertTriangle,
  Globe,
  Percent,
  CreditCard,
  Tag,
  Building,
  User as UserIcon,
  Play,
  Target,
  BarChart3
} from 'lucide-react';

import { StatsCard, StatsGrid } from '@/components/admin/stats-card';
import {
  ChartContainer,
  AreaChartComponent,
  LineChartComponent,
  BarChartComponent,
  PieChartComponent,
  CHART_COLORS
} from '@/components/admin/charts';
import { DataTable, StatusBadge } from '@/components/admin/data-table';
import {
  DateRangePicker,
  ExportMenu,
  RefreshButton,
  BossModeToggle,
  TabNavigation,
  Skeleton,
  Modal,
  WorldMap,
  ProgressBar
} from '@/components/admin/dashboard-utils';

// Types
interface DateRange {
  from: Date;
  to: Date;
}

interface AnalyticsData {
  overview: {
    totalUsers: number;
    activeUsersToday: number;
    activeUsersWeek: number;
    activeUsersMonth: number;
    totalCourses: number;
    totalModules: number;
    totalRevenue: number;
    newUsersToday: number;
    avgCompletionRate: number;
  };
  registrationTrends: Array<{ date: string; count: number }>;
  revenueTrends: Array<{ date: string; amount: number }>;
}

export default function AdminAnalyticsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [bossMode, setBossMode] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [dateRange, setDateRange] = useState<DateRange>({
    from: subMonths(new Date(), 1),
    to: new Date()
  });
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null);
  const [userMetrics, setUserMetrics] = useState<Record<string, unknown> | null>(null);
  const [contentMetrics, setContentMetrics] = useState<Record<string, unknown> | null>(null);
  const [revenueMetrics, setRevenueMetrics] = useState<Record<string, unknown> | null>(null);
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // Fetch analytics data
  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        dateFrom: dateRange.from.toISOString(),
        dateTo: dateRange.to.toISOString()
      });

      const [overviewRes, usersRes, contentRes, revenueRes] = await Promise.all([
        fetch(`/api/admin/analytics?${params}`),
        fetch(`/api/admin/analytics/users?${params}`),
        fetch(`/api/admin/analytics/content?${params}`),
        fetch(`/api/admin/analytics/revenue?${params}`)
      ]);

      const [overview, users, content, revenue] = await Promise.all([
        overviewRes.json(),
        usersRes.json(),
        contentRes.json(),
        revenueRes.json()
      ]);

      setAnalyticsData(overview);
      setUserMetrics(users);
      setContentMetrics(content);
      setRevenueMetrics(revenue);
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setIsLoading(false);
    }
  }, [dateRange]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Auto-refresh in boss mode
  useEffect(() => {
    if (bossMode) {
      const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds
      return () => clearInterval(interval);
    }
  }, [bossMode, fetchData]);

  // Export handlers
  const handleExportPDF = async () => {
    try {
      const response = await fetch(`/api/admin/analytics/export?type=all&format=json&dateFrom=${dateRange.from.toISOString()}&dateTo=${dateRange.to.toISOString()}`);
      const data = await response.json();

      // In production, you'd generate actual PDF here
      // For now, we'll create a downloadable JSON
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `analytics-report-${format(new Date(), 'yyyy-MM-dd')}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Export error:', error);
    }
  };

  const handleExportCSV = async () => {
    try {
      const response = await fetch(`/api/admin/analytics/export?type=all&format=csv&dateFrom=${dateRange.from.toISOString()}&dateTo=${dateRange.to.toISOString()}`);
      const data = await response.json();

      // Download each CSV
      Object.entries(data.data).forEach(([key, csv]) => {
        const blob = new Blob([csv as string], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${key}-${format(new Date(), 'yyyy-MM-dd')}.csv`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    } catch (error) {
      console.error('Export error:', error);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'users', label: 'Users', icon: <Users className="h-4 w-4" /> },
    { id: 'content', label: 'Content', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'revenue', label: 'Revenue', icon: <DollarSign className="h-4 w-4" /> }
  ];

  if (isLoading && !analyticsData) {
    return (
      <div className="min-h-screen bg-[hsl(var(--retro-cream))] p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <Skeleton className="h-16 w-full" />
          <div className="grid grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-[hsl(var(--retro-cream))] ${bossMode ? 'boss-mode' : ''}`}>
      {/* Header */}
      <div className="sticky top-0 z-30 bg-white border-b-2 border-[hsl(var(--retro-teal))]">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-[hsl(var(--retro-brown))]">
                Analytics Dashboard
              </h1>
              <p className="text-sm text-[hsl(var(--retro-brown))] opacity-70">
                Real-time insights into your LMS performance
              </p>
            </div>
            <div className="flex items-center gap-3">
              <RefreshButton onClick={fetchData} isLoading={isLoading} />
              <DateRangePicker value={dateRange} onChange={setDateRange} />
              <ExportMenu
                onExportPDF={handleExportPDF}
                onExportCSV={handleExportCSV}
                onScheduleReport={() => setShowScheduleModal(true)}
              />
              <BossModeToggle isEnabled={bossMode} onToggle={() => setBossMode(!bossMode)} />
            </div>
          </div>

          {!bossMode && (
            <div className="mt-4">
              <TabNavigation
                tabs={tabs}
                activeTab={activeTab}
                onChange={setActiveTab}
              />
            </div>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {bossMode ? (
          <BossModeView
            analyticsData={analyticsData}
            userMetrics={userMetrics}
            contentMetrics={contentMetrics}
            revenueMetrics={revenueMetrics}
          />
        ) : (
          <>
            {activeTab === 'overview' && (
              <OverviewSection
                data={analyticsData}
                userMetrics={userMetrics}
                revenueMetrics={revenueMetrics}
              />
            )}
            {activeTab === 'users' && (
              <UsersSection data={userMetrics} />
            )}
            {activeTab === 'content' && (
              <ContentSection data={contentMetrics} />
            )}
            {activeTab === 'revenue' && (
              <RevenueSection data={revenueMetrics} />
            )}
          </>
        )}
      </div>

      {/* Schedule Report Modal */}
      <Modal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        title="Schedule Automated Report"
      >
        <ScheduleReportForm onClose={() => setShowScheduleModal(false)} />
      </Modal>
    </div>
  );
}

// Overview Section
function OverviewSection({
  data,
  userMetrics,
  revenueMetrics
}: {
  data: AnalyticsData | null;
  userMetrics: Record<string, unknown> | null;
  revenueMetrics: Record<string, unknown> | null;
}) {
  if (!data) return null;

  const { overview, registrationTrends, revenueTrends } = data;

  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <StatsGrid columns={4}>
        <StatsCard
          title="Total Users"
          value={overview.totalUsers}
          icon={Users}
          color="teal"
          change={12.5}
          changeLabel="vs last month"
        />
        <StatsCard
          title="Active Today"
          value={overview.activeUsersToday}
          icon={Activity}
          color="green"
        />
        <StatsCard
          title="Total Revenue"
          value={`$${overview.totalRevenue.toLocaleString()}`}
          icon={DollarSign}
          color="orange"
          change={8.3}
          changeLabel="vs last month"
        />
        <StatsCard
          title="Avg Completion"
          value={`${overview.avgCompletionRate.toFixed(1)}%`}
          icon={Target}
          color="purple"
        />
      </StatsGrid>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartContainer
          title="User Registrations"
          subtitle="New users over time"
        >
          <AreaChartComponent
            data={registrationTrends}
            dataKey="count"
            xAxisKey="date"
            color={CHART_COLORS[0]}
          />
        </ChartContainer>

        <ChartContainer
          title="Revenue Trend"
          subtitle="Daily revenue over time"
        >
          <AreaChartComponent
            data={revenueTrends}
            dataKey="amount"
            xAxisKey="date"
            color={CHART_COLORS[1]}
            gradientId="revenueGradient"
          />
        </ChartContainer>
      </div>

      {/* Secondary Metrics */}
      <StatsGrid columns={4}>
        <StatsCard
          title="Active This Week"
          value={overview.activeUsersWeek}
          icon={TrendingUp}
          color="yellow"
        />
        <StatsCard
          title="Active This Month"
          value={overview.activeUsersMonth}
          icon={TrendingUp}
          color="pink"
        />
        <StatsCard
          title="Total Courses"
          value={overview.totalCourses}
          icon={BookOpen}
          color="purple"
        />
        <StatsCard
          title="Total Modules"
          value={overview.totalModules}
          icon={BookOpen}
          color="green"
        />
      </StatsGrid>
    </div>
  );
}

// Users Section
function UsersSection({ data }: { data: Record<string, unknown> | null }) {
  if (!data) return null;

  const activeUsers = data.activeUsers as { daily: number; weekly: number; monthly: number } | undefined;
  const engagement = data.engagement as { activeRate: number; avgTimeSpentMinutes: number; avgCompletionRate: number } | undefined;
  const dropout = data.dropout as { inactiveUsers: { thirtyDays: number; sixtyDays: number; ninetyDays: number }; incompleteCount: number } | undefined;
  const geographic = data.geographic as Array<{ country: string; count: number; percentage: number }> | undefined;
  const registrationTrends = data.registrationTrends as Array<{ date: string; count: number }> | undefined;

  return (
    <div className="space-y-6">
      {/* Active Users */}
      <StatsGrid columns={3}>
        <StatsCard
          title="Daily Active Users"
          value={activeUsers?.daily || 0}
          icon={Activity}
          color="teal"
        />
        <StatsCard
          title="Weekly Active Users"
          value={activeUsers?.weekly || 0}
          icon={Activity}
          color="orange"
        />
        <StatsCard
          title="Monthly Active Users"
          value={activeUsers?.monthly || 0}
          icon={Activity}
          color="yellow"
        />
      </StatsGrid>

      {/* Registration Trends */}
      {registrationTrends && (
        <ChartContainer
          title="Registration Trends"
          subtitle="User signups over time"
        >
          <BarChartComponent
            data={registrationTrends}
            bars={[{ dataKey: 'count', name: 'Registrations' }]}
            xAxisKey="date"
            height={250}
          />
        </ChartContainer>
      )}

      {/* Engagement Metrics */}
      {engagement && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartContainer title="Engagement Rates">
            <div className="space-y-4 p-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-[hsl(var(--retro-brown))]">Active Rate</span>
                  <span className="text-sm font-bold text-[hsl(var(--retro-teal))]">{engagement.activeRate.toFixed(1)}%</span>
                </div>
                <ProgressBar value={engagement.activeRate} color="teal" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-[hsl(var(--retro-brown))]">Avg Completion Rate</span>
                  <span className="text-sm font-bold text-[hsl(var(--retro-orange))]">{engagement.avgCompletionRate.toFixed(1)}%</span>
                </div>
                <ProgressBar value={engagement.avgCompletionRate} color="orange" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-[hsl(var(--retro-brown))]">Avg Time Spent</span>
                  <span className="text-sm font-bold text-[hsl(var(--retro-purple))]">{engagement.avgTimeSpentMinutes.toFixed(0)} min</span>
                </div>
              </div>
            </div>
          </ChartContainer>

          {/* Dropout Analysis */}
          {dropout && (
            <ChartContainer title="Dropout Analysis">
              <div className="p-4">
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 rounded-lg bg-[hsl(var(--retro-yellow-light))]">
                    <p className="text-2xl font-bold text-[hsl(var(--retro-brown))]">{dropout.inactiveUsers.thirtyDays}</p>
                    <p className="text-xs text-[hsl(var(--retro-brown))] opacity-70">30 Days</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-[hsl(var(--retro-orange-light))]">
                    <p className="text-2xl font-bold text-[hsl(var(--retro-brown))]">{dropout.inactiveUsers.sixtyDays}</p>
                    <p className="text-xs text-[hsl(var(--retro-brown))] opacity-70">60 Days</p>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-[hsl(var(--retro-pink-light))]">
                    <p className="text-2xl font-bold text-[hsl(var(--retro-brown))]">{dropout.inactiveUsers.ninetyDays}</p>
                    <p className="text-xs text-[hsl(var(--retro-brown))] opacity-70">90 Days</p>
                  </div>
                </div>
                <div className="text-center pt-4 border-t border-[hsl(var(--retro-cream))]">
                  <p className="text-lg font-bold text-[hsl(var(--retro-pink))]">{dropout.incompleteCount}</p>
                  <p className="text-xs text-[hsl(var(--retro-brown))] opacity-70">Users with incomplete courses</p>
                </div>
              </div>
            </ChartContainer>
          )}
        </div>
      )}

      {/* Geographic Distribution */}
      {geographic && geographic.length > 0 && (
        <ChartContainer title="Geographic Distribution" subtitle="Users by country">
          <WorldMap data={geographic} />
        </ChartContainer>
      )}
    </div>
  );
}

// Content Section
function ContentSection({ data }: { data: Record<string, unknown> | null }) {
  if (!data) return null;

  const completion = data.completion as {
    mostCompleted: Array<{ title: string; courseTitle: string; completionRate: number }>;
    leastCompleted: Array<{ title: string; courseTitle: string; completionRate: number }>;
  } | undefined;

  const assessments = data.assessments as {
    highestPassRate: Array<{ title: string; passRate: number; avgScore: number }>;
    lowestPassRate: Array<{ title: string; passRate: number; avgScore: number }>;
  } | undefined;

  const simulator = data.simulator as {
    totalSessions: number;
    completionRate: number;
    byType: Array<{ type: string; sessions: number; avgDurationMinutes: number }>;
    dailyUsage: Array<{ date: string; count: number }>;
  } | undefined;

  const bottlenecks = data.bottlenecks as Array<{
    title: string;
    courseTitle: string;
    dropoffRate: number;
    severity: string;
  }> | undefined;

  return (
    <div className="space-y-6">
      {/* Completion Rates */}
      {completion && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartContainer title="Most Completed Modules" subtitle="Highest completion rates">
            <div className="space-y-3 p-4">
              {completion.mostCompleted.slice(0, 5).map((module, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[hsl(var(--retro-green-light))] flex items-center justify-center text-xs font-bold text-[hsl(var(--retro-green))]">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[hsl(var(--retro-brown))] truncate">{module.title}</p>
                    <p className="text-xs text-[hsl(var(--retro-brown))] opacity-60 truncate">{module.courseTitle}</p>
                  </div>
                  <div className="text-sm font-bold text-[hsl(var(--retro-green))]">
                    {module.completionRate.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </ChartContainer>

          <ChartContainer title="Least Completed Modules" subtitle="Lowest completion rates">
            <div className="space-y-3 p-4">
              {completion.leastCompleted.slice(0, 5).map((module, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[hsl(var(--retro-pink-light))] flex items-center justify-center text-xs font-bold text-[hsl(var(--retro-pink))]">
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[hsl(var(--retro-brown))] truncate">{module.title}</p>
                    <p className="text-xs text-[hsl(var(--retro-brown))] opacity-60 truncate">{module.courseTitle}</p>
                  </div>
                  <div className="text-sm font-bold text-[hsl(var(--retro-pink))]">
                    {module.completionRate.toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </ChartContainer>
        </div>
      )}

      {/* Assessment Pass Rates */}
      {assessments && (
        <ChartContainer title="Assessment Performance">
          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-semibold text-[hsl(var(--retro-brown))] mb-3">Highest Pass Rates</h4>
                {assessments.highestPassRate.slice(0, 3).map((assessment, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-[hsl(var(--retro-cream))]">
                    <span className="text-sm text-[hsl(var(--retro-brown))] truncate">{assessment.title}</span>
                    <span className="text-sm font-bold text-[hsl(var(--retro-green))]">{assessment.passRate.toFixed(1)}%</span>
                  </div>
                ))}
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[hsl(var(--retro-brown))] mb-3">Lowest Pass Rates</h4>
                {assessments.lowestPassRate.slice(0, 3).map((assessment, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-[hsl(var(--retro-cream))]">
                    <span className="text-sm text-[hsl(var(--retro-brown))] truncate">{assessment.title}</span>
                    <span className="text-sm font-bold text-[hsl(var(--retro-pink))]">{assessment.passRate.toFixed(1)}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ChartContainer>
      )}

      {/* Simulator Usage */}
      {simulator && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartContainer title="Simulator Usage">
            <div className="p-4">
              <StatsGrid columns={2}>
                <StatsCard
                  title="Total Sessions"
                  value={simulator.totalSessions}
                  icon={Play}
                  color="purple"
                />
                <StatsCard
                  title="Completion Rate"
                  value={`${simulator.completionRate.toFixed(1)}%`}
                  icon={Target}
                  color="green"
                />
              </StatsGrid>
            </div>
          </ChartContainer>

          <ChartContainer title="Daily Simulator Usage">
            <LineChartComponent
              data={simulator.dailyUsage}
              lines={[{ dataKey: 'count', name: 'Sessions' }]}
              xAxisKey="date"
              height={200}
            />
          </ChartContainer>
        </div>
      )}

      {/* Content Bottlenecks */}
      {bottlenecks && bottlenecks.length > 0 && (
        <ChartContainer title="Content Bottlenecks" subtitle="Modules with high dropout rates">
          <div className="p-4">
            <div className="space-y-3">
              {bottlenecks.slice(0, 5).map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(var(--retro-cream))]">
                  <AlertTriangle className={`h-5 w-5 ${
                    item.severity === 'high' ? 'text-[hsl(var(--retro-pink))]' :
                    item.severity === 'medium' ? 'text-[hsl(var(--retro-orange))]' :
                    'text-[hsl(var(--retro-yellow))]'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[hsl(var(--retro-brown))]">{item.title}</p>
                    <p className="text-xs text-[hsl(var(--retro-brown))] opacity-60">{item.courseTitle}</p>
                  </div>
                  <StatusBadge
                    status={`${item.dropoffRate.toFixed(1)}% dropout`}
                    variant={item.severity === 'high' ? 'error' : item.severity === 'medium' ? 'warning' : 'info'}
                  />
                </div>
              ))}
            </div>
          </div>
        </ChartContainer>
      )}
    </div>
  );
}

// Revenue Section
function RevenueSection({ data }: { data: Record<string, unknown> | null }) {
  if (!data) return null;

  const mrr = data.mrr as {
    current: number;
    arr: number;
    byPlan: Record<string, { count: number; mrr: number }>;
    trend: Array<{ month: string; mrr: number }>;
  } | undefined;

  const churn = data.churn as {
    currentRate: number;
    churned: number;
    trend: Array<{ month: string; churnRate: number }>;
  } | undefined;

  const failures = data.failures as {
    total: number;
    totalAmount: number;
    failureRate: number;
    recentFailures: Array<{ amount: number; reason: string; user: string; date: string }>;
  } | undefined;

  const coupons = data.coupons as {
    total: number;
    active: number;
    totalDiscountGiven: number;
    mostUsed: Array<{ code: string; usedCount: number; totalDiscountGiven: number }>;
  } | undefined;

  const bySource = data.bySource as {
    companies: { total: number; count: number; top: Array<{ companyName: string; revenue: number }> };
    individuals: { total: number; count: number; top: Array<{ name: string; revenue: number }> };
  } | undefined;

  const overview = data.overview as {
    totalRevenue: number;
    avgTransaction: number;
    transactionCount: number;
    trend: Array<{ date: string; revenue: number }>;
  } | undefined;

  return (
    <div className="space-y-6">
      {/* MRR/ARR Overview */}
      {mrr && (
        <>
          <StatsGrid columns={4}>
            <StatsCard
              title="MRR"
              value={`$${mrr.current.toLocaleString()}`}
              icon={DollarSign}
              color="teal"
            />
            <StatsCard
              title="ARR"
              value={`$${mrr.arr.toLocaleString()}`}
              icon={TrendingUp}
              color="orange"
            />
            <StatsCard
              title="Churn Rate"
              value={`${churn?.currentRate.toFixed(1) || 0}%`}
              icon={TrendingDown}
              color="pink"
            />
            <StatsCard
              title="Total Revenue"
              value={`$${overview?.totalRevenue.toLocaleString() || 0}`}
              icon={DollarSign}
              color="green"
            />
          </StatsGrid>

          {/* MRR Trend */}
          <ChartContainer title="MRR Trend" subtitle="Monthly recurring revenue over time">
            <LineChartComponent
              data={mrr.trend}
              lines={[{ dataKey: 'mrr', name: 'MRR', color: CHART_COLORS[0] }]}
              xAxisKey="month"
              height={300}
            />
          </ChartContainer>

          {/* Revenue by Plan */}
          <ChartContainer title="Revenue by Plan">
            <div className="p-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(mrr.byPlan).map(([plan, data], i) => (
                  <div key={plan} className="text-center p-4 rounded-lg" style={{ backgroundColor: `${CHART_COLORS[i]}20` }}>
                    <p className="text-sm font-medium text-[hsl(var(--retro-brown))]">{plan}</p>
                    <p className="text-xl font-bold" style={{ color: CHART_COLORS[i] }}>${data.mrr.toLocaleString()}</p>
                    <p className="text-xs text-[hsl(var(--retro-brown))] opacity-60">{data.count} subscribers</p>
                  </div>
                ))}
              </div>
            </div>
          </ChartContainer>
        </>
      )}

      {/* Payment Failures */}
      {failures && (
        <ChartContainer title="Payment Failures" subtitle={`${failures.total} failed payments ($${failures.totalAmount.toLocaleString()} at risk)`}>
          <div className="p-4">
            <div className="space-y-3">
              {failures.recentFailures.slice(0, 5).map((failure, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-[hsl(var(--retro-pink-light))]">
                  <CreditCard className="h-5 w-5 text-[hsl(var(--retro-pink))]" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[hsl(var(--retro-brown))]">{failure.user}</p>
                    <p className="text-xs text-[hsl(var(--retro-brown))] opacity-60">{failure.reason || 'Unknown error'}</p>
                  </div>
                  <div className="text-sm font-bold text-[hsl(var(--retro-pink))]">${failure.amount}</div>
                </div>
              ))}
            </div>
          </div>
        </ChartContainer>
      )}

      {/* Coupon Usage */}
      {coupons && (
        <ChartContainer title="Coupon Usage" subtitle={`$${coupons.totalDiscountGiven.toLocaleString()} total discounts given`}>
          <div className="p-4">
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center p-3 rounded-lg bg-[hsl(var(--retro-yellow-light))]">
                <p className="text-2xl font-bold text-[hsl(var(--retro-brown))]">{coupons.total}</p>
                <p className="text-xs text-[hsl(var(--retro-brown))] opacity-70">Total Coupons</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-[hsl(var(--retro-green-light))]">
                <p className="text-2xl font-bold text-[hsl(var(--retro-brown))]">{coupons.active}</p>
                <p className="text-xs text-[hsl(var(--retro-brown))] opacity-70">Active</p>
              </div>
              <div className="text-center p-3 rounded-lg bg-[hsl(var(--retro-orange-light))]">
                <p className="text-2xl font-bold text-[hsl(var(--retro-brown))]">${coupons.totalDiscountGiven.toLocaleString()}</p>
                <p className="text-xs text-[hsl(var(--retro-brown))] opacity-70">Discounts Given</p>
              </div>
            </div>
            <div className="space-y-2">
              {coupons.mostUsed.slice(0, 3).map((coupon, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-[hsl(var(--retro-cream))]">
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-[hsl(var(--retro-orange))]" />
                    <span className="text-sm font-medium text-[hsl(var(--retro-brown))]">{coupon.code}</span>
                  </div>
                  <span className="text-sm text-[hsl(var(--retro-brown))] opacity-70">{coupon.usedCount} uses</span>
                </div>
              ))}
            </div>
          </div>
        </ChartContainer>
      )}

      {/* Revenue by Source */}
      {bySource && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartContainer title="Revenue by Company" subtitle={`$${bySource.companies.total.toLocaleString()} from ${bySource.companies.count} companies`}>
            <div className="p-4 space-y-3">
              {bySource.companies.top.slice(0, 5).map((company, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Building className="h-4 w-4 text-[hsl(var(--retro-teal))]" />
                  <span className="flex-1 text-sm text-[hsl(var(--retro-brown))] truncate">{company.companyName}</span>
                  <span className="text-sm font-bold text-[hsl(var(--retro-teal))]">${company.revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </ChartContainer>

          <ChartContainer title="Revenue by Individuals" subtitle={`$${bySource.individuals.total.toLocaleString()} from ${bySource.individuals.count} individuals`}>
            <div className="p-4 space-y-3">
              {bySource.individuals.top.slice(0, 5).map((individual, i) => (
                <div key={i} className="flex items-center gap-3">
                  <UserIcon className="h-4 w-4 text-[hsl(var(--retro-orange))]" />
                  <span className="flex-1 text-sm text-[hsl(var(--retro-brown))] truncate">{individual.name}</span>
                  <span className="text-sm font-bold text-[hsl(var(--retro-orange))]">${individual.revenue.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </ChartContainer>
        </div>
      )}
    </div>
  );
}

// Boss Mode View - Shows everything on one screen
function BossModeView({
  analyticsData,
  userMetrics,
  contentMetrics,
  revenueMetrics
}: {
  analyticsData: AnalyticsData | null;
  userMetrics: Record<string, unknown> | null;
  contentMetrics: Record<string, unknown> | null;
  revenueMetrics: Record<string, unknown> | null;
}) {
  if (!analyticsData) return null;

  const { overview, registrationTrends, revenueTrends } = analyticsData;
  const mrr = revenueMetrics?.mrr as { current: number; arr: number } | undefined;
  const churn = revenueMetrics?.churn as { currentRate: number } | undefined;
  const activeUsers = userMetrics?.activeUsers as { daily: number; weekly: number; monthly: number } | undefined;
  const engagement = userMetrics?.engagement as { avgCompletionRate: number } | undefined;

  return (
    <div className="space-y-4">
      {/* Critical Metrics Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        <StatsCard title="Total Users" value={overview.totalUsers} icon={Users} color="teal" className="text-xs" />
        <StatsCard title="Active Today" value={activeUsers?.daily || overview.activeUsersToday} icon={Activity} color="green" className="text-xs" />
        <StatsCard title="MRR" value={`$${(mrr?.current || 0).toLocaleString()}`} icon={DollarSign} color="orange" className="text-xs" />
        <StatsCard title="ARR" value={`$${(mrr?.arr || 0).toLocaleString()}`} icon={TrendingUp} color="yellow" className="text-xs" />
        <StatsCard title="Churn" value={`${(churn?.currentRate || 0).toFixed(1)}%`} icon={TrendingDown} color="pink" className="text-xs" />
        <StatsCard title="Completion" value={`${(engagement?.avgCompletionRate || overview.avgCompletionRate).toFixed(1)}%`} icon={Target} color="purple" className="text-xs" />
        <StatsCard title="Courses" value={overview.totalCourses} icon={BookOpen} color="teal" className="text-xs" />
        <StatsCard title="New Today" value={overview.newUsersToday} icon={UserIcon} color="green" className="text-xs" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <ChartContainer title="Registrations" className="col-span-1">
          <AreaChartComponent data={registrationTrends} dataKey="count" height={150} color={CHART_COLORS[0]} />
        </ChartContainer>

        <ChartContainer title="Revenue" className="col-span-1">
          <AreaChartComponent data={revenueTrends} dataKey="amount" height={150} color={CHART_COLORS[1]} gradientId="bossRevenue" />
        </ChartContainer>

        {revenueMetrics?.mrr && (
          <ChartContainer title="MRR Trend" className="col-span-1">
            <LineChartComponent
              data={(revenueMetrics.mrr as { trend: Array<{ month: string; mrr: number }> }).trend}
              lines={[{ dataKey: 'mrr', color: CHART_COLORS[2] }]}
              xAxisKey="month"
              height={150}
              showLegend={false}
            />
          </ChartContainer>
        )}
      </div>

      {/* Live Indicator */}
      <div className="flex items-center justify-center gap-2 py-2">
        <span className="relative flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--retro-pink))] opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[hsl(var(--retro-pink))]"></span>
        </span>
        <span className="text-sm font-medium text-[hsl(var(--retro-brown))]">Live updates every 30 seconds</span>
      </div>
    </div>
  );
}

// Schedule Report Form
function ScheduleReportForm({ onClose }: { onClose: () => void }) {
  const [formData, setFormData] = useState({
    name: '',
    reportType: 'weekly',
    recipients: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/admin/analytics/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          recipients: formData.recipients.split(',').map(e => e.trim())
        })
      });

      if (response.ok) {
        onClose();
      }
    } catch (error) {
      console.error('Error scheduling report:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-[hsl(var(--retro-brown))] mb-1">
          Report Name
        </label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border-2 border-[hsl(var(--retro-teal-light))] focus:border-[hsl(var(--retro-teal))] outline-none"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[hsl(var(--retro-brown))] mb-1">
          Frequency
        </label>
        <select
          value={formData.reportType}
          onChange={(e) => setFormData({ ...formData, reportType: e.target.value })}
          className="w-full px-3 py-2 rounded-lg border-2 border-[hsl(var(--retro-teal-light))] focus:border-[hsl(var(--retro-teal))] outline-none"
        >
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-[hsl(var(--retro-brown))] mb-1">
          Recipients (comma-separated emails)
        </label>
        <input
          type="text"
          value={formData.recipients}
          onChange={(e) => setFormData({ ...formData, recipients: e.target.value })}
          placeholder="admin@example.com, ceo@example.com"
          className="w-full px-3 py-2 rounded-lg border-2 border-[hsl(var(--retro-teal-light))] focus:border-[hsl(var(--retro-teal))] outline-none"
          required
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 rounded-lg border-2 border-[hsl(var(--retro-teal))] text-[hsl(var(--retro-brown))] hover:bg-[hsl(var(--retro-cream))] transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-4 py-2 rounded-lg bg-[hsl(var(--retro-teal))] text-white hover:bg-[hsl(var(--retro-teal-light))] transition-colors disabled:opacity-50"
        >
          {isSubmitting ? 'Scheduling...' : 'Schedule Report'}
        </button>
      </div>
    </form>
  );
}
