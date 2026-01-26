export interface FileItem {
  id: string
  name: string
  type: string
  size?: number
  parentId: string | null
  modifiedAt: string
  starred: boolean
  trashed: boolean
  thumbnail?: string
}

export type ViewType = "grid" | "list"

export type SortOption = "name" | "modified" | "size"
