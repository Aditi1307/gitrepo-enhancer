import { Star, GitFork, Circle, AlertTriangle, CheckCircle, XCircle, Eye, Key, MessageSquare, FileText, Scale, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface ImprovementFlag {
  type: 'missing-readme' | 'poor-readme' | 'missing-about' | 'missing-license' | 'commented-code' | 'potential-secrets';
  severity: 'low' | 'medium' | 'high';
  message: string;
}

interface RepositoryData {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  isPrivate?: boolean;
  updatedAt: string;
  qualityScore: number;
  improvementFlags: ImprovementFlag[];
}

interface RepoImprovementCardProps {
  repo: RepositoryData;
  onImprovement: (repoName: string, improvementType: string) => void;
}

export const RepoImprovementCard = ({ repo, onImprovement }: RepoImprovementCardProps) => {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-github-danger';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-blue-600';
      default: return 'text-muted-foreground';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <XCircle className="h-4 w-4" />;
      case 'medium': return <AlertTriangle className="h-4 w-4" />;
      case 'low': return <Eye className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  const getImprovementIcon = (type: string) => {
    switch (type) {
      case 'missing-readme':
      case 'poor-readme':
        return <FileText className="h-4 w-4" />;
      case 'missing-about':
        return <MessageSquare className="h-4 w-4" />;
      case 'missing-license':
        return <Scale className="h-4 w-4" />;
      case 'commented-code':
        return <MessageSquare className="h-4 w-4" />;
      case 'potential-secrets':
        return <Key className="h-4 w-4" />;
      default:
        return <Sparkles className="h-4 w-4" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-github-success';
    if (score >= 60) return 'text-yellow-600';
    return 'text-github-danger';
  };

  return (
    <Card className="border border-github-border hover:bg-github-canvas-subtle transition-colors">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h3 className="text-lg font-semibold text-github-accent hover:underline cursor-pointer">
                {repo.name}
              </h3>
              {repo.isPrivate && (
                <Badge variant="outline" className="text-xs">
                  Private
                </Badge>
              )}
            </div>
            
            <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
              {repo.description}
            </p>
            
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Circle 
                  className="h-3 w-3" 
                  style={{ color: repo.languageColor }} 
                  fill="currentColor"
                />
                <span>{repo.language}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4" />
                <span>{repo.stars}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <GitFork className="h-4 w-4" />
                <span>{repo.forks}</span>
              </div>
              
              <span>Updated {repo.updatedAt}</span>
            </div>
          </div>
          
          <div className="ml-4 text-right">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-sm text-muted-foreground">Quality Score</span>
              <span className={`text-lg font-bold ${getScoreColor(repo.qualityScore)}`}>
                {repo.qualityScore}%
              </span>
            </div>
            <Progress value={repo.qualityScore} className="w-20 h-2" />
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-0">
        {/* Improvement Flags */}
        {repo.improvementFlags.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium mb-2 flex items-center">
              <AlertTriangle className="h-4 w-4 mr-1" />
              Issues Detected
            </h4>
            <div className="space-y-2">
              {repo.improvementFlags.map((flag, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-github-canvas-subtle rounded-md">
                  <div className="flex items-center space-x-2">
                    <span className={getSeverityColor(flag.severity)}>
                      {getSeverityIcon(flag.severity)}
                    </span>
                    <span className="text-sm">{flag.message}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Action Buttons */}
        <div className="space-y-2">
          <h4 className="text-sm font-medium mb-2 flex items-center">
            <Sparkles className="h-4 w-4 mr-1" />
            AI Improvements
          </h4>
          
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start"
              onClick={() => onImprovement(repo.name, 'generate-readme')}
            >
              <FileText className="h-4 w-4 mr-2" />
              Generate README
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start"
              onClick={() => onImprovement(repo.name, 'fill-about')}
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Fill About Section
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start"
              onClick={() => onImprovement(repo.name, 'suggest-license')}
            >
              <Scale className="h-4 w-4 mr-2" />
              Suggest License
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start"
              onClick={() => onImprovement(repo.name, 'clean-code')}
            >
              <MessageSquare className="h-4 w-4 mr-2" />
              Clean Commented Code
            </Button>
            
            <Button 
              variant="outline" 
              size="sm" 
              className="justify-start col-span-2"
              onClick={() => onImprovement(repo.name, 'remove-secrets')}
            >
              <Key className="h-4 w-4 mr-2" />
              Scan & Remove Secrets
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};