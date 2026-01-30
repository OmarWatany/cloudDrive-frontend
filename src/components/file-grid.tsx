'use client';

import { FileCard } from './file-card';
import type { FileItem } from '@/lib/types';

interface FileGridProps {
  files: FileItem[];
  selectedFiles: number[];
  onFileClick: (file: FileItem) => void;
  onSelect: (fileId: number, multi: boolean) => void;
  onToggleStar: (fileId: number) => void;
  onDelete: (fileId: number) => void;
}

export function FileGrid({
  files,
  selectedFiles,
  onFileClick,
  onSelect,
  onToggleStar,
  onDelete,
}: FileGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {files.map((file) => (
        <FileCard
          key={file.id}
          file={file}
          isSelected={selectedFiles.includes(file.id)}
          onClick={() => onFileClick(file)}
          onSelect={(multi) => onSelect(file.id, multi)}
          onToggleStar={() => onToggleStar(file.id)}
          onDelete={() => onDelete(file.id)}
        />
      ))}
    </div>
  );
}
