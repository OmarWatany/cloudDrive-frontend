"use client"

import { Search, Grid3X3, List, SlidersHorizontal, Bell } from "lucide-react"
import type { ViewType, SortOption } from "@/lib/types"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface HeaderProps {
  searchQuery: string
  onSearchChange: (query: string) => void
  view: ViewType
  onViewChange: (view: ViewType) => void
  sortBy: SortOption
  onSortChange: (sort: SortOption) => void
}

export function Header({ searchQuery, onSearchChange, view, onViewChange, sortBy, onSortChange }: HeaderProps) {
  return (
    <header className="h-16 border-b border-border flex items-center justify-between px-6 bg-card">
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
            <DropdownMenuItem onClick={() => onSortChange("name")}>
              <span className={sortBy === "name" ? "font-medium" : ""}>Name</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange("modified")}>
              <span className={sortBy === "modified" ? "font-medium" : ""}>Last modified</span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onSortChange("size")}>
              <span className={sortBy === "size" ? "font-medium" : ""}>File size</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex items-center bg-secondary rounded-lg p-1">
          <button
            onClick={() => onViewChange("grid")}
            className={`p-1.5 rounded-md transition-colors ${
              view === "grid" ? "bg-background text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onViewChange("list")}
            className={`p-1.5 rounded-md transition-colors ${
              view === "list" ? "bg-background text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
        </div>

        <button className="p-2 rounded-lg hover:bg-secondary transition-colors ml-2">
          <Bell className="w-5 h-5 text-muted-foreground" />
        </button>

        <button className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium ml-2">
          J
        </button>
      </div>
    </header>
  )
}
