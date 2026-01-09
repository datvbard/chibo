import { Users, FileText, BarChart3, CreditCard } from 'lucide-react';
import { StatsCard } from '@/components/dashboard/stats-card';
import { QuickActions } from '@/components/dashboard/quick-actions';
import { RecentActivities } from '@/components/dashboard/recent-activities';

/**
 * Dashboard page - overview of the system
 */
export default function DashboardPage() {
  // TODO: Fetch real stats from database
  const stats = [
    { title: 'Tổng đảng viên', value: 0, icon: Users, description: 'Đảng viên trong chi bộ' },
    { title: 'Tài liệu', value: 0, icon: FileText, description: 'Tài liệu đã upload' },
    { title: 'Báo cáo', value: 0, icon: BarChart3, description: 'Báo cáo đã tạo' },
    { title: 'Đảng phí tháng này', value: '0đ', icon: CreditCard, description: 'Tổng thu đảng phí' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Tổng quan hệ thống quản lý chi bộ</p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            description={stat.description}
          />
        ))}
      </div>

      {/* Quick Actions and Recent Activities */}
      <div className="grid gap-4 lg:grid-cols-2">
        <QuickActions />
        <RecentActivities />
      </div>
    </div>
  );
}
