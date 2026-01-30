import { Star, MoreVertical, Trash2 } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { getFileIcon, formatFileSize, formatDate } from '@/lib/utils';
import type { FileItem } from '@/lib/types';

interface FileListProps {
  files: FileItem[];
  selectedFiles: number[];
  onFileClick: (file: FileItem) => void;
  onSelect: (fileId: number, multi: boolean) => void;
  onToggleStar: (fileId: number) => void;
  onDelete: (fileId: number) => void;
}

export function FileList({
  files,
  selectedFiles,
  onFileClick,
  onSelect,
  onToggleStar,
  onDelete,
}: FileListProps) {
  return (
    <div className="border border-border rounded-lg overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-secondary/50 border-b border-border">
            <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground">
              Name
            </th>
            <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground hidden md:table-cell">
              Modified
            </th>
            <th className="text-left px-4 py-3 text-sm font-medium text-muted-foreground hidden lg:table-cell">
              Size
            </th>
            <th className="w-20"></th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => {
            const Icon = getFileIcon(file.type);
            const isSelected = selectedFiles.includes(file.id);
            return (
              <tr
                key={file.id}
                onClick={(e) => {
                  if (e.ctrlKey || e.metaKey) {
                    onSelect(file.id, true);
                  } else {
                    onFileClick(file);
                  }
                }}
                className={`border-b border-border last:border-b-0 cursor-pointer transition-colors ${
                  isSelected ? 'bg-primary/10' : 'hover:bg-secondary/50'
                }`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm truncate">{file.name}</span>
                    {file.starred && (
                      <Star className="w-4 h-4 text-warning fill-warning flex-shrink-0" />
                    )}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">
                  {formatDate(file.modifiedAt)}
                </td>
                <td className="px-4 py-3 text-sm text-muted-foreground hidden lg:table-cell">
                  {file.size ? formatFileSize(file.size) : '—'}
                </td>
                <td className="px-4 py-3">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        onClick={(e) => e.stopPropagation()}
                        className="p-1 rounded hover:bg-secondary"
                      >
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleStar(file.id);
                        }}
                      >
                        <Star className="w-4 h-4 mr-2" />
                        {file.starred ? 'Remove star' : 'Add star'}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={(e) => {
                          e.stopPropagation();
                          onDelete(file.id);
                        }}
                        className="text-destructive"
                      >
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
