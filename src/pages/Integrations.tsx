import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, ExternalLink, CheckCircle } from "lucide-react";
import { useState } from "react";

// Mock integration data
const integrations = [
  {
    id: 1,
    name: "Slack",
    description: "Slack is a messaging platform for teams that brings all your communication together in one place.",
    icon: "💬",
    color: "bg-purple-500",
    status: "Available",
    connected: false,
  },
  {
    id: 2,
    name: "Microsoft Teams",
    description: "Microsoft Teams is a business communication platform that offers workspace chat and videoconferencing.",
    icon: "🎥",
    color: "bg-blue-500",
    status: "Available",
    connected: false,
  },
  {
    id: 3,
    name: "HappyFox Helpdesk",
    description: "HappyFox is an all-in-one help desk ticketing system that simplifies customer service operations.",
    icon: "🦊",
    color: "bg-orange-500",
    status: "Connected",
    connected: true,
  },
  {
    id: 4,
    name: "HappyFox Service Desk",
    description: "HappyFox Service Desk is a robust system that enables organizations to manage IT operations efficiently.",
    icon: "🔧",
    color: "bg-blue-600",
    status: "Available",
    connected: false,
  },
  {
    id: 5,
    name: "Notion",
    description: "Notion is a project management and note-taking software platform designed for organizing and collaboration.",
    icon: "📝",
    color: "bg-gray-700",
    status: "Available",
    connected: false,
  },
  {
    id: 6,
    name: "SharePoint",
    description: "SharePoint is a web-based collaborative platform that integrates with Microsoft Office applications.",
    icon: "📊",
    color: "bg-green-600",
    status: "Available",
    connected: false,
  },
  {
    id: 7,
    name: "Guru",
    description: "Guru is a knowledge management platform that helps teams share information and collaborate effectively.",
    icon: "🧠",
    color: "bg-yellow-500",
    status: "Available",
    connected: false,
  },
  {
    id: 8,
    name: "Google Drive",
    description: "Google Drive is a file storage and synchronization service that allows users to store files in the cloud.",
    icon: "💾",
    color: "bg-blue-400",
    status: "Available",
    connected: false,
  },
  {
    id: 9,
    name: "Confluence",
    description: "Confluence is a team collaboration tool that gives teams the power to create, organize, and discuss work.",
    icon: "📚",
    color: "bg-blue-600",
    status: "Available",
    connected: false,
  },
  {
    id: 10,
    name: "Okta",
    description: "The Okta System for Cross-domain Identity Management (SCIM) API allows for secure user provisioning.",
    icon: "🔐",
    color: "bg-gray-800",
    status: "Connected",
    connected: true,
  },
  {
    id: 11,
    name: "Microsoft Entra ID",
    description: "Microsoft Entra ID is a cloud-based identity and access management service for modern applications.",
    icon: "🔑",
    color: "bg-blue-500",
    status: "Available",
    connected: false,
  },
  {
    id: 12,
    name: "GitBook",
    description: "GitBook is a modern documentation platform where teams can document everything from products to APIs.",
    icon: "📖",
    color: "bg-indigo-500",
    status: "Available",
    connected: false,
  },
];

export default function Integrations() {
  const [searchTerm, setSearchTerm] = useState("");
  
  const filteredIntegrations = integrations.filter(integration =>
    integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    integration.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-6 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-2">
            Integrations
          </h1>
          <p className="text-muted-foreground">
            Connect your favorite tools and services to streamline your workflow.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search integrations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Integrations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredIntegrations.map((integration, index) => (
            <Card 
              key={integration.id} 
              className="bg-card border border-border hover:shadow-md transition-all duration-200 group cursor-pointer animate-slide-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-xl ${integration.color} flex-shrink-0`}>
                      <span className="text-2xl">{integration.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground text-lg mb-1 truncate">
                        {integration.name}
                      </h3>
                      <div className="flex items-center gap-2">
                        {integration.connected ? (
                          <Badge variant="outline" className="text-xs border-success text-success">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Connected
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="text-xs">
                            {integration.status}
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>
                
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {integration.description}
                </p>
                
                <div className="flex gap-2">
                  {integration.connected ? (
                    <>
                      <Button variant="outline" size="sm" className="flex-1">
                        Configure
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </>
                  ) : (
                    <Button size="sm" className="flex-1 hf-button-primary">
                      Connect
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredIntegrations.length === 0 && (
          <div className="text-center py-12">
            <div className="text-muted-foreground mb-4">
              No integrations found matching your search criteria.
            </div>
          </div>
        )}
      </main>
    </div>
  );
}