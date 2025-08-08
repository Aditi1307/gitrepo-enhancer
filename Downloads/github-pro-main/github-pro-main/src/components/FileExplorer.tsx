import { useState } from "react";
import { ChevronRight, ChevronDown, File, Folder, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileItem {
  name: string;
  type: "file" | "folder";
  children?: FileItem[];
  content?: string;
}

interface FileExplorerProps {
  files: FileItem[];
  onFileSelect?: (file: FileItem) => void;
}

const FileIcon = ({ fileName }: { fileName: string }) => {
  const extension = fileName.split('.').pop()?.toLowerCase();
  
  switch (extension) {
    case 'md':
      return <FileText className="h-4 w-4 text-blue-500" />;
    case 'js':
    case 'jsx':
      return <File className="h-4 w-4 text-yellow-500" />;
    case 'ts':
    case 'tsx':
      return <File className="h-4 w-4 text-blue-600" />;
    case 'json':
      return <File className="h-4 w-4 text-green-600" />;
    default:
      return <File className="h-4 w-4 text-muted-foreground" />;
  }
};

const FileTreeItem = ({ 
  item, 
  level = 0, 
  onFileSelect 
}: { 
  item: FileItem; 
  level?: number; 
  onFileSelect?: (file: FileItem) => void;
}) => {
  const [isExpanded, setIsExpanded] = useState(level === 0);

  const handleClick = () => {
    if (item.type === "folder") {
      setIsExpanded(!isExpanded);
    } else {
      onFileSelect?.(item);
    }
  };

  return (
    <div>
      <div
        className={cn(
          "flex items-center py-1 px-2 cursor-pointer hover:bg-github-canvas-subtle rounded-sm",
          "text-sm"
        )}
        style={{ paddingLeft: `${level * 16 + 8}px` }}
        onClick={handleClick}
      >
        {item.type === "folder" ? (
          <>
            {isExpanded ? (
              <ChevronDown className="h-4 w-4 mr-1 text-muted-foreground" />
            ) : (
              <ChevronRight className="h-4 w-4 mr-1 text-muted-foreground" />
            )}
            <Folder className="h-4 w-4 mr-2 text-blue-500" />
          </>
        ) : (
          <>
            <span className="w-5" />
            <FileIcon fileName={item.name} />
            <span className="ml-2" />
          </>
        )}
        <span className="flex-1">{item.name}</span>
      </div>
      
      {item.type === "folder" && isExpanded && item.children && (
        <div>
          {item.children.map((child, index) => (
            <FileTreeItem
              key={index}
              item={child}
              level={level + 1}
              onFileSelect={onFileSelect}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const FileExplorer = ({ files, onFileSelect }: FileExplorerProps) => {
  return (
    <div className="bg-github-canvas border border-github-border rounded-md p-2">
      <div className="space-y-1">
        {files.map((file, index) => (
          <FileTreeItem
            key={index}
            item={file}
            onFileSelect={onFileSelect}
          />
        ))}
      </div>
    </div>
  );
};