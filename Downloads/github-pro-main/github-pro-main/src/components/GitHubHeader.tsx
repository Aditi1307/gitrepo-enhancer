import { Search, Bell, Plus, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const GitHubHeader = () => {
  return (
    <header className="bg-github-header text-github-header-foreground border-b border-github-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Left side - Logo and Navigation */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Github className="h-8 w-8" />
              <span className="text-xl font-semibold">GitHub</span>
            </div>
            
            <nav className="hidden md:flex items-center space-x-4">
              <Button variant="ghost" className="text-github-header-foreground hover:bg-github-header/80">
                Product
              </Button>
              <Button variant="ghost" className="text-github-header-foreground hover:bg-github-header/80">
                Solutions
              </Button>
              <Button variant="ghost" className="text-github-header-foreground hover:bg-github-header/80">
                Open Source
              </Button>
              <Button variant="ghost" className="text-github-header-foreground hover:bg-github-header/80">
                Pricing
              </Button>
            </nav>
          </div>

          {/* Center - Search */}
          <div className="flex-1 max-w-md mx-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search or jump to..."
                className="pl-10 bg-github-header border-github-border text-github-header-foreground placeholder:text-muted-foreground"
              />
            </div>
          </div>

          {/* Right side - Actions and Profile */}
          <div className="flex items-center space-x-4">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="text-github-header-foreground hover:bg-github-header/80">
                  <Plus className="h-4 w-4 mr-1" />
                  <span className="hidden sm:inline">Create</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>New repository</DropdownMenuItem>
                <DropdownMenuItem>Import repository</DropdownMenuItem>
                <DropdownMenuItem>New gist</DropdownMenuItem>
                <DropdownMenuItem>New organization</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="sm" className="text-github-header-foreground hover:bg-github-header/80">
              <Bell className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="h-8 w-8 cursor-pointer">
                  <AvatarImage src="/placeholder.svg" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Your profile</DropdownMenuItem>
                <DropdownMenuItem>Your repositories</DropdownMenuItem>
                <DropdownMenuItem>Your projects</DropdownMenuItem>
                <DropdownMenuItem>Your stars</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuItem>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};