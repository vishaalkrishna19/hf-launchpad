import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Calendar } from "@/components/ui/calendar";
import { deploymentChecklist } from "@/data/mockData";
import { 
  ArrowLeft, 
  Rocket, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Play,
  Pause,
  RotateCcw,
  Activity,
  Server,
  Database,
  Shield
} from "lucide-react";

const DeploymentDashboard = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [deploymentStatus, setDeploymentStatus] = useState("ready"); // ready, deploying, success, failed

  const getChecklistIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="h-5 w-5 text-success" />;
      case "in-progress":
        return <Clock className="h-5 w-5 text-warning animate-pulse" />;
      default:
        return <AlertCircle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getChecklistColor = (status: string) => {
    switch (status) {
      case "completed":
        return "text-success";
      case "in-progress":
        return "text-warning";
      default:
        return "text-muted-foreground";
    }
  };

  const completedItems = deploymentChecklist.filter(item => item.status === "completed").length;
  const totalItems = deploymentChecklist.length;
  const progressPercentage = (completedItems / totalItems) * 100;

  const handleDeploy = () => {
    setDeploymentStatus("deploying");
    // Simulate deployment process
    setTimeout(() => {
      setDeploymentStatus("success");
    }, 3000);
  };

  const statusCards = [
    {
      title: "Code Status",
      status: "Healthy",
      icon: <Activity className="h-5 w-5 text-success" />,
      color: "success",
      description: "Latest commit: abc123f"
    },
    {
      title: "Tests",
      status: "Passing",
      icon: <CheckCircle className="h-5 w-5 text-success" />,
      color: "success",
      description: "98% coverage"
    },
    {
      title: "Security Scans",
      status: "In Progress",
      icon: <Shield className="h-5 w-5 text-warning" />,
      color: "warning",
      description: "2 of 3 scans complete"
    },
    {
      title: "Infrastructure",
      status: "Ready",
      icon: <Server className="h-5 w-5 text-success" />,
      color: "success",
      description: "All systems operational"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
     
      <main className="container mx-auto px-4 py-8 animate-fade-in">

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-3 space-y-6">
              {/* Deployment Status */}
              <Card className="shadow-elevated">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <Rocket className="h-6 w-6 text-primary" />
                        User Authentication Update
                      </CardTitle>
                      <CardDescription>
                        Ready for deployment to production environment
                      </CardDescription>
                    </div>
                    <Badge 
                      variant="outline"
                      className={`text-${deploymentStatus === "ready" ? "success" : deploymentStatus === "deploying" ? "warning" : "primary"} border-${deploymentStatus === "ready" ? "success" : deploymentStatus === "deploying" ? "warning" : "primary"}`}
                    >
                      {deploymentStatus === "ready" && "Ready to Deploy"}
                      {deploymentStatus === "deploying" && "Deploying..."}
                      {deploymentStatus === "success" && "Deployed Successfully"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {deploymentStatus === "deploying" && (
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Deployment Progress</span>
                        <span className="text-sm text-muted-foreground">45%</span>
                      </div>
                      <Progress value={45} className="h-2" />
                      <p className="text-sm text-muted-foreground mt-2">
                        Building and deploying to production servers...
                      </p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    {deploymentStatus === "ready" && (
                      <Button onClick={handleDeploy} className="hf-button-primary">
                        <Play className="h-4 w-4 mr-2" />
                        Deploy Now
                      </Button>
                    )}
                    {deploymentStatus === "deploying" && (
                      <Button variant="outline" disabled>
                        <Pause className="h-4 w-4 mr-2" />
                        Pause Deployment
                      </Button>
                    )}
                    {deploymentStatus === "success" && (
                      <Button onClick={() => navigate("/dashboard")} className="hf-button-primary">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        View in Dashboard
                      </Button>
                    )}
                    <Button variant="outline">
                      <RotateCcw className="h-4 w-4 mr-2" />
                      Rollback Plan
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* System Status */}
              <Card className="shadow-elevated">
                <CardHeader>
                  <CardTitle>System Status</CardTitle>
                  <CardDescription>
                    Real-time status of all deployment components
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {statusCards.map((card, index) => (
                      <div 
                        key={card.title}
                        className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/30 transition-colors animate-slide-in"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className="flex-shrink-0">
                          {card.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className="font-medium">{card.title}</h4>
                            <Badge 
                              variant="outline"
                              className={`text-${card.color} border-${card.color}`}
                            >
                              {card.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Deployment Checklist */}
              <Card className="shadow-elevated">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Deployment Checklist</CardTitle>
                      <CardDescription>
                        Pre-deployment verification steps
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">
                        {completedItems}/{totalItems}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {Math.round(progressPercentage)}% Complete
                      </div>
                    </div>
                  </div>
                  <Progress value={progressPercentage} className="mt-4" />
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {deploymentChecklist.map((item) => (
                      <div 
                        key={item.id}
                        className="flex items-center gap-4 p-3 border rounded-lg hover:bg-muted/30 transition-colors"
                      >
                        <div className="flex-shrink-0">
                          {getChecklistIcon(item.status)}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <h4 className={`font-medium ${getChecklistColor(item.status)}`}>
                              {item.title}
                            </h4>
                            <div className="flex items-center gap-2">
                              {item.required && (
                                <Badge variant="outline" className="text-xs">
                                  Required
                                </Badge>
                              )}
                              <Badge 
                                variant="outline"
                                className={`text-xs text-${item.status === "completed" ? "success" : item.status === "in-progress" ? "warning" : "muted-foreground"} border-${item.status === "completed" ? "success" : item.status === "in-progress" ? "warning" : "muted-foreground"}`}
                              >
                                {item.status === "completed" ? "Done" : 
                                 item.status === "in-progress" ? "In Progress" : "Pending"}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Deployment Schedule */}
              <Card className="max-w-xs">
                <CardHeader>
                  <CardTitle className="text-lg">Schedule</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      className="rounded-md w-full mr-8 max-w-[18rem]"
                    />
                  </div>
                  <div className="mt-4 text-sm">
                    <div className="font-medium mb-2">Upcoming Deployments</div>
                    <div className="space-y-2">
                      <div className="p-2 bg-muted/30 rounded">
                        <div className="font-medium">Frontend Update</div>
                        <div className="text-muted-foreground">Tomorrow, 2:00 PM</div>
                      </div>
                      <div className="p-2 bg-muted/30 rounded">
                        <div className="font-medium">API Changes</div>
                        <div className="text-muted-foreground">Friday, 10:00 AM</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Environment Info */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Environment</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Target</span>
                      <span className="font-medium">Production</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Branch</span>
                      <span className="font-medium">main</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Version</span>
                      <span className="font-medium">v2.1.0</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Servers</span>
                      <span className="font-medium">3 nodes</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Activity */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full" />
                      <span>Tests passed (2m ago)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-warning rounded-full animate-pulse" />
                      <span>Security scan running</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-success rounded-full" />
                      <span>Code review approved</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DeploymentDashboard;