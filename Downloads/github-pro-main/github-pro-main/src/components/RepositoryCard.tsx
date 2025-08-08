import { Star, GitFork, Circle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface RepositoryCardProps {
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  isPrivate?: boolean;
  updatedAt: string;
}

export const RepositoryCard = ({
  name,
  description,
  language,
  languageColor,
  stars,
  forks,
  isPrivate = false,
  updatedAt,
}: RepositoryCardProps) => {
  return (
    <div className="border border-github-border rounded-md p-4 hover:bg-github-canvas-subtle transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="text-lg font-semibold text-github-accent hover:underline cursor-pointer">
              {name}
            </h3>
            {isPrivate && (
              <Badge variant="outline" className="text-xs">
                Private
              </Badge>
            )}
          </div>
          
          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
            {description}
          </p>
          
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Circle 
                className="h-3 w-3" 
                style={{ color: languageColor }} 
                fill="currentColor"
              />
              <span>{language}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <Star className="h-4 w-4" />
              <span>{stars}</span>
            </div>
            
            <div className="flex items-center space-x-1">
              <GitFork className="h-4 w-4" />
              <span>{forks}</span>
            </div>
            
            <span>Updated {updatedAt}</span>
          </div>
        </div>
        
        <Button variant="outline" size="sm" className="ml-4">
          <Star className="h-4 w-4 mr-1" />
          Star
        </Button>
      </div>
    </div>
  );
};