import { GitHubHeader } from "@/components/GitHubHeader";
import { RepositoryCard } from "@/components/RepositoryCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Book, Star, FolderGit, Sparkles } from "lucide-react";

// Mock repository data
const repositories = [
  {
    name: "awesome-react-app",
    description: "A modern React application with TypeScript, Tailwind CSS, and best practices for building scalable web applications.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 1247,
    forks: 89,
    updatedAt: "2 hours ago",
    isPrivate: false,
  },
  {
    name: "node-api-server",
    description: "RESTful API server built with Node.js, Express, and MongoDB. Includes authentication, validation, and comprehensive testing.",
    language: "JavaScript",
    languageColor: "#f1e05a",
    stars: 892,
    forks: 156,
    updatedAt: "1 day ago",
    isPrivate: false,
  },
  {
    name: "my-private-project",
    description: "Private repository for experimental features and personal development work.",
    language: "Python",
    languageColor: "#3572A5",
    stars: 23,
    forks: 2,
    updatedAt: "3 days ago",
    isPrivate: true,
  },
  {
    name: "react-component-library",
    description: "Reusable React components with Storybook documentation and comprehensive testing suite.",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 445,
    forks: 67,
    updatedAt: "1 week ago",
    isPrivate: false,
  },
  {
    name: "machine-learning-experiments",
    description: "Collection of machine learning experiments and models using TensorFlow and PyTorch.",
    language: "Jupyter Notebook",
    languageColor: "#DA5B0B",
    stars: 234,
    forks: 34,
    updatedAt: "2 weeks ago",
    isPrivate: false,
  },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-github-canvas">
      <GitHubHeader />
      
      <main className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold mb-4">Welcome to GitHub</h1>
          <p className="text-muted-foreground text-lg mb-6">
            Discover, create, and collaborate on millions of projects.
          </p>
          <div className="flex items-center justify-center space-x-4">
            <Button className="bg-github-success hover:bg-github-success/90">
              <FolderGit className="h-4 w-4 mr-2" />
              New repository
            </Button>
            <Button variant="outline" asChild>
              <a href="/enhancer">
                <Sparkles className="h-4 w-4 mr-2" />
                Repository Enhancer
              </a>
            </Button>
          </div>
        </div>

        {/* Dashboard Tabs */}
        <Tabs defaultValue="repositories" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-6">
            <TabsTrigger value="repositories" className="flex items-center space-x-2">
              <FolderGit className="h-4 w-4" />
              <span>Repositories</span>
            </TabsTrigger>
            <TabsTrigger value="stars" className="flex items-center space-x-2">
              <Star className="h-4 w-4" />
              <span>Stars</span>
            </TabsTrigger>
            <TabsTrigger value="following" className="flex items-center space-x-2">
              <span>Following</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="repositories" className="space-y-6">
            {/* Search and Filter */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search repositories..."
                    className="pl-10 w-80"
                  />
                </div>
                <Button variant="outline">
                  <FolderGit className="h-4 w-4 mr-2" />
                  New
                </Button>
              </div>
            </div>

            {/* Repository List */}
            <div className="space-y-4">
              {repositories.map((repo, index) => (
                <RepositoryCard key={index} {...repo} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="stars" className="space-y-6">
            <div className="text-center py-12">
              <Star className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-medium mb-2">No starred repositories yet</h3>
              <p className="text-muted-foreground">
                Star repositories to keep track of projects you find interesting.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="following" className="space-y-6">
            <div className="text-center py-12">
              <h3 className="text-lg font-medium mb-2">You're not following anyone yet</h3>
              <p className="text-muted-foreground">
                Follow developers to see their activity in your dashboard.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
