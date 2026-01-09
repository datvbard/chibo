import { SidebarNav } from './sidebar-nav';

/**
 * Desktop sidebar component
 * Fixed position with navigation and branding
 */
export function Sidebar() {
  return (
    <aside className="hidden w-64 flex-shrink-0 border-r bg-card lg:block">
      <div className="flex h-full flex-col">
        {/* Logo/Brand */}
        <div className="flex h-16 items-center border-b px-6">
          <h1 className="text-lg font-bold text-primary">Chi bộ</h1>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-auto p-4">
          <SidebarNav />
        </div>

        {/* Footer */}
        <div className="border-t p-4">
          <p className="text-xs text-muted-foreground">Hệ thống Quản lý Chi bộ</p>
        </div>
      </div>
    </aside>
  );
}
