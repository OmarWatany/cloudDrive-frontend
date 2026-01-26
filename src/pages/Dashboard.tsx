import { useState } from "react";
import { FileGrid } from "@/components/file-grid";
import { FileList } from "@/components/file-list";
import { FilePreview } from "@/components/file-preview";
import { Header } from "@/components/header";
import { NewFolderModal } from "@/components/new-folder-modal";
import { Sidebar } from "@/components/sidebar";
import { UploadModal } from "@/components/upload-modal";
import { sampleFiles } from "@/lib/sample-data";
import type { FileItem, SortOption, ViewType } from "@/lib/types";
import { useAuth } from "@/contexts/AuthContext";

export default function Dashboard() {
    const { user, logout } = useAuth();
    const [files, setFiles] = useState<FileItem[]>(sampleFiles);
    const [view, setView] = useState<ViewType>("grid");
    const [searchQuery, setSearchQuery] = useState("");
    const [currentFolder, setCurrentFolder] = useState<string | null>(null);
    const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
    const [sortBy, setSortBy] = useState<SortOption>("name");
    const [showUploadModal, setShowUploadModal] = useState(false);
    const [showNewFolderModal, setShowNewFolderModal] = useState(false);
    const [previewFile, setPreviewFile] = useState<FileItem | null>(null);
    const [sidebarSection, setSidebarSection] = useState<string>("my-drive");
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const filteredFiles = files
        .filter((file) => {
            if (sidebarSection === "starred") return file.starred;
            if (sidebarSection === "trash") return file.trashed;
            if (sidebarSection === "recent") return !file.trashed;
            if (sidebarSection === "my-drive") {
                return file.parentId === currentFolder && !file.trashed;
            }
            return file.parentId === currentFolder && !file.trashed;
        })
        .filter((file) =>
            file.name.toLowerCase().includes(searchQuery.toLowerCase()),
        )
        .sort((a, b) => {
            if (a.type === "folder" && b.type !== "folder") return -1;
            if (a.type !== "folder" && b.type === "folder") return 1;
            switch (sortBy) {
                case "name":
                    return a.name.localeCompare(b.name);
                case "modified":
                    return (
                        new Date(b.modifiedAt).getTime() - new Date(a.modifiedAt).getTime()
                    );
                case "size":
                    return (b.size || 0) - (a.size || 0);
                default:
                    return 0;
            }
        });

    const handleFileClick = (file: FileItem) => {
        if (file.type === "folder") {
            setCurrentFolder(file.id);
        } else {
            setPreviewFile(file);
        }
    };

    const handleSelectFile = (fileId: string, multi: boolean) => {
        if (multi) {
            setSelectedFiles((prev) =>
                prev.includes(fileId)
                    ? prev.filter((id) => id !== fileId)
                    : [...prev, fileId],
            );
        } else {
            setSelectedFiles([fileId]);
        }
    };

    const handleToggleStar = (fileId: string) => {
        setFiles((prev) =>
            prev.map((f) => (f.id === fileId ? { ...f, starred: !f.starred } : f)),
        );
    };

    const handleDelete = (fileId: string) => {
        setFiles((prev) =>
            prev.map((f) => (f.id === fileId ? { ...f, trashed: true } : f)),
        );
    };

    const handleUpload = (newFiles: FileItem[]) => {
        setFiles((prev) => [...prev, ...newFiles]);
        setShowUploadModal(false);
    };

    const handleCreateFolder = (name: string) => {
        const newFolder: FileItem = {
            id: `folder-${Date.now()}`,
            name,
            type: "folder",
            parentId: currentFolder,
            modifiedAt: new Date().toISOString(),
            starred: false,
            trashed: false,
        };
        setFiles((prev) => [...prev, newFolder]);
        setShowNewFolderModal(false);
    };

    const breadcrumbs = getBreadcrumbs(files, currentFolder);

    return (
        <div className="flex flex-col h-screen bg-background font-sans text-foreground">
            <Header
                onMenuClick={() => setSidebarOpen(!sidebarOpen)}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                view={view}
                onViewChange={setView}
                sortBy={sortBy}
                onSortChange={setSortBy}
                user={user}
                onLogout={logout}
            />

            <div className="flex flex-1 overflow-hidden">
                {sidebarOpen && (
                    <Sidebar
                        currentSection={sidebarSection}
                        onSectionChange={(section) => {
                            setSidebarSection(section);
                            if (section === "my-drive") setCurrentFolder(null);
                        }}
                        onNewClick={() => setShowUploadModal(true)}
                        storageUsed={2.4}
                        storageTotal={15}
                    />
                )}

                <main className="flex-1 overflow-auto p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <Breadcrumbs
                            items={breadcrumbs}
                            onNavigate={(id) => setCurrentFolder(id)}
                        />
                        <div className="flex gap-2">
                            <button
                                type="button"
                                onClick={() => setShowNewFolderModal(true)}
                                className="px-3 py-1.5 text-sm rounded-lg bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                            >
                                New folder
                            </button>
                            <button
                                type="button"
                                onClick={() => setShowUploadModal(true)}
                                className="px-3 py-1.5 text-sm rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
                            >
                                Upload
                            </button>
                        </div>
                    </div>

                    {filteredFiles.length === 0 ? (
                        <EmptyState section={sidebarSection} />
                    ) : view === "grid" ? (
                        <FileGrid
                            files={filteredFiles}
                            selectedFiles={selectedFiles}
                            onFileClick={handleFileClick}
                            onSelect={handleSelectFile}
                            onToggleStar={handleToggleStar}
                            onDelete={handleDelete}
                        />
                    ) : (
                        <FileList
                            files={filteredFiles}
                            selectedFiles={selectedFiles}
                            onFileClick={handleFileClick}
                            onSelect={handleSelectFile}
                            onToggleStar={handleToggleStar}
                            onDelete={handleDelete}
                        />
                    )}
                </main>
            </div>

            {showUploadModal && (
                <UploadModal
                    onClose={() => setShowUploadModal(false)}
                    onUpload={handleUpload}
                    currentFolder={currentFolder}
                />
            )}

            {showNewFolderModal && (
                <NewFolderModal
                    onClose={() => setShowNewFolderModal(false)}
                    onCreate={handleCreateFolder}
                />
            )}

            {previewFile && (
                <FilePreview
                    file={previewFile}
                    onClose={() => setPreviewFile(null)}
                    onToggleStar={() => handleToggleStar(previewFile.id)}
                    onDelete={() => {
                        handleDelete(previewFile.id);
                        setPreviewFile(null);
                    }}
                />
            )}
        </div>
    );
}

function getBreadcrumbs(files: FileItem[], currentFolder: string | null) {
    const breadcrumbs: { id: string | null; name: string }[] = [
        { id: null, name: "My Drive" },
    ];
    let folderId = currentFolder;
    while (folderId) {
        const folder = files.find((f) => f.id === folderId);
        if (folder) {
            breadcrumbs.splice(1, 0, { id: folder.id, name: folder.name });
            folderId = folder.parentId;
        } else {
            break;
        }
    }
    return breadcrumbs;
}

function Breadcrumbs({
    items,
    onNavigate,
}: {
    items: { id: string | null; name: string }[];
    onNavigate: (id: string | null) => void;
}) {
    return (
        <nav className="flex items-center gap-1 text-sm">
            {items.map((item, index) => (
                <span key={item.id ?? "root"} className="flex items-center gap-1">
                    {index > 0 && <span className="text-muted-foreground">/</span>}
                    <button
                        type="button"
                        onClick={() => onNavigate(item.id)}
                        className={`px-1.5 py-0.5 rounded hover:bg-secondary transition-colors ${index === items.length - 1
                            ? "text-foreground font-medium"
                            : "text-muted-foreground hover:text-foreground"
                            }`}
                    >
                        {item.name}
                    </button>
                </span>
            ))}
        </nav>
    );
}

function EmptyState({ section }: { section: string }) {
    const messages: Record<string, { title: string; description: string }> = {
        "my-drive": {
            title: "No files yet",
            description: "Upload files or create folders to get started",
        },
        starred: {
            title: "No starred files",
            description: "Star important files to find them here",
        },
        recent: {
            title: "No recent files",
            description: "Files you open will appear here",
        },
        trash: {
            title: "Trash is empty",
            description: "Deleted files will appear here",
        },
    };

    const { title, description } = messages[section] || messages["my-drive"];

    return (
        <div className="flex flex-col items-center justify-center h-[60vh] text-center">
            <div className="w-24 h-24 mb-6 rounded-full bg-secondary flex items-center justify-center">
                <svg
                    className="w-12 h-12 text-muted-foreground"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <title>Empty folder icon</title>
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                    />
                </svg>
            </div>
            <h3 className="text-lg font-medium mb-2">{title}</h3>
            <p className="text-muted-foreground">{description}</p>
        </div>
    );
}
