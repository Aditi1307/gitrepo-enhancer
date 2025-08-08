import { useState } from "react";
import { X, Sparkles, CheckCircle, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface ImprovementModalProps {
  isOpen: boolean;
  onClose: () => void;
  repoName: string;
  improvementType: string;
  generatedContent: string;
  onApply: () => void;
  onRegenerate: () => void;
}

export const ImprovementModal = ({
  isOpen,
  onClose,
  repoName,
  improvementType,
  generatedContent,
  onApply,
  onRegenerate
}: ImprovementModalProps) => {
  const [editedContent, setEditedContent] = useState(generatedContent);

  if (!isOpen) return null;

  const getImprovementTitle = (type: string) => {
    switch (type) {
      case 'generate-readme': return 'Generated README.md';
      case 'fill-about': return 'Generated About Section';
      case 'suggest-license': return 'Suggested License';
      case 'clean-code': return 'Code Cleanup Report';
      case 'remove-secrets': return 'Security Scan Report';
      default: return 'AI Improvement';
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(editedContent);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[80vh] overflow-hidden">
        <CardHeader className="flex flex-row items-center justify-between border-b">
          <div>
            <CardTitle className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-github-accent" />
              <span>{getImprovementTitle(improvementType)}</span>
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              Repository: <span className="font-medium">{repoName}</span>
            </p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        
        <CardContent className="p-6 overflow-auto max-h-[60vh]">
          <Tabs defaultValue="preview" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="preview">Preview</TabsTrigger>
              <TabsTrigger value="edit">Edit</TabsTrigger>
            </TabsList>
            
            <TabsContent value="preview" className="mt-4">
              <div className="bg-github-canvas-subtle rounded-md p-4 border">
                <pre className="whitespace-pre-wrap text-sm font-mono">
                  {editedContent}
                </pre>
              </div>
            </TabsContent>
            
            <TabsContent value="edit" className="mt-4">
              <Textarea
                value={editedContent}
                onChange={(e) => setEditedContent(e.target.value)}
                className="min-h-[400px] font-mono text-sm"
                placeholder="Edit the generated content..."
              />
            </TabsContent>
          </Tabs>
        </CardContent>
        
        <div className="border-t p-4 flex items-center justify-between bg-github-canvas-subtle">
          <div className="flex items-center space-x-2">
            <Badge variant="secondary" className="flex items-center space-x-1">
              <CheckCircle className="h-3 w-3" />
              <span>AI Generated</span>
            </Badge>
            <span className="text-xs text-muted-foreground">
              Ready to apply to your repository
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={handleCopy}>
              <Copy className="h-4 w-4 mr-2" />
              Copy
            </Button>
            
            <Button variant="outline" onClick={onRegenerate}>
              <Sparkles className="h-4 w-4 mr-2" />
              Regenerate
            </Button>
            
            <Button onClick={onApply} className="bg-github-success hover:bg-github-success/90">
              <Download className="h-4 w-4 mr-2" />
              Apply to Repository
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};