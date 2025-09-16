import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Calendar, Users, GitBranch } from "lucide-react";

const ProductDetails = () => {
  const { id } = useParams();

  // Mock data - replace with actual API call
  const product = {
    id: id || "1",
    name: "SupportHive",
    description: "Customer support platform with advanced ticketing, knowledge base, and automation features",
    version: "v3.2.4",
    lastUpdate: "2024-01-15",
    status: "Active",
    targetUsers: "Customer Support Teams",
    features: [
      "Multi-channel ticket management",
      "Knowledge base builder",
      "Automation workflows",
      "Analytics & reporting",
      "Team collaboration tools"
    ],
    versionHistory: [
      { version: "v3.2.4", date: "2024-01-15", changes: "Bug fixes and performance improvements" },
      { version: "v3.2.0", date: "2024-01-01", changes: "New automation workflows" },
      { version: "v3.1.0", date: "2023-12-15", changes: "Enhanced analytics dashboard" }
    ],
    documentation: [
      { title: "User Guide", url: "#", type: "Documentation" },
      { title: "API Reference", url: "#", type: "API" },
      { title: "Troubleshooting", url: "#", type: "Support" }
    ],
    relatedProjects: [
      { name: "Mobile App Enhancement", status: "In Progress", owner: "Sarah Chen" },
      { name: "API v4 Development", status: "Planning", owner: "Mike Johnson" }
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-medium text-foreground mb-2">{product.name}</h1>
              <p className="text-muted-foreground">{product.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="secondary">{product.version}</Badge>
              <Badge variant="outline">{product.status}</Badge>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Product Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Product Overview
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground">Target Users</h4>
                  <p className="text-muted-foreground">{product.targetUsers}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground">Last Updated</h4>
                  <p className="text-muted-foreground">{new Date(product.lastUpdate).toLocaleDateString()}</p>
                </div>
              </CardContent>
            </Card>

            {/* Ongoing Updates */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className="relative">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <div className="absolute inset-0 w-3 h-3 bg-green-400 rounded-full animate-ping opacity-75"></div>
                  </div>
                  Ongoing Updates
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4 bg-green-50/50 border-green-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <h4 className="font-semibold text-foreground">Advanced AI Chat Integration</h4>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-100 text-green-700 border-green-300">
                        In Development
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Integrating AI-powered chat capabilities with sentiment analysis and auto-routing
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span>👨‍💻 Sarah Chen</span>
                        <span>📅 Expected: Q2 2024</span>
                      </div>
                      <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">75% Complete</span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 bg-blue-50/50 border-blue-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <h4 className="font-semibold text-foreground">Mobile App Performance Optimization</h4>
                      </div>
                      <Badge variant="outline" className="text-xs bg-blue-100 text-blue-700 border-blue-300">
                        Testing Phase
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Optimizing mobile app performance and implementing offline capabilities
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span>👨‍💻 Mike Johnson</span>
                        <span>📅 Expected: Mar 2024</span>
                      </div>
                      <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full">90% Complete</span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 bg-orange-50/50 border-orange-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <h4 className="font-semibold text-foreground">Enhanced Security Framework</h4>
                      </div>
                      <Badge variant="outline" className="text-xs bg-orange-100 text-orange-700 border-orange-300">
                        Planning
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Implementing advanced security measures including 2FA and SSO integration
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span>👨‍💻 Lisa Wang</span>
                        <span>📅 Expected: Apr 2024</span>
                      </div>
                      <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full">25% Complete</span>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4 bg-purple-50/50 border-purple-200">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <h4 className="font-semibold text-foreground">Analytics Dashboard v2.0</h4>
                      </div>
                      <Badge variant="outline" className="text-xs bg-purple-100 text-purple-700 border-purple-300">
                        Research
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">
                      Next-generation analytics with real-time insights and custom reporting
                    </p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span>👨‍💻 David Kim</span>
                        <span>📅 Expected: Q3 2024</span>
                      </div>
                      <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded-full">10% Complete</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t">
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>🚀 4 active development streams</span>
                    <Button variant="outline" size="sm" className="text-xs">
                      View Development Roadmap
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Feature List */}
            <Card>
              <CardHeader>
                <CardTitle>Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#ff5a00] rounded-full"></div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Version History */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitBranch className="h-5 w-5" />
                  Version History
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {product.versionHistory.map((version, index) => (
                    <div key={index} className="border-l-2 border-[#ff5a00] pl-4">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">{version.version}</h4>
                        <span className="text-sm text-muted-foreground">{new Date(version.date).toLocaleDateString()}</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{version.changes}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Documentation */}
            <Card>
              <CardHeader>
                <CardTitle>Documentation</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {product.documentation.map((doc, index) => (
                  <Button key={index} variant="outline" className="w-full justify-between">
                    <span>{doc.title}</span>
                    <ExternalLink className="h-4 w-4" />
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Related Projects */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  Related Projects
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {product.relatedProjects.map((project, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <h4 className="font-medium text-sm text-foreground">{project.name}</h4>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">{project.owner}</span>
                      <Badge variant="outline" className="text-xs">
                        {project.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetails;