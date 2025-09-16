import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  FileText, 
  Search, 
  Download, 
  Copy, 
  Star,
  GitBranch,
  CheckSquare,
  BookOpen,
  Plus,
  Eye,
  Edit
} from "lucide-react";
import { useState } from "react";

export default function Templates() {
  const [searchTerm, setSearchTerm] = useState("");

  const documentTemplates = [
    {
      name: "Technical Specification Template",
      description: "Comprehensive template for documenting technical requirements and system architecture",
      category: "Technical",
      downloads: 245,
      rating: 4.8,
      lastUpdated: "2024-01-10",
      featured: true
    },
    {
      name: "Test Plan Template",
      description: "Structured template for creating comprehensive test plans and test cases",
      category: "QA",
      downloads: 189,
      rating: 4.6,
      lastUpdated: "2024-01-08",
      featured: false
    },
    {
      name: "Security Review Checklist",
      description: "Complete security assessment template covering all major security domains",
      category: "Security",
      downloads: 156,
      rating: 4.9,
      lastUpdated: "2024-01-12",
      featured: true
    },
    {
      name: "API Documentation Template",
      description: "Standard template for documenting REST APIs with examples and schemas",
      category: "Technical",
      downloads: 203,
      rating: 4.7,
      lastUpdated: "2024-01-05",
      featured: false
    }
  ];

  const workflowTemplates = [
    {
      name: "Standard Deployment Workflow",
      description: "Multi-stage approval workflow for production deployments",
      category: "Deployment",
      stages: 5,
      approvers: 3,
      avgDuration: "2-3 days",
      featured: true
    },
    {
      name: "Security Review Workflow",
      description: "Specialized workflow for security-critical changes",
      category: "Security",
      stages: 4,
      approvers: 2,
      avgDuration: "1-2 days",
      featured: false
    },
    {
      name: "Emergency Hotfix Workflow",
      description: "Expedited workflow for critical production issues",
      category: "Emergency",
      stages: 3,
      approvers: 2,
      avgDuration: "4-6 hours",
      featured: true
    },
    {
      name: "Feature Release Workflow",
      description: "Comprehensive workflow for new feature releases",
      category: "Feature",
      stages: 6,
      approvers: 4,
      avgDuration: "3-5 days",
      featured: false
    }
  ];

  const checklistTemplates = [
    {
      name: "Pre-Deployment Checklist",
      description: "Essential checks before any production deployment",
      items: 15,
      category: "Deployment",
      compliance: ["SOX", "GDPR"]
    },
    {
      name: "Security Assessment Checklist",
      description: "Comprehensive security evaluation checklist",
      items: 23,
      category: "Security",
      compliance: ["ISO 27001", "SOC 2"]
    },
    {
      name: "Code Review Checklist",
      description: "Standard checklist for peer code reviews",
      items: 12,
      category: "Development",
      compliance: []
    },
    {
      name: "Performance Testing Checklist",
      description: "Performance and load testing verification steps",
      items: 18,
      category: "Performance",
      compliance: ["SLA"]
    }
  ];

  const bestPractices = [
    {
      title: "Deployment Risk Mitigation",
      description: "Proven strategies to minimize deployment risks",
      category: "Deployment",
      lessons: 8,
      rating: 4.9
    },
    {
      title: "Security First Development",
      description: "Security considerations throughout the development lifecycle",
      category: "Security",
      lessons: 12,
      rating: 4.8
    },
    {
      title: "Effective Code Reviews",
      description: "Best practices for conducting thorough and efficient code reviews",
      category: "Development",
      lessons: 6,
      rating: 4.7
    },
    {
      title: "Performance Optimization",
      description: "Techniques for optimizing application performance",
      category: "Performance",
      lessons: 10,
      rating: 4.6
    }
  ];

  const filteredDocuments = documentTemplates.filter(template =>
    template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    template.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-6 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-2">
            Template Library
          </h1>
          <p className="text-muted-foreground">
            Pre-built templates, workflows, and best practices to accelerate your development process.
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="documents" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="documents" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Document Templates
            </TabsTrigger>
            <TabsTrigger value="workflows" className="flex items-center gap-2">
              <GitBranch className="h-4 w-4" />
              Workflow Templates
            </TabsTrigger>
            <TabsTrigger value="checklists" className="flex items-center gap-2">
              <CheckSquare className="h-4 w-4" />
              Checklist Generator
            </TabsTrigger>
            <TabsTrigger value="practices" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Best Practices
            </TabsTrigger>
          </TabsList>

          <TabsContent value="documents" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDocuments.map((template, index) => (
                <Card 
                  key={index} 
                  className="bg-card border border-border hover:shadow-md transition-all duration-200 group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/20">
                          <FileText className="h-4 w-4 text-blue-600" />
                        </div>
                        {template.featured && (
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {template.category}
                      </Badge>
                    </div>
                    
                    <h3 className="font-semibold text-foreground mb-2 line-clamp-1">
                      {template.name}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {template.description}
                    </p>
                    
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span>{template.downloads} downloads</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 text-yellow-500 fill-current" />
                        <span>{template.rating}</span>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </Button>
                      <Button size="sm" className="hf-button-primary">
                        <Download className="h-4 w-4 mr-1" />
                        Use
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="workflows" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workflowTemplates.map((workflow, index) => (
                <Card 
                  key={index} 
                  className="bg-card border border-border hover:shadow-md transition-all duration-200 group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/20">
                          <GitBranch className="h-4 w-4 text-green-600" />
                        </div>
                        {workflow.featured && (
                          <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        )}
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {workflow.category}
                      </Badge>
                    </div>
                    
                    <h3 className="font-semibold text-foreground mb-2">
                      {workflow.name}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      {workflow.description}
                    </p>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                      <div className="text-center">
                        <div className="font-semibold text-foreground">{workflow.stages}</div>
                        <div className="text-muted-foreground">Stages</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-foreground">{workflow.approvers}</div>
                        <div className="text-muted-foreground">Approvers</div>
                      </div>
                      <div className="text-center">
                        <div className="font-semibold text-foreground">{workflow.avgDuration}</div>
                        <div className="text-muted-foreground">Duration</div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Eye className="h-4 w-4 mr-1" />
                        Preview
                      </Button>
                      <Button size="sm" className="hf-button-primary">
                        <Copy className="h-4 w-4 mr-1" />
                        Use Template
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="checklists" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {checklistTemplates.map((checklist, index) => (
                <Card 
                  key={index} 
                  className="bg-card border border-border hover:shadow-md transition-all duration-200 group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/20">
                        <CheckSquare className="h-4 w-4 text-purple-600" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {checklist.category}
                      </Badge>
                    </div>
                    
                    <h3 className="font-semibold text-foreground mb-2">
                      {checklist.name}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      {checklist.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground">
                        {checklist.items} items
                      </span>
                      {checklist.compliance.length > 0 && (
                        <div className="flex gap-1">
                          {checklist.compliance.map((comp, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {comp}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1">
                        <Edit className="h-4 w-4 mr-1" />
                        Customize
                      </Button>
                      <Button size="sm" className="hf-button-primary">
                        <Copy className="h-4 w-4 mr-1" />
                        Use
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="mt-8">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plus className="h-5 w-5" />
                    Create Custom Checklist
                  </CardTitle>
                  <CardDescription>
                    Generate a custom checklist based on your project parameters
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="hf-button-primary">
                    <Plus className="h-4 w-4 mr-2" />
                    Start Checklist Builder
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="practices" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {bestPractices.map((practice, index) => (
                <Card 
                  key={index} 
                  className="bg-card border border-border hover:shadow-md transition-all duration-200 group"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900/20">
                        <BookOpen className="h-4 w-4 text-yellow-600" />
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {practice.category}
                      </Badge>
                    </div>
                    
                    <h3 className="font-semibold text-foreground mb-2">
                      {practice.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      {practice.description}
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-muted-foreground">
                        {practice.lessons} lessons
                      </span>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 text-yellow-500 fill-current" />
                        <span className="text-sm text-muted-foreground">{practice.rating}</span>
                      </div>
                    </div>
                    
                    <Button size="sm" className="w-full hf-button-primary">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Read Guide
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}