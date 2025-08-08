import { TrendingUp, AlertTriangle, CheckCircle, Target } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface RepoStats {
  totalRepos: number;
  needsImprovement: number;
  averageQuality: number;
  improvements: number;
}

interface RepoStatsCardProps {
  stats: RepoStats;
}

export const RepoStatsCard = ({ stats }: RepoStatsCardProps) => {
  const improvementRate = Math.round((stats.improvements / stats.totalRepos) * 100);
  const qualityRepos = stats.totalRepos - stats.needsImprovement;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Repositories</CardTitle>
          <Target className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.totalRepos}</div>
          <p className="text-xs text-muted-foreground">
            Across all your projects
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Need Improvement</CardTitle>
          <AlertTriangle className="h-4 w-4 text-yellow-500" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-yellow-600">{stats.needsImprovement}</div>
          <p className="text-xs text-muted-foreground">
            Repositories with issues
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">High Quality</CardTitle>
          <CheckCircle className="h-4 w-4 text-github-success" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-github-success">{qualityRepos}</div>
          <p className="text-xs text-muted-foreground">
            Well-maintained repos
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Average Quality</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats.averageQuality}%</div>
          <Progress value={stats.averageQuality} className="mt-2" />
          <p className="text-xs text-muted-foreground mt-1">
            Across all repositories
          </p>
        </CardContent>
      </Card>
    </div>
  );
};