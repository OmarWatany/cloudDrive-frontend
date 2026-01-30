'use client';

import { X, Star, Trash2, Download, Share2, Info } from 'lucide-react';
import { getFileIcon, formatFileSize, formatDate } from '@/lib/utils';
import type { FileItem } from '@/lib/types';

interface FilePreviewProps {
  file: FileItem;
  onClose: () => void;
  onToggleStar: () => void;
  onDelete: () => void;
}

export function FilePreview({
  file,
  onClose,
  onToggleStar,
  onDelete,
}: FilePreviewProps) {
  const Icon = getFileIcon(file.type);

  return (
    <div className="fixed inset-0 bg-background/90 backdrop-blur-sm flex z-50">
      <div className="flex-1 flex items-center justify-center p-8">
        <button
          onClick={onClose}
          className="absolute top-4 left-4 p-2 rounded-lg hover:bg-secondary transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="max-w-4xl max-h-[80vh] flex items-center justify-center">
          {file.type === 'image' && file.thumbnail ? (
            <img
              src={file.thumbnail || '/placeholder.svg'}
              alt={file.name}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
          ) : (
            <div className="w-64 h-64 flex items-center justify-center bg-card rounded-2xl border border-border">
              <Icon className="w-24 h-24 text-muted-foreground" />
            </div>
          )}
        </div>
      </div>

      <aside className="w-80 bg-card border-l border-border flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-3">
            <Icon className="w-8 h-8 text-muted-foreground" />
            <div className="flex-1 min-w-0">
              <h2 className="font-medium truncate">{file.name}</h2>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1 p-4 border-b border-border">
          <button
            onClick={onToggleStar}
            className={`p-2 rounded-lg transition-colors ${
              file.starred
                ? 'text-warning bg-warning/10'
                : 'hover:bg-secondary text-muted-foreground'
            }`}
          >
            <Star className={`w-5 h-5 ${file.starred ? 'fill-current' : ''}`} />
          </button>
          <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground transition-colors">
            <Share2 className="w-5 h-5" />
          </button>
          <button className="p-2 rounded-lg hover:bg-secondary text-muted-foreground transition-colors">
            <Download className="w-5 h-5" />
          </button>
          <button
            onClick={onDelete}
            className="p-2 rounded-lg hover:bg-destructive/10 text-destructive transition-colors"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 p-4 space-y-4">
          <div>
            <h3 className="text-sm font-medium flex items-center gap-2 mb-3">
              <Info className="w-4 h-4" />
              File details
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Type</dt>
                <dd className="capitalize">{file.type}</dd>
              </div>
              {file.size && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Size</dt>
                  <dd>{formatFileSize(file.size)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Modified</dt>
                <dd>{formatDate(file.modifiedAt)}</dd>
              </div>
            </dl>
          </div>
        </div>
      </aside>
    </div>
  );
}
