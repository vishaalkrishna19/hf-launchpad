import { useParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Wrench, User, Calendar, Target, GitBranch, CheckCircle, Clock, AlertTriangle, Github } from "lucide-react";

const ProjectDetails = () => {
  const { id } = useParams();

  // Enhanced project data with milestones and tasks
  const project = {
    id: id || "1",
    name: id === "1" ? "Zero Q" : "Mobile App Enhancement",
    description: id === "1" ? 
      "Zero-queue customer service solution with intelligent routing" :
      "Enhanced mobile experience with new UI components",
    owner: id === "1" ? "Sarah Chen" : "Mike Johnson",
    progress: id === "1" ? 85 : 75,
    status: "On Track",
    features: id === "1" ? [
      "Real-time queue management",
      "AI-powered customer routing",
      "Performance analytics",
      "Multi-channel support"
    ] : [
      "Redesigned user interface", 
      "Offline mode capabilities",
      "Push notifications",
      "Performance optimizations"
    ],
    timeline: id === "1" ? "Due Feb 15, 2024" : "Due Feb 28, 2024",
    team: ["Sarah Chen", "Mike Johnson", "Lisa Wang"],
    githubUrl: `https://github.com/happyfox/project-${id}`,
    milestones: id === "1" ? [
      { phase: "Research & Planning", progress: 100, dueDate: "2023-11-30", status: "Completed" },
      { phase: "Core Development", progress: 90, dueDate: "2024-01-15", status: "In Progress" },
      { phase: "AI Integration", progress: 70, dueDate: "2024-01-30", status: "In Progress" },
      { phase: "Testing & QA", progress: 0, dueDate: "2024-02-10", status: "Not Started" },
      { phase: "Deployment", progress: 0, dueDate: "2024-02-15", status: "Not Started" }
    ] : [
      { phase: "UI/UX Design", progress: 100, dueDate: "2023-12-15", status: "Completed" },
      { phase: "Frontend Development", progress: 80, dueDate: "2024-01-31", status: "In Progress" },
      { phase: "Backend Integration", progress: 60, dueDate: "2024-02-15", status: "In Progress" },
      { phase: "Testing", progress: 0, dueDate: "2024-02-25", status: "Not Started" },
      { phase: "App Store Release", progress: 0, dueDate: "2024-02-28", status: "Not Started" }
    ]
  };

  // Function to get tasks for each milestone
  const getMilestoneTasks = (milestoneIndex: number) => {
    const tasksByProject = {
      "1": [ // Zero Q tasks
        [
          { name: "Market research and competitor analysis", completed: true, assignee: "Sarah Chen" },
          { name: "Define technical requirements", completed: true, assignee: "Mike Johnson" },
          { name: "Create project roadmap", completed: true, assignee: "Sarah Chen" },
          { name: "Resource planning and team allocation", completed: true, assignee: "Lisa Wang" }
        ],
        [
          { name: "Set up development environment", completed: true, assignee: "Mike Johnson" },
          { name: "Database schema design", completed: true, assignee: "Lisa Wang" },
          { name: "API endpoint development", completed: true, assignee: "Mike Johnson" },
          { name: "Core routing logic implementation", completed: false, inProgress: true, assignee: "Lisa Wang" },
          { name: "User interface components", completed: false, inProgress: true, assignee: "Sarah Chen" }
        ],
        [
          { name: "AI model training data preparation", completed: true, assignee: "Sarah Chen" },
          { name: "Machine learning pipeline setup", completed: false, inProgress: true, assignee: "Mike Johnson" },
          { name: "Sentiment analysis integration", completed: false, inProgress: true, assignee: "Sarah Chen" },
          { name: "Performance optimization", completed: false, inProgress: false, assignee: "Lisa Wang" }
        ],
        [
          { name: "Unit test coverage", completed: false, inProgress: false, assignee: "Mike Johnson" },
          { name: "Integration testing", completed: false, inProgress: false, assignee: "Lisa Wang" },
          { name: "User acceptance testing", completed: false, inProgress: false, assignee: "Sarah Chen" }
        ],
        [
          { name: "Production environment setup", completed: false, inProgress: false, assignee: "Mike Johnson" },
          { name: "CI/CD pipeline configuration", completed: false, inProgress: false, assignee: "Lisa Wang" },
          { name: "Go-live deployment", completed: false, inProgress: false, assignee: "Sarah Chen" }
        ]
      ],
      "2": [ // Mobile App Enhancement tasks
        [
          { name: "User experience research", completed: true, assignee: "Mike Johnson" },
          { name: "Design system creation", completed: true, assignee: "Sarah Chen" },
          { name: "Wireframes and mockups", completed: true, assignee: "Mike Johnson" },
          { name: "Design approval process", completed: true, assignee: "Lisa Wang" }
        ],
        [
          { name: "Component library setup", completed: true, assignee: "Sarah Chen" },
          { name: "Navigation implementation", completed: true, assignee: "Mike Johnson" },
          { name: "Screen layouts development", completed: false, inProgress: true, assignee: "Sarah Chen" },
          { name: "Interactive elements", completed: false, inProgress: true, assignee: "Mike Johnson" }
        ],
        [
          { name: "API integration layer", completed: true, assignee: "Lisa Wang" },
          { name: "Data synchronization", completed: false, inProgress: true, assignee: "Lisa Wang" },
          { name: "Offline data handling", completed: false, inProgress: true, assignee: "Mike Johnson" },
          { name: "Push notification setup", completed: false, inProgress: false, assignee: "Sarah Chen" }
        ],
        [
          { name: "Device testing", completed: false, inProgress: false, assignee: "Mike Johnson" },
          { name: "Performance testing", completed: false, inProgress: false, assignee: "Lisa Wang" },
          { name: "User acceptance testing", completed: false, inProgress: false, assignee: "Sarah Chen" }
        ],
        [
          { name: "App store preparation", completed: false, inProgress: false, assignee: "Mike Johnson" },
          { name: "Release candidate build", completed: false, inProgress: false, assignee: "Lisa Wang" },
          { name: "Store submission", completed: false, inProgress: false, assignee: "Sarah Chen" }
        ]
      ]
    };
    return tasksByProject[project.id as keyof typeof tasksByProject]?.[milestoneIndex] || [];
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "On Track": return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200";
      case "In Progress": return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200";
      case "Completed": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200";
      case "Not Started": return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
      case "At Risk": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completed": return <CheckCircle className="h-4 w-4 text-white" />;
      case "In Progress": return <Clock className="h-4 w-4 text-white" />;
      case "At Risk": return <AlertTriangle className="h-4 w-4 text-white" />;
      default: return <div className="w-4 h-4 border-2 border-white rounded-full" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="h-6 w-6 text-[#ff5a00]" />
            <h1 className="text-3xl font-medium text-foreground">{project.name}</h1>
            <Badge variant="secondary" className="bg-blue-100 text-blue-800">{project.status}</Badge>
          </div>
          <p className="text-muted-foreground mb-4">{project.description}</p>
          
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Owner: {project.owner}</span>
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
              Repository
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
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
                  <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-border"></div>
                  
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
                          <div className="bg-muted/30 rounded-lg p-4">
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

            {/* Key Features */}
            <Card>
              <CardHeader>
                <CardTitle>Key Features</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {project.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-[#ff5a00] rounded-full"></div>
                      <span className="text-foreground">{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Team</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {project.team.map((member, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#ff5a00] rounded-full flex items-center justify-center text-white text-sm">
                      {member.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="text-sm">{member}</span>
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

export default ProjectDetails;