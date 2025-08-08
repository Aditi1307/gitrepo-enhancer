import { useState } from "react";
import { GitHubHeader } from "@/components/GitHubHeader";
import { RepoImprovementCard } from "@/components/RepoImprovementCard";
import { ImprovementModal } from "@/components/ImprovementModal";
import { RepoStatsCard } from "@/components/RepoStatsCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Sparkles, RefreshCw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

// Mock data for repositories
const mockRepositories = [
  {
    name: "awesome-react-app",
    description: "A modern React application with TypeScript and Tailwind CSS",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 1247,
    forks: 89,
    updatedAt: "2 hours ago",
    isPrivate: false,
    qualityScore: 45,
    improvementFlags: [
      { type: 'missing-readme' as const, severity: 'high' as const, message: 'No README.md found' },
      { type: 'missing-license' as const, severity: 'medium' as const, message: 'No license specified' },
      { type: 'commented-code' as const, severity: 'low' as const, message: '23 lines of commented code detected' }
    ]
  },
  {
    name: "node-api-server",
    description: "RESTful API server built with Node.js and Express",
    language: "JavaScript",
    languageColor: "#f1e05a",
    stars: 892,
    forks: 156,
    updatedAt: "1 day ago",
    isPrivate: false,
    qualityScore: 72,
    improvementFlags: [
      { type: 'poor-readme' as const, severity: 'medium' as const, message: 'README needs improvement (score: 3/10)' },
      { type: 'potential-secrets' as const, severity: 'high' as const, message: 'Potential API key found in config.js' }
    ]
  },
  {
    name: "machine-learning-experiments",
    description: "Collection of ML experiments using TensorFlow and PyTorch",
    language: "Python",
    languageColor: "#3572A5",
    stars: 234,
    forks: 34,
    updatedAt: "3 days ago",
    isPrivate: true,
    qualityScore: 89,
    improvementFlags: [
      { type: 'missing-about' as const, severity: 'low' as const, message: 'Repository description could be more detailed' }
    ]
  },
  {
    name: "react-component-library",
    description: "Reusable React components with Storybook documentation",
    language: "TypeScript",
    languageColor: "#3178c6",
    stars: 445,
    forks: 67,
    updatedAt: "1 week ago",
    isPrivate: false,
    qualityScore: 95,
    improvementFlags: []
  }
];

const mockGeneratedContent = {
  'generate-readme': `# Awesome React App

A modern, scalable React application built with TypeScript and Tailwind CSS, featuring best practices for maintainable code architecture.

## 🚀 Features

- ⚡ Built with React 18 and TypeScript
- 🎨 Styled with Tailwind CSS
- 📦 Component-based architecture
- 🧪 Comprehensive testing suite
- 🔧 ESLint and Prettier configuration
- 📱 Responsive design

## 🛠️ Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/username/awesome-react-app.git

# Navigate to the project directory
cd awesome-react-app

# Install dependencies
npm install

# Start the development server
npm start
\`\`\`

## 📖 Usage

The application provides a clean, modern interface for [describe main functionality].

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.`,
  
  'fill-about': `🚀 A cutting-edge React application showcasing modern web development practices

🏷️ Topics: react, typescript, tailwind-css, frontend, web-development, ui-components

🌐 Homepage: https://awesome-react-app.demo.com

📝 Enhanced description: This repository contains a production-ready React application built with TypeScript and Tailwind CSS. It demonstrates best practices for component architecture, state management, and responsive design. Perfect for developers looking to learn modern React patterns or as a starting point for new projects.`,

  'suggest-license': `# MIT License

Copyright (c) 2024 [Your Name]

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`,

  'clean-code': `# Code Cleanup Report

## Files Analyzed: 45
## Issues Found: 3

### Commented Code Blocks Removed:
- \`src/components/Button.tsx\` (lines 15-23): Removed old button variant
- \`src/utils/helpers.ts\` (lines 34-41): Removed deprecated function
- \`src/hooks/useApi.ts\` (lines 67-72): Removed unused error handling

### Summary:
✅ Removed 23 lines of commented code
✅ No functional code affected
✅ All tests still passing`,

  'remove-secrets': `# Security Scan Report

## Files Scanned: 45
## Potential Issues Found: 1

### High Priority Issues:
❌ \`config/database.js\` (line 12): Potential database password
   - Pattern: \`password: "prod_db_2024!"\`
   - Recommendation: Move to environment variables

### Recommendations:
1. Create \`.env\` file for sensitive data
2. Add \`.env\` to \`.gitignore\`
3. Use process.env.DATABASE_PASSWORD instead
4. Consider using secrets management service

### Files Modified:
- \`config/database.js\`: Replaced hardcoded password with env variable
- \`.env.example\`: Added template for required environment variables`
};

export const RepoEnhancer = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [modalState, setModalState] = useState({
    isOpen: false,
    repoName: "",
    improvementType: "",
    content: ""
  });
  
  const { toast } = useToast();

  const filteredRepos = mockRepositories.filter(repo => {
    const matchesSearch = repo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         repo.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (selectedFilter === "all") return matchesSearch;
    if (selectedFilter === "needs-improvement") return matchesSearch && repo.improvementFlags.length > 0;
    if (selectedFilter === "high-quality") return matchesSearch && repo.qualityScore >= 80;
    
    return matchesSearch;
  });

  const stats = {
    totalRepos: mockRepositories.length,
    needsImprovement: mockRepositories.filter(r => r.improvementFlags.length > 0).length,
    averageQuality: Math.round(mockRepositories.reduce((acc, r) => acc + r.qualityScore, 0) / mockRepositories.length),
    improvements: 12 // Mock number of improvements made
  };

  const handleImprovement = (repoName: string, improvementType: string) => {
    const content = mockGeneratedContent[improvementType as keyof typeof mockGeneratedContent] || "Generated content...";
    
    setModalState({
      isOpen: true,
      repoName,
      improvementType,
      content
    });
  };

  const handleApplyImprovement = () => {
    toast({
      title: "Improvement Applied!",
      description: `Successfully applied ${modalState.improvementType} to ${modalState.repoName}`,
    });
    setModalState({ ...modalState, isOpen: false });
  };

  const handleRegenerate = () => {
    toast({
      title: "Regenerating...",
      description: "Creating new content with AI",
    });
  };

  const handleScanAll = () => {
    toast({
      title: "Scanning Repositories",
      description: "AI analysis started for all repositories",
    });
  };

  return (
    <div className="min-h-screen bg-github-canvas">
      <GitHubHeader />
      
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold flex items-center space-x-2">
              <Sparkles className="h-8 w-8 text-github-accent" />
              <span>Repository Enhancer</span>
            </h1>
            <p className="text-muted-foreground mt-2">
              AI-powered tools to improve your GitHub repositories
            </p>
          </div>
          
          <Button onClick={handleScanAll} className="bg-github-success hover:bg-github-success/90">
            <RefreshCw className="h-4 w-4 mr-2" />
            Scan All Repositories
          </Button>
        </div>

        {/* Stats Overview */}
        <RepoStatsCard stats={stats} />

        {/* Search and Filters */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search repositories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-80"
              />
            </div>
            
            <Tabs value={selectedFilter} onValueChange={setSelectedFilter}>
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="needs-improvement">
                  Needs Improvement
                  <Badge variant="secondary" className="ml-2">
                    {stats.needsImprovement}
                  </Badge>
                </TabsTrigger>
                <TabsTrigger value="high-quality">High Quality</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </Button>
        </div>

        {/* Repository List */}
        <div className="space-y-6">
          {filteredRepos.map((repo, index) => (
            <RepoImprovementCard 
              key={index} 
              repo={repo}
              onImprovement={handleImprovement}
            />
          ))}
        </div>

        {filteredRepos.length === 0 && (
          <div className="text-center py-12">
            <h3 className="text-lg font-medium mb-2">No repositories found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </main>

      {/* Improvement Modal */}
      <ImprovementModal
        isOpen={modalState.isOpen}
        onClose={() => setModalState({ ...modalState, isOpen: false })}
        repoName={modalState.repoName}
        improvementType={modalState.improvementType}
        generatedContent={modalState.content}
        onApply={handleApplyImprovement}
        onRegenerate={handleRegenerate}
      />
    </div>
  );
};