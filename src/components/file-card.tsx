"use client";

import { Download, MoreVertical, Share2, Star, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { FileItem } from "@/lib/types";
import { formatDate, getFileIcon } from "@/lib/utils";

interface FileCardProps {
  file: FileItem;
  isSelected: boolean;
  onClick: () => void;
  onSelect: (multi: boolean) => void;
  onToggleStar: () => void;
  onDelete: () => void;
}

export function FileCard({
  file,
  isSelected,
  onClick,
  onSelect,
  onToggleStar,
  onDelete,
}: FileCardProps) {
  const Icon = getFileIcon(file.type);

  return (
    <div
      onClick={(e) => {
        if (e.ctrlKey || e.metaKey) {
          onSelect(true);
        } else {
          onClick();
        }
      }}
      className={`group relative rounded-xl border transition-all cursor-pointer ${
        isSelected
          ? "border-primary bg-primary/10"
          : "border-border bg-card hover:border-primary/50 hover:bg-card/80"
      }`}
    >
      <div className="aspect-[4/3] flex items-center justify-center bg-secondary/30 rounded-t-xl">
        {file.thumbnail ? (
          <img
            src={file.thumbnail || "/placeholder.svg"}
            alt={file.name}
            className="w-full h-full object-cover rounded-t-xl"
          />
        ) : (
          <Icon className="w-12 h-12 text-muted-foreground" />
        )}
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{file.name}</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {formatDate(file.modifiedAt)}
            </p>
          </div>
          {file.starred && (
            <Star className="w-4 h-4 text-warning fill-warning flex-shrink-0" />
          )}
        </div>
      </div>

      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button
              type="button"
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 rounded-lg bg-background/80 backdrop-blur hover:bg-background"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem
              onClick={(e) => {
                e.stopPropagation();
                onToggleStar();
              }}
            >
              <Star className="w-4 h-4 mr-2" />
              {file.starred ? "Remove star" : "Add star"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
              <Share2 className="w-4 h-4 mr-2" />
              Share
            </DropdownMenuItem>
            <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
              <Download className="w-4 h-4 mr-2" />
              Download
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={(e) => {
                e.stopPropagation();
                onDelete();
              }}
              className="text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
