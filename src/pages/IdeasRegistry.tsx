import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Plus, Package, Lightbulb, Wrench, Eye, Calendar, User, HeadphonesIcon, Zap, Workflow, Bot, MessageCircle, Settings, BrainCircuit, BarChart3, Heart, Github, ExternalLink, Cpu } from "lucide-react";
import { useNavigate } from "react-router-dom";

const IdeasRegistry = () => {
  const navigate = useNavigate();

  // Mock data for existing products
  const existingProducts = [
    {
      id: 1,
      name: "Help Desk",
      description: "Comprehensive customer support platform with ticketing and knowledge base",
      version: "v4.1.2",
      lastUpdate: "2024-01-15",
      status: "Active",
      iconUrl: "//assets.www.happyfox.com/v2/images/site-nav/helpdesk-logo-2022.svg",
      githubUrl: "https://github.com/happyfox/helpdesk"
    },
    {
      id: 2,
      name: "AutoPilot",
      description: "Intelligent automation workflows for customer service operations",
      version: "v2.3.1",
      lastUpdate: "2024-01-12",
      status: "Active",
      icon: Zap, // Keep lucide icon as no SVG available
      githubUrl: "https://github.com/happyfox/autopilot"
    },
    {
      id: 3,
      name: "Workflows",
      description: "Custom workflow builder for automated customer service processes",
      version: "v3.1.0",
      lastUpdate: "2024-01-10",
      status: "Active",
      iconUrl: "//assets.www.happyfox.com/v2/images/site-nav/workflows-logo-2022.svg",
      githubUrl: "https://github.com/happyfox/workflows"
    },
    {
      id: 4,
      name: "HappyFox AI",
      description: "AI-powered customer service assistance and intelligent routing",
      version: "v1.8.5",
      lastUpdate: "2024-01-08",
      status: "Active",
      iconUrl: "//assets.www.happyfox.com/v2/images/happyfox-ai/happyfox-ai-icon.svg",
      githubUrl: "https://github.com/happyfox/ai"
    },
    {
      id: 5,
      name: "Live Chat",
      description: "Real-time customer engagement and live chat solution",
      version: "v5.2.0",
      lastUpdate: "2024-01-05",
      status: "Active",
      iconUrl: "//assets.www.happyfox.com/v2/images/site-nav/livechat-logo-2022.svg",
      githubUrl: "https://github.com/happyfox/livechat"
    },
    {
      id: 6,
      name: "Service Desk",
      description: "IT service management and internal ticketing system",
      version: "v2.9.1",
      lastUpdate: "2024-01-03",
      status: "Active",
      iconUrl: "//assets.www.happyfox.com/v2/images/site-nav/service-desk-logo-2022.svg",
      githubUrl: "https://github.com/happyfox/servicedesk"
    },
    {
      id: 7,
      name: "Assist AI",
      description: "AI-powered knowledge base and automated response system",
      version: "v1.5.2",
      lastUpdate: "2023-12-28",
      status: "Active",
      iconUrl: "//assets.www.happyfox.com/v2/images/site-nav/assist-ai-logo.svg",
      githubUrl: "https://github.com/happyfox/assist-ai"
    },
    {
      id: 8,
      name: "Business Intelligence",
      description: "Advanced analytics and reporting dashboard for business insights",
      version: "v3.4.0",
      lastUpdate: "2023-12-25",
      status: "Active",
      iconUrl: "//assets.www.happyfox.com/v2/images/site-nav/bi-logo-2022.svg",
      githubUrl: "https://github.com/happyfox/business-intelligence"
    },
    {
      id: 9,
      name: "Engage",
      description: "Customer engagement and relationship management platform",
      version: "v2.7.3",
      lastUpdate: "2023-12-20",
      status: "Active",
      icon: Heart, // Keep lucide icon as no SVG available
      githubUrl: "https://github.com/happyfox/engage"
    },
    {
      id: 10,
      name: "HF Connect",
      description: "Unified communication platform connecting all HappyFox products and services",
      version: "v1.2.0",
      lastUpdate: "2024-01-20",
      status: "Active",
      icon: Cpu, // Changed to BrainCircuit icon",
      githubUrl: "https://github.com/happyfox/connect"
    }
  ];

  // Mock data for ongoing projects
  const ongoingProjects = [
    {
      id: 1,
      name: "Zero Q",
      owner: "Sarah Chen", 
      progress: 85,
      timeline: "Due Feb 15, 2024",
      status: "On Track",
      description: "Zero-queue customer service solution with intelligent routing"
    },
    {
      id: 2,
      name: "Mobile App Enhancement",
      owner: "Mike Johnson",
      progress: 75,
      timeline: "Due Feb 28, 2024", 
      status: "On Track",
      description: "Enhanced mobile experience with new UI components"
    },
    {
      id: 3,
      name: "API v4 Development",
      owner: "Lisa Wang",
      progress: 45,
      timeline: "Due Mar 30, 2024",
      status: "In Progress",
      description: "Next generation API with improved performance and capabilities"
    },
    {
      id: 4,
      name: "AI-Powered Suggestions",
      owner: "David Kim",
      progress: 20,
      timeline: "Due Apr 20, 2024",
      status: "Planning",
      description: "Intelligent suggestion engine for customer service responses"
    }
  ];

  // Mock data for ideas in planning
  const ideasInPlanning = [
    {
      id: 1,
      title: "Voice-to-Text Integration",
      submitter: "John Doe",
      status: "Research Phase",
      nextSteps: "Technical feasibility study",
      submitDate: "2024-01-12"
    },
    {
      id: 2,
      title: "Multi-language Support Enhancement",
      submitter: "Maria Garcia",
      status: "Approved for Planning",
      nextSteps: "Resource allocation",
      submitDate: "2024-01-08"
    },
    {
      id: 3,
      title: "Advanced Automation Workflows",
      submitter: "David Kim",
      status: "Needs Review",
      nextSteps: "Stakeholder approval",
      submitDate: "2024-01-05"
    },
    {
      id: 4,
      title: "Customer Sentiment Analysis",
      submitter: "Amy Wilson",
      status: "Planning",
      nextSteps: "Prototype development",
      submitDate: "2024-01-01"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "bg-green-100 text-green-800";
      case "Maintenance": return "bg-yellow-100 text-yellow-800";
      case "On Track": return "bg-blue-100 text-blue-800";
      case "In Progress": return "bg-orange-100 text-orange-800";
      case "Planning": return "bg-purple-100 text-purple-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-3xl font-medium text-foreground mb-2">Launch Registry & Product Catalog</h1>
              <p className="text-muted-foreground">Manage existing products, track ongoing projects, and explore new ideas</p>
            </div>
            <Button onClick={() => navigate("/new-registration")} className="bg-[#ff5a00] hover:bg-[#e54f00]">
              <Plus className="h-4 w-4 mr-2" />
              Register New Launch
            </Button>
          </div>
        </div>
        

      {/* Existing Products Section */}
      <div className="space-y-4 mb-12">
        <div className="flex items-center gap-2">
          <Package className="h-6 w-6 text-[#ff5a00]" />
          <h2 className="text-2xl font-medium text-gray-900">Existing Products</h2>
          <Badge variant="secondary">{existingProducts.length} products</Badge>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {existingProducts.map((product) => {
            const IconComponent = product.icon;
            return (
              <Card key={product.id} className="hover:shadow-lg transition-shadow cursor-pointer" 
                    onClick={() => navigate(`/product-details/${product.id}`)}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      {product.iconUrl ? (
                        <img 
                          src={product.iconUrl} 
                          alt={product.name} 
                          className="h-5 w-5" 
                        />
                      ) : (
                        IconComponent && <IconComponent className="h-5 w-5 text-[#ff5a00]" />
                      )}
                      <CardTitle className="text-lg font-medium">{product.name}</CardTitle>
                    </div>
                    <Badge className={getStatusColor(product.status)} variant="secondary">
                      {product.status}
                    </Badge>
                  </div>
                                      <div className="text-sm text-muted-foreground line-clamp-2">{product.description}</div>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                    <span>{product.version}</span>
                    <span>{new Date(product.lastUpdate).toLocaleDateString()}</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Eye className="h-3 w-3 mr-2" />
                      View Details
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(product.githubUrl, '_blank');
                      }}
                    >
                      <Github className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Ongoing Projects Section */}
      <div className="space-y-4 mb-12">
        <div className="flex items-center gap-2">
          <Wrench className="h-6 w-6 text-[#ff5a00]" />
          <h2 className="text-2xl font-semibold text-gray-900">Ongoing Projects</h2>
          <Badge variant="secondary">{ongoingProjects.length} active</Badge>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {ongoingProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow cursor-pointer" 
                  onClick={() => navigate(`/project-details/${project.id}`)}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{project.name}</CardTitle>
                  <Badge className={getStatusColor(project.status)} variant="secondary">
                    {project.status}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-2 mt-2">{project.description}</p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mt-2">
                  <User className="h-4 w-4" />
                  <span>{project.owner}</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Progress</span>
                    <span>{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{project.timeline}</span>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  <Eye className="h-3 w-3 mr-2" />
                  View Project Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Ideas & Planning Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Lightbulb className="h-6 w-6 text-[#ff5a00]" />
          <h2 className="text-2xl font-semibold text-gray-900">Ideas & Planning</h2>
          <Badge variant="secondary">{ideasInPlanning.length} ideas</Badge>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {ideasInPlanning.map((idea) => (
            <Card key={idea.id} className="hover:shadow-lg transition-shadow cursor-pointer"
                  onClick={() => navigate(`/idea-details/${idea.id}`)}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{idea.title}</CardTitle>
                  <Badge className={getStatusColor(idea.status)} variant="secondary">
                    {idea.status}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>{idea.submitter}</span>
                  <span className="text-muted-foreground/70">•</span>
                  <span>{new Date(idea.submitDate).toLocaleDateString()}</span>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium text-foreground">Next Steps:</span>
                    <p className="text-sm text-muted-foreground">{idea.nextSteps}</p>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-3">
                  <Eye className="h-3 w-3 mr-2" />
                  View Documentation
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      </main>
    </div>
  );
};

export default IdeasRegistry;