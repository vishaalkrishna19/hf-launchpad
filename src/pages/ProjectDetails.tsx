import { useState, useEffect } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { mockProjects, projectTypes } from "@/data/mockData";
import { ArrowLeft, ArrowRight, Calendar as CalendarIcon, Github, ExternalLink, Wrench, User, Target, GitBranch, CheckCircle, Clock, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";

const ProjectDetails = () => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "",
    priority: "Medium",
    githubRepo: "",
    jiraTicket: "",
    teamLead: "",
    targetDate: undefined as Date | undefined,
  });
  
  const [searchParams] = useSearchParams();
  const { id } = useParams();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const typeFromUrl = searchParams.get("type");
    if (typeFromUrl) {
      setFormData(prev => ({ ...prev, type: typeFromUrl }));
    }

    if (id) {
      const project = mockProjects.find(p => p.id === parseInt(id));
      if (project) {
        setIsEditing(true);
        setFormData({
          name: project.name,
          description: project.description,
          type: project.type,
          priority: project.businessImpact,
          githubRepo: "happyfox/core-backend",
          jiraTicket: "HF-1234",
          teamLead: project.owner,
          targetDate: new Date(project.targetDate),
        });
      }
    }
  }, [id, searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would save to the backend
    navigate("/approval-workflow/1");
  };

  const getProjectTypeInfo = () => {
    return projectTypes.find(type => type.id === formData.type);
  };

  const mockRepos = [
    "happyfox/core-backend",
    "happyfox/frontend-app", 
    "happyfox/mobile-app",
    "happyfox/analytics-service",
    "happyfox/notification-service"
  ];

  const mockTeamLeads = [
    "John Doe", "Jane Smith", "Mike Johnson", 
    "Sarah Wilson", "David Chen", "Lisa Brown"
  ];

  // Mock project data based on ID
  const getProjectData = (projectId: string) => {
    const projects = {
      "1": {
        id: "1",
        name: "Zero Q",
        description: "Zero-queue customer service solution with intelligent routing and AI-powered customer matching",
        owner: "Sarah Chen",
        progress: 85,
        timeline: "Due Feb 15, 2024",
        status: "On Track",
        startDate: "2023-11-01",
        type: "New Product",
        priority: "High",
        budget: "$450K",
        team: ["Sarah Chen", "Mike Johnson", "Lisa Wang", "David Kim"],
        features: [
          "Real-time queue management",
          "AI-powered customer-agent matching", 
          "Intelligent routing algorithms",
          "Customer sentiment analysis",
          "Multi-channel support",
          "Performance analytics dashboard"
        ],
        milestones: [
          { phase: "Research & Planning", progress: 100, dueDate: "2023-11-30", status: "Completed" },
          { phase: "Core Development", progress: 90, dueDate: "2024-01-15", status: "In Progress" },
          { phase: "AI Integration", progress: 70, dueDate: "2024-01-30", status: "In Progress" },
          { phase: "Testing & QA", progress: 0, dueDate: "2024-02-10", status: "Not Started" },
          { phase: "Deployment", progress: 0, dueDate: "2024-02-15", status: "Not Started" }
        ],
        risks: [
          { risk: "AI model accuracy requirements", severity: "Medium", mitigation: "Extensive training data collection" },
          { risk: "Integration complexity", severity: "Low", mitigation: "Modular architecture approach" }
        ],
        techStack: ["React", "Node.js", "Python", "TensorFlow", "PostgreSQL", "Redis"],
        githubUrl: "https://github.com/happyfox/zero-q"
      },
      "2": {
        id: "2", 
        name: "Mobile App Enhancement",
        description: "Enhanced mobile experience with new UI components and improved performance",
        owner: "Mike Johnson",
        progress: 75,
        timeline: "Due Feb 28, 2024",
        status: "On Track",
        startDate: "2023-12-01",
        type: "Feature Enhancement",
        priority: "High", 
        budget: "$280K",
        team: ["Mike Johnson", "Emma Wilson", "James Torres"],
        features: [
          "Redesigned user interface",
          "Offline mode capabilities",
          "Push notification system",
          "Performance optimizations",
          "Dark mode support",
          "Accessibility improvements"
        ],
        milestones: [
          { phase: "UI/UX Design", progress: 100, dueDate: "2023-12-15", status: "Completed" },
          { phase: "Frontend Development", progress: 80, dueDate: "2024-01-31", status: "In Progress" },
          { phase: "Backend Integration", progress: 60, dueDate: "2024-02-15", status: "In Progress" },
          { phase: "Testing", progress: 0, dueDate: "2024-02-25", status: "Not Started" },
          { phase: "App Store Release", progress: 0, dueDate: "2024-02-28", status: "Not Started" }
        ],
        risks: [
          { risk: "App store approval delays", severity: "Medium", mitigation: "Early submission and compliance review" }
        ],
        techStack: ["React Native", "TypeScript", "Firebase", "AWS"],
        githubUrl: "https://github.com/happyfox/mobile-app"
      }
    };
    return projects[projectId as keyof typeof projects] || projects["1"];
  };

  const project = getProjectData(id || "1");

  // Function to get tasks for each milestone
  const getMilestoneTasks = (milestoneIndex: number) => {
    const tasksByMilestone = [
      // Research & Planning tasks
      [
        { name: "Market research and competitor analysis", completed: true, assignee: "Sarah Chen" },
        { name: "Define technical requirements", completed: true, assignee: "David Kim" },
        { name: "Create project roadmap", completed: true, assignee: "Sarah Chen" },
        { name: "Resource planning and team allocation", completed: true, assignee: "Mike Johnson" }
      ],
      // Core Development tasks
      [
        { name: "Set up development environment", completed: true, assignee: "David Kim" },
        { name: "Database schema design", completed: true, assignee: "Lisa Wang" },
        { name: "API endpoint development", completed: true, inProgress: false, assignee: "David Kim" },
        { name: "Core routing logic implementation", completed: false, inProgress: true, assignee: "Lisa Wang" },
        { name: "User interface components", completed: false, inProgress: true, assignee: "Mike Johnson" }
      ],
      // AI Integration tasks
      [
        { name: "AI model training data preparation", completed: true, assignee: "Sarah Chen" },
        { name: "Machine learning pipeline setup", completed: false, inProgress: true, assignee: "David Kim" },
        { name: "Sentiment analysis integration", completed: false, inProgress: true, assignee: "Sarah Chen" },
        { name: "Performance optimization", completed: false, inProgress: false, assignee: "Lisa Wang" }
      ],
      // Testing & QA tasks
      [
        { name: "Unit test coverage", completed: false, inProgress: false, assignee: "Mike Johnson" },
        { name: "Integration testing", completed: false, inProgress: false, assignee: "Lisa Wang" },
        { name: "User acceptance testing", completed: false, inProgress: false, assignee: "Sarah Chen" },
        { name: "Performance testing", completed: false, inProgress: false, assignee: "David Kim" }
      ],
      // Deployment tasks
      [
        { name: "Production environment setup", completed: false, inProgress: false, assignee: "David Kim" },
        { name: "CI/CD pipeline configuration", completed: false, inProgress: false, assignee: "Mike Johnson" },
        { name: "Monitoring and alerting setup", completed: false, inProgress: false, assignee: "Lisa Wang" },
        { name: "Go-live deployment", completed: false, inProgress: false, assignee: "Sarah Chen" }
      ]
    ];
    return tasksByMilestone[milestoneIndex] || [];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "On Track": return "bg-blue-100 text-blue-800";
      case "In Progress": return "bg-orange-100 text-orange-800";
      case "Completed": return "bg-green-100 text-green-800";
      case "Not Started": return "bg-gray-100 text-gray-800";
      case "At Risk": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "High": return "bg-red-100 text-red-800";
      case "Medium": return "bg-orange-100 text-orange-800";
      case "Low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed": return <CheckCircle className="h-4 w-4 text-green-500" />;
      case "In Progress": return <Clock className="h-4 w-4 text-orange-500" />;
      case "At Risk": return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default: return <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="h-6 w-6 text-[#ff5a00]" />
            <h1 className="text-3xl font-medium text-foreground">{project.name}</h1>
            <Badge className={getStatusColor(project.status)} variant="secondary">
              {project.status}
            </Badge>
          </div>
          <p className="text-muted-foreground mb-4">{project.description}</p>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Owner: {project.owner}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Started: {new Date(project.startDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span>{project.timeline}</span>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.open(project.githubUrl, '_blank')}
            >
              <Github className="h-4 w-4 mr-2" />
              View Repository
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Timeline & Milestones */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GitBranch className="h-5 w-5 text-[#ff5a00]" />
                  Project Timeline & Milestones
                </CardTitle>
                <CardDescription>
                  Track progress through project phases and key deliverables
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {/* Vertical Timeline Line */}
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gray-200"></div>
                  
                  <div className="space-y-8">
                    {project.milestones.map((milestone, index) => (
                      <div key={index} className="relative flex gap-6">
                        {/* Timeline Dot */}
                        <div className="relative z-10 flex items-center justify-center">
                          <div className={`w-12 h-12 rounded-full border-4 flex items-center justify-center ${
                            milestone.status === 'Completed' 
                              ? 'bg-green-500 border-green-200' 
                              : milestone.status === 'In Progress'
                              ? 'bg-orange-500 border-orange-200'
                              : 'bg-gray-300 border-gray-200'
                          }`}>
                            {getStatusIcon(milestone.status)}
                          </div>
                        </div>
                        
                        {/* Milestone Content */}
                        <div className="flex-1 pb-8">
                          <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h4 className="font-semibold text-foreground mb-1">{milestone.phase}</h4>
                                <p className="text-sm text-muted-foreground">
                                  Due: {new Date(milestone.dueDate).toLocaleDateString()}
                                </p>
                              </div>
                              <Badge className={getStatusColor(milestone.status)} variant="secondary">
                                {milestone.status}
                              </Badge>
                            </div>
                            
                            {/* Tasks for each milestone */}
                            <div className="space-y-2">
                              <h5 className="text-sm font-medium text-foreground mb-2">Key Tasks:</h5>
                              <div className="grid gap-2">
                                {getMilestoneTasks(index).map((task, taskIndex) => (
                                  <div key={taskIndex} className="flex items-center gap-3 text-sm">
                                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${
                                      task.completed ? 'bg-green-500' : 
                                      task.inProgress ? 'bg-orange-500' : 'bg-gray-300'
                                    }`}></div>
                                    <span className={`${
                                      task.completed ? 'text-muted-foreground line-through' : 'text-foreground'
                                    }`}>
                                      {task.name}
                                    </span>
                                    {task.assignee && (
                                      <span className="text-xs text-muted-foreground ml-auto">
                                        {task.assignee}
                                      </span>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <Card>
              <CardHeader>
                <CardTitle>Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-[#ff5a00] rounded-full flex-shrink-0"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Risk Assessment */}
            <Card>
              <CardHeader>
                <CardTitle>Risk Assessment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {project.risks.map((risk, index) => (
                  <div key={index} className="border rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium flex-1">{risk.risk}</h4>
                      <Badge className={getSeverityColor(risk.severity)} variant="secondary">
                        {risk.severity} Risk
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-600">
                      <strong>Mitigation:</strong> {risk.mitigation}
                    </p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <Card>
              <CardHeader>
                <CardTitle>Project Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Type</span>
                  <Badge variant="outline">{project.type}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Priority</span>
                  <Badge variant="outline" className="text-red-600 border-red-200">
                    {project.priority}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Budget</span>
                  <span className="font-medium">{project.budget}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Team Size</span>
                  <span className="font-medium">{project.team.length} members</span>
                </div>
              </CardContent>
            </Card>

            {/* Team */}
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {project.team.map((member, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#ff5a00] rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {member.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm">{member}</span>
                    {member === project.owner && (
                      <Badge variant="outline" className="text-xs ml-auto">Owner</Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Tech Stack */}
            <Card>
              <CardHeader>
                <CardTitle>Technology Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetails;