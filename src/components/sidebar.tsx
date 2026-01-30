'use client';

import {
  Cloud,
  Clock,
  Star,
  Trash2,
  HardDrive,
  Plus,
  Users,
  Settings,
} from 'lucide-react';

interface SidebarProps {
  currentSection: string;
  onSectionChange: (section: string) => void;
  onNewClick: () => void;
  storageUsed: number;
  storageTotal: number;
}

export function Sidebar({
  currentSection,
  onSectionChange,
  onNewClick,
  storageUsed,
  storageTotal,
}: SidebarProps) {
  const navItems = [
    { id: 'my-drive', label: 'My Drive', icon: HardDrive },
    { id: 'shared', label: 'Shared with me', icon: Users },
    { id: 'recent', label: 'Recent', icon: Clock },
    { id: 'starred', label: 'Starred', icon: Star },
    { id: 'trash', label: 'Trash', icon: Trash2 },
  ];

  const storagePercent = (storageUsed / storageTotal) * 100;

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-6">
          <Cloud className="w-8 h-8 text-primary" />
          <span className="text-xl font-semibold text-sidebar-foreground">
            CloudDrive
          </span>
        </div>

        <button
          type="button"
          onClick={onNewClick}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-lg"
        >
          <Plus className="w-5 h-5" />
          <span className="font-medium">New</span>
        </button>
      </div>

      <nav className="flex-1 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id;
          return (
            <button
              type="button"
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg mb-1 transition-colors ${
                isActive
                  ? 'bg-sidebar-accent text-sidebar-accent-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <button
          type="button"
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors mb-4"
        >
          <Settings className="w-5 h-5" />
          <span className="text-sm">Settings</span>
        </button>

        <div className="px-2">
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-muted-foreground">Storage</span>
            <span className="text-sidebar-foreground">
              {storageUsed} GB of {storageTotal} GB
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all"
              style={{ width: `${storagePercent}%` }}
            />
          </div>
          <button
            type="button"
            className="mt-3 text-xs text-primary hover:underline"
          >
            Buy storage
          </button>
        </div>
      </div>
    </aside>
  );
}
