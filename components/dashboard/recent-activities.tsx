import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Mock data - will be replaced with real data
const activities = [
  { id: 1, action: 'Thêm đảng viên mới', user: 'Admin', time: '5 phút trước' },
  { id: 2, action: 'Upload tài liệu', user: 'Admin', time: '1 giờ trước' },
  { id: 3, action: 'Cập nhật báo cáo tháng', user: 'Admin', time: '2 giờ trước' },
  { id: 4, action: 'Đóng đảng phí tháng 1', user: 'Admin', time: '1 ngày trước' },
];

/**
 * Recent activities feed
 */
export function RecentActivities() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Hoạt động gần đây</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-center justify-between text-sm">
              <div>
                <p className="font-medium">{activity.action}</p>
                <p className="text-xs text-muted-foreground">{activity.user}</p>
              </div>
              <span className="text-xs text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
