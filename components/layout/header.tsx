import { MobileNav } from './mobile-nav';
import { UserDropdown } from './user-dropdown';

interface HeaderProps {
  user: {
    name: string;
    email: string;
  };
}

/**
 * Top header bar with mobile nav and user menu
 */
export function Header({ user }: HeaderProps) {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-4 lg:px-6">
      <div className="flex items-center gap-4">
        <MobileNav />
        <h2 className="text-lg font-semibold lg:hidden">Chi bộ</h2>
      </div>
      <UserDropdown user={user} />
    </header>
  );
}
