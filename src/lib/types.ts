export interface User {
  id: number;
  email: string;
  profile: {
    name: string;
  };
  role: string;
  access_token: string;
}

export interface FileItem {
  id: number;
  name: string;
  type: string;
  size?: number;
  parentId: number | null;
  modifiedAt: string;
  starred: boolean;
  trashed: boolean;
  shared: boolean;
  thumbnail?: string;
  key: string;
  url: string;
}
export type ViewType = 'grid' | 'list';

export type SortOption = 'name' | 'modified' | 'size';
