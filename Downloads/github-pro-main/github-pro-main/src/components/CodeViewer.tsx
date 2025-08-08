import { useState } from "react";
import { Copy, Download, Edit, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface CodeViewerProps {
  fileName: string;
  content: string;
  language?: string;
}

export const CodeViewer = ({ fileName, content, language = "text" }: CodeViewerProps) => {
  const [copied, setCopied] = useState(false);
  
  const lines = content.split('\n');
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="border border-github-border rounded-md bg-github-canvas">
      {/* File header */}
      <div className="flex items-center justify-between px-4 py-2 bg-github-canvas-subtle border-b border-github-border">
        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium">{fileName}</span>
          <span className="text-xs text-muted-foreground">
            {lines.length} lines
          </span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" onClick={handleCopy}>
            <Copy className="h-4 w-4 mr-1" />
            {copied ? "Copied!" : "Copy"}
          </Button>
          
          <Button variant="ghost" size="sm">
            <Download className="h-4 w-4 mr-1" />
            Download
          </Button>
          
          <Button variant="ghost" size="sm">
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Button>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem>View blame</DropdownMenuItem>
              <DropdownMenuItem>View history</DropdownMenuItem>
              <DropdownMenuItem>Delete file</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      
      {/* Code content */}
      <div className="overflow-auto">
        <table className="w-full">
          <tbody>
            {lines.map((line, index) => (
              <tr key={index} className="hover:bg-github-canvas-subtle">
                <td className="px-4 py-0 text-right text-xs text-muted-foreground border-r border-github-border-muted w-12 select-none">
                  {index + 1}
                </td>
                <td className="px-4 py-0">
                  <pre className="text-sm font-mono whitespace-pre-wrap">
                    <code>{line || " "}</code>
                  </pre>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};