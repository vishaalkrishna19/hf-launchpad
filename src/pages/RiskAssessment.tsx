import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  AlertTriangle, 
  TrendingUp, 
  Shield, 
  Clock, 
  Users, 
  BarChart3,
  Calculator,
  Grid3X3,
  FileText,
  History
} from "lucide-react";

export default function RiskAssessment() {
  const riskProjects = [
    { name: "Core Backend Update", risk: 85, level: "High", impact: "Critical", probability: "Medium" },
    { name: "Mobile App Redesign", risk: 65, level: "Medium", impact: "High", probability: "Low" },
    { name: "Payment Gateway Integration", risk: 92, level: "Critical", impact: "Critical", probability: "High" },
    { name: "User Dashboard Refresh", risk: 35, level: "Low", impact: "Medium", probability: "Low" },
  ];

  const mitigationPlans = [
    { title: "Technical Complexity Assessment", status: "Active", projects: 12 },
    { title: "Security Risk Mitigation", status: "In Review", projects: 8 },
    { title: "Timeline Risk Management", status: "Completed", projects: 25 },
    { title: "Resource Allocation Plan", status: "Draft", projects: 5 },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-6 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-2">
            Risk Assessment Center
          </h1>
          <p className="text-muted-foreground">
            Assess, monitor, and mitigate project risks across your organization.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-card border border-border hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">High Risk Projects</p>
                  <div className="text-2xl font-bold text-destructive">8</div>
                </div>
                <div className="p-3 rounded-xl bg-red-500/10">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Risk Score Avg</p>
                  <div className="text-2xl font-bold text-foreground">64</div>
                </div>
                <div className="p-3 rounded-xl bg-orange-500/10">
                  <TrendingUp className="h-5 w-5 text-orange-500" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Mitigation Plans</p>
                  <div className="text-2xl font-bold text-foreground">15</div>
                </div>
                <div className="p-3 rounded-xl bg-green-500/10">
                  <Shield className="h-5 w-5 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border border-border hover:shadow-md transition-all duration-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Overdue Reviews</p>
                  <div className="text-2xl font-bold text-warning">3</div>
                </div>
                <div className="p-3 rounded-xl bg-yellow-500/10">
                  <Clock className="h-5 w-5 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="calculator" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="calculator" className="flex items-center gap-2">
              <Calculator className="h-4 w-4" />
              Risk Calculator
            </TabsTrigger>
            <TabsTrigger value="matrix" className="flex items-center gap-2">
              <Grid3X3 className="h-4 w-4" />
              Risk Matrix
            </TabsTrigger>
            <TabsTrigger value="mitigation" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Mitigation Plans
            </TabsTrigger>
            <TabsTrigger value="history" className="flex items-center gap-2">
              <History className="h-4 w-4" />
              Historical Analysis
            </TabsTrigger>
          </TabsList>

          <TabsContent value="calculator" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    Interactive Risk Calculator
                  </CardTitle>
                  <CardDescription>
                    Assess project risk scores based on multiple factors
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Customer Impact</label>
                      <div className="flex items-center gap-4">
                        <Progress value={75} className="flex-1" />
                        <span className="text-sm text-muted-foreground w-12">High</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Technical Complexity</label>
                      <div className="flex items-center gap-4">
                        <Progress value={60} className="flex-1" />
                        <span className="text-sm text-muted-foreground w-12">Medium</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-2 block">Timeline Pressure</label>
                      <div className="flex items-center gap-4">
                        <Progress value={85} className="flex-1" />
                        <span className="text-sm text-muted-foreground w-12">High</span>
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Overall Risk Score</span>
                        <Badge variant="outline" className="border-orange-500 text-orange-500">
                          73/100
                        </Badge>
                      </div>
                      <Progress value={73} className="h-3" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle>Current Project Risks</CardTitle>
                  <CardDescription>
                    Projects requiring immediate attention
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {riskProjects.map((project, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-medium">{project.name}</h4>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                project.level === 'Critical' ? 'border-red-500 text-red-500' :
                                project.level === 'High' ? 'border-orange-500 text-orange-500' :
                                project.level === 'Medium' ? 'border-yellow-500 text-yellow-500' :
                                'border-green-500 text-green-500'
                              }`}
                            >
                              {project.level}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {project.impact} Impact • {project.probability} Probability
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg">{project.risk}</div>
                          <div className="text-xs text-muted-foreground">Risk Score</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="matrix" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Grid3X3 className="h-5 w-5" />
                  Risk Matrix Dashboard
                </CardTitle>
                <CardDescription>
                  Visual heat map showing all active projects plotted by probability vs impact
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-5 gap-2 p-4 bg-muted/20 rounded-lg">
                  {[...Array(25)].map((_, i) => {
                    const isHigh = i > 19 || (i > 14 && i % 5 > 3);
                    const isMedium = !isHigh && (i > 9 || (i > 4 && i % 5 > 2));
                    return (
                      <div 
                        key={i} 
                        className={`aspect-square rounded border-2 ${
                          isHigh ? 'bg-red-100 border-red-300' :
                          isMedium ? 'bg-yellow-100 border-yellow-300' :
                          'bg-green-100 border-green-300'
                        }`}
                      />
                    );
                  })}
                </div>
                <div className="flex justify-between items-center mt-4 text-sm text-muted-foreground">
                  <span>Low Impact → High Impact</span>
                  <span>Low Probability ↑ High Probability</span>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="mitigation" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Risk Mitigation Plans
                </CardTitle>
                <CardDescription>
                  Templates and tracking for risk reduction strategies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mitigationPlans.map((plan, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div>
                        <h4 className="font-medium">{plan.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {plan.projects} projects using this plan
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant="outline" 
                          className={`${
                            plan.status === 'Active' ? 'border-green-500 text-green-500' :
                            plan.status === 'Completed' ? 'border-blue-500 text-blue-500' :
                            plan.status === 'In Review' ? 'border-yellow-500 text-yellow-500' :
                            'border-gray-500 text-gray-500'
                          }`}
                        >
                          {plan.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          View Plan
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <History className="h-5 w-5" />
                  Historical Risk Analysis
                </CardTitle>
                <CardDescription>
                  Learn from past projects and their risk patterns
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <BarChart3 className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">Historical Data Visualization</h3>
                  <p className="text-muted-foreground mb-4">
                    Analyze trends and patterns from completed projects to improve future assessments.
                  </p>
                  <Button className="hf-button-primary">
                    Generate Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}