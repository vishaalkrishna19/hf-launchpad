import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, 
  CheckCircle, 
  Clock, 
  FileText, 
  Eye, 
  Download,
  BookOpen,
  AlertCircle,
  Users,
  Calendar
} from "lucide-react";

export default function Compliance() {
  const complianceStats = [
    { title: "SOX Compliance", progress: 85, status: "In Progress", color: "bg-blue-500" },
    { title: "GDPR Compliance", progress: 95, status: "Compliant", color: "bg-green-500" },
    { title: "HIPAA Compliance", progress: 70, status: "Needs Review", color: "bg-yellow-500" },
    { title: "ISO 27001", progress: 60, status: "In Progress", color: "bg-purple-500" },
  ];

  const auditTrail = [
    { 
      action: "Security Review Completed", 
      user: "John Smith", 
      timestamp: "2024-01-15 14:30", 
      project: "Core Backend Update",
      type: "approval"
    },
    { 
      action: "Compliance Document Updated", 
      user: "Sarah Wilson", 
      timestamp: "2024-01-15 13:45", 
      project: "User Dashboard",
      type: "document"
    },
    { 
      action: "Risk Assessment Approved", 
      user: "Mike Johnson", 
      timestamp: "2024-01-15 12:15", 
      project: "Payment Gateway",
      type: "assessment"
    },
    { 
      action: "Policy Violation Detected", 
      user: "System", 
      timestamp: "2024-01-15 11:30", 
      project: "Mobile App Update",
      type: "violation"
    },
  ];

  const reports = [
    { name: "Q4 2023 SOX Compliance Report", date: "2023-12-31", size: "2.4 MB", type: "PDF" },
    { name: "GDPR Data Processing Audit", date: "2024-01-10", size: "1.8 MB", type: "PDF" },
    { name: "Security Assessment Summary", date: "2024-01-08", size: "3.1 MB", type: "PDF" },
    { name: "Risk Management Annual Report", date: "2023-12-20", size: "4.2 MB", type: "PDF" },
  ];

  const policies = [
    { title: "Data Privacy Policy", version: "v2.1", lastUpdated: "2024-01-10", status: "Current" },
    { title: "Security Guidelines", version: "v1.8", lastUpdated: "2023-12-15", status: "Review Due" },
    { title: "Change Management Process", version: "v3.0", lastUpdated: "2024-01-05", status: "Current" },
    { title: "Incident Response Plan", version: "v2.3", lastUpdated: "2023-11-30", status: "Review Due" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-6 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-2">
            Compliance Management
          </h1>
          <p className="text-muted-foreground">
            Monitor regulatory compliance, audit trails, and governance standards across your organization.
          </p>
        </div>

        {/* Compliance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {complianceStats.map((stat, index) => (
            <Card key={index} className="bg-card border border-border hover:shadow-md transition-all duration-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl ${stat.color}/10`}>
                    <Shield className={`h-5 w-5 text-white`} style={{ color: stat.color.replace('bg-', '').replace('-500', '') }} />
                  </div>
                  <Badge 
                    variant="outline" 
                    className={`text-xs ${
                      stat.status === 'Compliant' ? 'border-green-500 text-green-500' :
                      stat.status === 'In Progress' ? 'border-blue-500 text-blue-500' :
                      'border-yellow-500 text-yellow-500'
                    }`}
                  >
                    {stat.status}
                  </Badge>
                </div>
                <h3 className="font-semibold text-foreground mb-2">{stat.title}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium">{stat.progress}%</span>
                  </div>
                  <Progress value={stat.progress} className="h-2" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="checklist" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="checklist" className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Regulatory Checklist
            </TabsTrigger>
            <TabsTrigger value="audit" className="flex items-center gap-2">
              <Eye className="h-4 w-4" />
              Audit Trail
            </TabsTrigger>
            <TabsTrigger value="reports" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Compliance Reports
            </TabsTrigger>
            <TabsTrigger value="policies" className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              Policy Library
            </TabsTrigger>
          </TabsList>

          <TabsContent value="checklist" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5" />
                    Regulatory Checklist Hub
                  </CardTitle>
                  <CardDescription>
                    Industry-specific compliance requirements and status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {complianceStats.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div className={`w-3 h-3 rounded-full ${
                            item.progress >= 90 ? 'bg-green-500' :
                            item.progress >= 70 ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`} />
                          <div>
                            <h4 className="font-medium">{item.title}</h4>
                            <p className="text-sm text-muted-foreground">
                              {item.progress >= 90 ? 'Fully compliant' :
                               item.progress >= 70 ? 'Minor issues to resolve' :
                               'Requires immediate attention'}
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-md">
                <CardHeader>
                  <CardTitle>Compliance Calendar</CardTitle>
                  <CardDescription>
                    Upcoming deadlines and review dates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 rounded">
                      <Calendar className="h-5 w-5 text-red-500" />
                      <div>
                        <h4 className="font-medium text-red-700 dark:text-red-400">SOX Review Due</h4>
                        <p className="text-sm text-red-600 dark:text-red-300">January 31, 2024</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 rounded">
                      <Calendar className="h-5 w-5 text-yellow-500" />
                      <div>
                        <h4 className="font-medium text-yellow-700 dark:text-yellow-400">HIPAA Assessment</h4>
                        <p className="text-sm text-yellow-600 dark:text-yellow-300">February 15, 2024</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 rounded">
                      <Calendar className="h-5 w-5 text-blue-500" />
                      <div>
                        <h4 className="font-medium text-blue-700 dark:text-blue-400">GDPR Annual Review</h4>
                        <p className="text-sm text-blue-600 dark:text-blue-300">March 1, 2024</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="audit" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  Audit Trail Viewer
                </CardTitle>
                <CardDescription>
                  Complete chronological history of all decisions and actions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {auditTrail.map((entry, index) => (
                    <div key={index} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className={`p-2 rounded-full ${
                        entry.type === 'approval' ? 'bg-green-100 dark:bg-green-900/20' :
                        entry.type === 'document' ? 'bg-blue-100 dark:bg-blue-900/20' :
                        entry.type === 'assessment' ? 'bg-purple-100 dark:bg-purple-900/20' :
                        'bg-red-100 dark:bg-red-900/20'
                      }`}>
                        {entry.type === 'approval' ? <CheckCircle className="h-4 w-4 text-green-600" /> :
                         entry.type === 'document' ? <FileText className="h-4 w-4 text-blue-600" /> :
                         entry.type === 'assessment' ? <Shield className="h-4 w-4 text-purple-600" /> :
                         <AlertCircle className="h-4 w-4 text-red-600" />}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{entry.action}</h4>
                        <p className="text-sm text-muted-foreground">
                          {entry.project} • by {entry.user} • {entry.timestamp}
                        </p>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Eye className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Compliance Reports
                </CardTitle>
                <CardDescription>
                  Generate and download regulatory reports for external audits
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {reports.map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded bg-red-100 dark:bg-red-900/20">
                          <FileText className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{report.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {report.date} • {report.size} • {report.type}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="h-4 w-4 mr-1" />
                          Download
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t">
                  <Button className="hf-button-primary">
                    Generate New Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="policies" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Policy Library
                </CardTitle>
                <CardDescription>
                  Repository of company policies and governance standards
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {policies.map((policy, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div>
                        <h4 className="font-medium">{policy.title}</h4>
                        <p className="text-sm text-muted-foreground">
                          {policy.version} • Last updated: {policy.lastUpdated}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant="outline" 
                          className={`${
                            policy.status === 'Current' ? 'border-green-500 text-green-500' :
                            'border-yellow-500 text-yellow-500'
                          }`}
                        >
                          {policy.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          View Policy
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}