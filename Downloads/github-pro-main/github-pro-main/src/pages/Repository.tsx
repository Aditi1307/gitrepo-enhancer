import { useState } from "react";
import { GitHubHeader } from "@/components/GitHubHeader";
import { RepositoryTabs } from "@/components/RepositoryTabs";
import { FileExplorer } from "@/components/FileExplorer";
import { CodeViewer } from "@/components/CodeViewer";
import { Star, GitFork, Eye, Code, FolderGit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Mock data
const mockFiles = [
  {
    name: "src",
    type: "folder" as const,
    children: [
      {
        name: "components",
        type: "folder" as const,
        children: [
          {
            name: "Header.tsx",
            type: "file" as const,
            content: `import React from 'react';

interface HeaderProps {
  title: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  return (
    <header className="bg-blue-600 text-white p-4">
      <h1 className="text-2xl font-bold">{title}</h1>
    </header>
  );
};`
          },
          {
            name: "Button.tsx",
            type: "file" as const,
            content: `import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary' 
}) => {
  const baseClasses = 'px-4 py-2 rounded-md font-medium';
  const variantClasses = variant === 'primary' 
    ? 'bg-blue-600 text-white hover:bg-blue-700'
    : 'bg-gray-200 text-gray-800 hover:bg-gray-300';
  
  return (
    <button 
      className={\`\${baseClasses} \${variantClasses}\`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};`
          }
        ]
      },
      {
        name: "App.tsx",
        type: "file" as const,
        content: `import React from 'react';
import { Header } from './components/Header';
import { Button } from './components/Button';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header title="My Awesome App" />
      <main className="container mx-auto p-8">
        <h2 className="text-xl mb-4">Welcome to our application!</h2>
        <Button onClick={() => alert('Hello!')}>
          Click me
        </Button>
      </main>
    </div>
  );
}

export default App;`
      }
    ]
  },
  {
    name: "package.json",
    type: "file" as const,
    content: `{
  "name": "awesome-react-app",
  "version": "1.0.0",
  "description": "An awesome React application",
  "main": "index.js",
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1"
  },
  "devDependencies": {
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "typescript": "^4.9.0"
  }
}`
  },
  {
    name: "README.md",
    type: "file" as const,
    content: `# Awesome React App

This is an awesome React application built with modern tools and best practices.

## Features

- ⚡ Built with React 18
- 🎨 Styled with Tailwind CSS
- 📦 TypeScript support
- 🚀 Fast development with Vite

## Getting Started

1. Clone the repository
2. Install dependencies: \`npm install\`
3. Start the development server: \`npm start\`

## Project Structure

\`\`\`
src/
  components/
    Header.tsx
    Button.tsx
  App.tsx
  index.tsx
\`\`\`

## Contributing

We welcome contributions! Please read our contributing guidelines before submitting a pull request.

## License

This project is licensed under the MIT License.`
  }
];

export const Repository = () => {
  const [activeTab, setActiveTab] = useState("code");
  const [selectedFile, setSelectedFile] = useState<typeof mockFiles[0] | null>(mockFiles[3]); // Default to README.md

  const handleFileSelect = (file: typeof mockFiles[0]) => {
    if (file.type === "file") {
      setSelectedFile(file);
    }
  };

  return (
    <div className="min-h-screen bg-github-canvas">
      <GitHubHeader />
      
      <div className="container mx-auto px-4 py-6">
        {/* Repository Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-semibold">
              <span className="text-github-accent">octocat</span>
              <span className="text-muted-foreground mx-1">/</span>
              <span className="text-github-accent">Hello-World</span>
            </h1>
            <Badge variant="outline" className="text-xs">Public</Badge>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-1" />
              Watch
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">1</Badge>
            </Button>
            
            <Button variant="outline" size="sm">
              <Star className="h-4 w-4 mr-1" />
              Star
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">80k</Badge>
            </Button>
            
            <Button variant="outline" size="sm">
              <GitFork className="h-4 w-4 mr-1" />
              Fork
              <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">7k</Badge>
            </Button>
          </div>
        </div>

        {/* Repository Description */}
        <p className="text-muted-foreground mb-6">
          My first repository on GitHub! A simple Hello World application demonstrating React components.
        </p>

        {/* Repository Tabs */}
        <RepositoryTabs activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Main Content */}
        <div className="mt-6">
          {activeTab === "code" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* File Explorer */}
              <div className="lg:col-span-1">
                <div className="mb-4 flex items-center space-x-2">
                  <FolderGit className="h-5 w-5" />
                  <span className="font-medium">Files</span>
                </div>
                <FileExplorer files={mockFiles} onFileSelect={handleFileSelect} />
              </div>
              
              {/* Code Viewer */}
              <div className="lg:col-span-2">
                {selectedFile && (
                  <CodeViewer
                    fileName={selectedFile.name}
                    content={selectedFile.content || ""}
                    language="typescript"
                  />
                )}
              </div>
            </div>
          )}
          
          {activeTab === "issues" && (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium mb-2">No issues yet</h3>
              <p className="text-muted-foreground">
                Issues help you track bugs and feature requests.
              </p>
            </div>
          )}
          
          {activeTab === "pull-requests" && (
            <div className="text-center py-12">
              <h3 className="text-lg font-medium mb-2">No pull requests yet</h3>
              <p className="text-muted-foreground">
                Pull requests help you collaborate on code changes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};