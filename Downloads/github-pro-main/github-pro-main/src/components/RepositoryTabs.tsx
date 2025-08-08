import { Code, GitPullRequest, Shield, Play, Book, TrendingUp, Settings } from "lucide-react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface RepositoryTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  issuesCount?: number;
  pullRequestsCount?: number;
}

export const RepositoryTabs = ({ 
  activeTab, 
  onTabChange, 
  issuesCount = 12, 
  pullRequestsCount = 5 
}: RepositoryTabsProps) => {
  return (
    <Tabs value={activeTab} onValueChange={onTabChange} className="w-full">
      <TabsList className="h-auto p-0 bg-transparent border-b border-github-border rounded-none">
        <TabsTrigger 
          value="code" 
          className="flex items-center space-x-2 px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
        >
          <Code className="h-4 w-4" />
          <span>Code</span>
        </TabsTrigger>
        
        <TabsTrigger 
          value="issues" 
          className="flex items-center space-x-2 px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
        >
          <Shield className="h-4 w-4" />
          <span>Issues</span>
          <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
            {issuesCount}
          </Badge>
        </TabsTrigger>
        
        <TabsTrigger 
          value="pull-requests" 
          className="flex items-center space-x-2 px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
        >
          <GitPullRequest className="h-4 w-4" />
          <span>Pull requests</span>
          <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
            {pullRequestsCount}
          </Badge>
        </TabsTrigger>
        
        <TabsTrigger 
          value="actions" 
          className="flex items-center space-x-2 px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
        >
          <Play className="h-4 w-4" />
          <span>Actions</span>
        </TabsTrigger>
        
        <TabsTrigger 
          value="wiki" 
          className="flex items-center space-x-2 px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
        >
          <Book className="h-4 w-4" />
          <span>Wiki</span>
        </TabsTrigger>
        
        <TabsTrigger 
          value="insights" 
          className="flex items-center space-x-2 px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
        >
          <TrendingUp className="h-4 w-4" />
          <span>Insights</span>
        </TabsTrigger>
        
        <TabsTrigger 
          value="settings" 
          className="flex items-center space-x-2 px-4 py-3 rounded-none border-b-2 border-transparent data-[state=active]:border-orange-500 data-[state=active]:bg-transparent"
        >
          <Settings className="h-4 w-4" />
          <span>Settings</span>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};