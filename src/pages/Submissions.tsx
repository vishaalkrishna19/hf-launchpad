import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Clock, 
  CheckCircle, 
  XCircle, 
  Rocket, 
  Eye, 
  Edit, 
  Search, 
  Filter,
  Calendar,
  User,
  FileText,
  AlertCircle,
  TrendingUp,
  Archive
} from "lucide-react";

const Submissions = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const navigate = useNavigate();

  // Mock data for pending submissions
  const pendingSubmissions = [
    {
      id: 1,
      title: "Voice-to-Text Integration",
      type: "Feature Release",
      submitter: "John Doe",
      submitDate: "2024-01-12",
      status: "Pending Review",
      priority: "High",
      description: "Integrate voice recognition for ticket creation and notes",
      reviewer: "Sarah Chen",
      estimatedReview: "2024-01-15"
    },
    {
      id: 2,
      title: "Customer Sentiment Analysis",
      type: "New Product",
      submitter: "Amy Wilson",
      submitDate: "2024-01-10",
      status: "Technical Review",
      priority: "Medium",
      description: "AI-powered sentiment analysis for customer interactions",
      reviewer: "Mike Johnson",
      estimatedReview: "2024-01-18"
    },
  
  ];

  // Mock data for previous submissions
  const previousSubmissions = [
    {
      id: 5,
      title: "Zero Q Platform",
      type: "New Product",
      submitter: "Sarah Chen",
      submitDate: "2023-11-15",
      status: "Deployed",
      priority: "High",
      description: "Zero-queue customer service solution",
      completedDate: "2024-01-20",
      deploymentVersion: "v1.0.0"
    },
    {
      id: 6,
      title: "Mobile App Enhancement",
      type: "Feature Release",
      submitter: "Mike Johnson",
      submitDate: "2023-12-01",
      status: "Approved",
      priority: "Medium",
      description: "Enhanced mobile UI and performance improvements",
      approvedDate: "2024-01-05"
    },
    {
      id: 7,
      title: "Legacy System Migration", 
      type: "Infrastructure",
      submitter: "Tom Wilson",
      submitDate: "2023-10-20",
      status: "Deployed",
      priority: "Critical",
      description: "Migrate from legacy database to new infrastructure",
      completedDate: "2023-12-15",
      deploymentVersion: "v2.1.0"
    },
    {
      id: 8,
      title: "Social Media Integration",
      type: "Integration",
      submitter: "Lisa Wang",
      submitDate: "2023-11-08",
      status: "Dropped",
      priority: "Low",
      description: "Integration with social media platforms for customer support",
      droppedDate: "2023-12-20",
      droppedReason: "Resource constraints and changing priorities"
    },
    {
      id: 9,
      title: "Advanced Search Filters",
      type: "Feature Release",
      submitter: "David Kim",
      submitDate: "2023-09-15",
      status: "Deployed",
      priority: "Medium",
      description: "Enhanced search capabilities with advanced filtering",
      completedDate: "2023-11-30",
      deploymentVersion: "v1.8.2"
    },
    {
      id: 10,
      title: "Chatbot Intelligence Update",
      type: "Feature Release", 
      submitter: "Amy Wilson",
      submitDate: "2023-12-10",
      status: "Rejected",
      priority: "Low",
      description: "Upgrade chatbot with advanced AI capabilities",
      rejectedDate: "2024-01-02",
      rejectedReason: "Insufficient business justification"
    }
  ];

  const allSubmissions = [...pendingSubmissions, ...previousSubmissions];

  const filteredSubmissions = allSubmissions.filter((submission) => {
    const matchesSearch = 
      submission.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.submitter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      submission.type.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || submission.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Pending Review": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Technical Review": return "bg-blue-100 text-blue-800 border-blue-200";
      case "Business Review": return "bg-purple-100 text-purple-800 border-purple-200";
      case "Security Review": return "bg-orange-100 text-orange-800 border-orange-200";
      case "Approved": return "bg-green-100 text-green-800 border-green-200";
      case "Deployed": return "bg-emerald-100 text-emerald-800 border-emerald-200";
      case "Rejected": return "bg-red-100 text-red-800 border-red-200";
      case "Dropped": return "bg-gray-100 text-gray-800 border-gray-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Pending Review":
      case "Technical Review":
      case "Business Review":
      case "Security Review":
        return <Clock className="h-3 w-3" />;
      case "Approved":
      case "Deployed":
        return <CheckCircle className="h-3 w-3" />;
      case "Rejected":
      case "Dropped":
        return <XCircle className="h-3 w-3" />;
      default:
        return <FileText className="h-3 w-3" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "Critical": return "bg-red-100 text-red-800 border-red-200";
      case "High": return "bg-orange-100 text-orange-800 border-orange-200";
      case "Medium": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "Low": return "bg-green-100 text-green-800 border-green-200";
      default: return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const isPending = (status: string) => {
    return ["Pending Review", "Technical Review", "Business Review", "Security Review"].includes(status);
  };

  const pendingItems = filteredSubmissions.filter(item => isPending(item.status));
  const previousItems = filteredSubmissions.filter(item => !isPending(item.status));

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-2">My Submissions</h1>
          <p className="text-muted-foreground">
            Track the status of your submitted ideas and projects
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-8 gap-4">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                    placeholder="Search submissions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                />
            </div>
            <div className="w-full sm:w-48">
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                    <SelectTrigger className="w-full">
                        <Filter className="h-4 w-4 mr-2" />
                        <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">All Statuses</SelectItem>
                        <SelectItem value="Pending Review">Pending Review</SelectItem>
                        <SelectItem value="Technical Review">Technical Review</SelectItem>
                        <SelectItem value="Business Review">Business Review</SelectItem>
                        <SelectItem value="Security Review">Security Review</SelectItem>
                        <SelectItem value="Approved">Approved</SelectItem>
                        <SelectItem value="Deployed">Deployed</SelectItem>
                        <SelectItem value="Rejected">Rejected</SelectItem>
                        <SelectItem value="Dropped">Dropped</SelectItem>
                    </SelectContent>
                </Select>
            </div>
        </div>

        {/* Pending Submissions Section */}
        <div className="space-y-4 mb-12">
          <div className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-orange-600" />
            <h2 className="text-2xl font-semibold text-gray-900">Pending Review</h2>
            <Badge variant="secondary">{pendingItems.length} pending</Badge>
          </div>

          {pendingItems.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {pendingItems.map((submission) => (
                <Card key={submission.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="text-lg font-semibold">{submission.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {submission.type}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground line-clamp-2">{submission.description}</p>
                      </div>
                      <Badge className={getStatusColor(submission.status)} variant="secondary">
                        {getStatusIcon(submission.status)}
                        <span className="ml-1">{submission.status}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <User className="h-3 w-3" />
                          <span>{submission.submitter}</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>{new Date(submission.submitDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      <Badge className={getPriorityColor(submission.priority)} variant="outline">
                        {submission.priority}
                      </Badge>
                    </div>
                    
                    <div className="bg-blue-50 p-3 rounded-lg text-sm">
                      <div className="flex items-center gap-2 mb-1">
                        <TrendingUp className="h-3 w-3 text-blue-600" />
                        <span className="font-medium text-blue-800">Next Review</span>
                      </div>
                      <p className="text-blue-700">
                        {'reviewer' in submission ? submission.reviewer : 'Reviewer'} • Expected: {'estimatedReview' in submission ? new Date(submission.estimatedReview).toLocaleDateString() : 'TBD'}
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="flex-1"
                        onClick={() => navigate(`/submission-details/${submission.id}`)}
                      >
                        <Eye className="h-3 w-3 mr-2" />
                        View Details
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => navigate(`/edit-submission/${submission.id}`)}
                      >
                        <Edit className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No Pending Submissions</h3>
                <p className="text-muted-foreground mb-4">You don't have any submissions currently under review.</p>
                <Button 
                  onClick={() => navigate("/new-registration")}
                  className="bg-[#ff5a00] hover:bg-[#e54f00] text-white"
                >
                  Submit New Idea
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Previous Submissions Section */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Archive className="h-6 w-6 text-gray-600" />
            <h2 className="text-2xl font-semibold text-gray-900">Previous Submissions</h2>
            <Badge variant="secondary">{previousItems.length} completed</Badge>
          </div>

          {previousItems.length > 0 ? (
            <div className="space-y-4">
              {previousItems.map((submission) => (
                <Card key={submission.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold">{submission.title}</h3>
                          <Badge variant="outline" className="text-xs">
                            {submission.type}
                          </Badge>
                          <Badge className={getStatusColor(submission.status)} variant="secondary">
                            {getStatusIcon(submission.status)}
                            <span className="ml-1">{submission.status}</span>
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{submission.description}</p>
                        
                        <div className="flex items-center gap-6 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            <span>{submission.submitter}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            <span>Submitted: {new Date(submission.submitDate).toLocaleDateString()}</span>
                          </div>
                          {'completedDate' in submission && submission.completedDate && (
                            <div className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              <span>Completed: {new Date(submission.completedDate).toLocaleDateString()}</span>
                            </div>
                          )}
                          {'deploymentVersion' in submission && submission.deploymentVersion && (
                            <div className="flex items-center gap-1">
                              <Rocket className="h-3 w-3" />
                              <span>Version: {submission.deploymentVersion}</span>
                            </div>
                          )}
                        </div>

                        {/* Status-specific information */}
                        {submission.status === "Rejected" && 'rejectedReason' in submission && submission.rejectedReason && (
                          <div className="mt-3 bg-red-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <AlertCircle className="h-3 w-3 text-red-600" />
                              <span className="text-sm font-medium text-red-800">Rejection Reason</span>
                            </div>
                            <p className="text-sm text-red-700">{submission.rejectedReason}</p>
                          </div>
                        )}

                        {submission.status === "Dropped" && 'droppedReason' in submission && submission.droppedReason && (
                          <div className="mt-3 bg-gray-50 p-3 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <XCircle className="h-3 w-3 text-gray-600" />
                              <span className="text-sm font-medium text-gray-800">Dropped Reason</span>
                            </div>
                            <p className="text-sm text-gray-700">{submission.droppedReason}</p>
                          </div>
                        )}
                      </div>

                      <div className="flex items-center gap-2 ml-4">
                        <Badge className={getPriorityColor(submission.priority)} variant="outline">
                          {submission.priority}
                        </Badge>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => navigate(`/submission-details/${submission.id}`)}
                        >
                          <Eye className="h-3 w-3 mr-2" />
                          View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="text-center py-12">
              <CardContent>
                <Archive className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium text-foreground mb-2">No Previous Submissions</h3>
                <p className="text-muted-foreground">Your completed submissions will appear here.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Submissions;