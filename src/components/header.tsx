import {
  Search,
  Grid3X3,
  List,
  SlidersHorizontal,
  Bell,
  LogOut,
  Menu,
  Sun,
  Moon,
} from 'lucide-react';
import { useTheme } from 'next-themes';
import type { ViewType, SortOption } from '@/lib/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Link } from 'react-router-dom';
import { User } from '@/lib/types';

interface HeaderProps {
  onMenuClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  view: ViewType;
  onViewChange: (view: ViewType) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  user?: User | null;
  onLogout?: () => void;
}

const getInitials = (name: string) => {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

export function Header({
  onMenuClick,
  searchQuery,
  onSearchChange,
  view,
  onViewChange,
  sortBy,
  onSortChange,
  user,
  onLogout,
}: HeaderProps) {
  const { theme, setTheme } = useTheme();
  return (
    <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onMenuClick}
          className="p-5 hover:bg-secondary rounded-full transition-colors text-foreground"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 max-w-2xl">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search in Drive"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-full bg-secondary text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-2 rounded-lg hover:bg-secondary transition-colors">
              <SlidersHorizontal className="w-5 h-5 text-muted-foreground" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => onSortChange('name')}>
              <span className={sortBy === 'name' ? 'font-medium' : ''}>
                Name
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange('modified')}>
              <span className={sortBy === 'modified' ? 'font-medium' : ''}>
                Last modified
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange('size')}>
              <span className={sortBy === 'size' ? 'font-medium' : ''}>
                File size
              </span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex items-center bg-secondary rounded-lg p-1">
          <button
            onClick={() => onViewChange('grid')}
            className={`p-1.5 rounded-md transition-colors ${
              view === 'grid'
                ? 'bg-background text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewChange('list')}
            className={`p-1.5 rounded-md transition-colors ${
              view === 'list'
                ? 'bg-background text-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        <button className="p-2 rounded-lg hover:bg-secondary transition-colors ml-2">
          <Bell className="w-5 h-5 text-muted-foreground" />
        </button>

        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg hover:bg-secondary transition-colors ml-2"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-muted-foreground" />
          ) : (
            <Moon className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {user ? (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                type="button"
                className="ml-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-medium"
              >
                {getInitials(user.profile.name)}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium">{user.profile.name}</p>
                <p className="text-xs text-muted-foreground">{user.email}</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={onLogout}
                className="text-destructive focus:text-destructive"
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Link
            to="/login"
            className="ml-2 px-4 py-2 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors"
          >
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}
