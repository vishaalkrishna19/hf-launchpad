import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, FileText, Plus, Calendar, User, Eye } from "lucide-react";
import { useState } from "react";

const ApprovalWorkflow = () => {
  const [showReleaseNotesModal, setShowReleaseNotesModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [timeFilter, setTimeFilter] = useState("past-week");

  // Mock data for approved projects
  const approvedProjects = [
    {
      id: 1,
      name: "Mobile App Enhancement",
      owner: "Sarah Chen",
      completionDate: "2024-01-15",
      status: "Release Notes Added",
      type: "Feature",
      description: "Enhanced mobile experience with new UI components and improved performance"
    },
    {
      id: 2,
      name: "API Rate Limiting",
      owner: "Mike Johnson", 
      completionDate: "2024-01-10",
      status: "Needs Release Notes",
      type: "Integration",
      description: "Implemented rate limiting to improve API performance and stability"
    },
    {
      id: 3,
      name: "Two-Factor Authentication",
      owner: "Lisa Wang",
      completionDate: "2024-01-05",
      status: "Release Notes Added",
      type: "Feature",
      description: "Added 2FA security feature for enhanced account protection"
    },
    {
      id: 4,
      name: "Dashboard Performance Optimization",
      owner: "David Kim",
      completionDate: "2023-12-28",
      status: "Needs Release Notes",
      type: "Feature", 
      description: "Optimized dashboard loading times and query performance"
    },
    {
      id: 5,
      name: "Zero Q Platform",
      owner: "Sarah Chen",
      completionDate: "2024-01-20",
      status: "Release Notes Added", 
      type: "New Product",
      description: "Revolutionary zero-queue customer service platform"
    }
  ];

  // Mock data for pending approvals
  const pendingApprovals = [
    {
      id: 1,
      name: "Voice-to-Text Integration",
      submitter: "John Doe",
      submitDate: "2024-01-12",
      stage: "Technical Review",
      priority: "High",
      description: "Integrate voice recognition for ticket creation and notes",
      reviewers: ["Sarah Chen", "Mike Johnson"]
    },
    {
      id: 2,
      name: "Multi-language Support",
      submitter: "Maria Garcia",
      submitDate: "2024-01-08", 
      stage: "Business Review",
      priority: "Medium",
      description: "Add support for Spanish, French, and German languages",
      reviewers: ["Lisa Wang", "David Kim"]
    },
    {
      id: 3,
      name: "Advanced Search Filters",
      submitter: "Amy Wilson",
      submitDate: "2024-01-05",
      stage: "Security Review",
      priority: "Low",
      description: "Enhanced search capabilities with advanced filtering options",
      reviewers: ["Security Team"]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Release Notes Added": return "bg-green-100 text-green-800";
      case "Needs Release Notes": return "bg-orange-100 text-orange-800";
      case "Technical Review": return "bg-blue-100 text-blue-800";
      case "Business Review": return "bg-purple-100 text-purple-800";
      case "Security Review": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High": return "bg-red-100 text-red-800";
      case "Medium": return "bg-yellow-100 text-yellow-800";
      case "Low": return "bg-green-100 text-green-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const handleAddReleaseNotes = (project: any) => {
    setSelectedProject(project);
    setShowReleaseNotesModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-2">Approval Workflow</h1>
          <p className="text-muted-foreground">Manage project approvals and generate release notes</p>
        </div>

        {/* Approved Projects Section */}
        <div className="space-y-4 mb-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <h2 className="text-2xl font-semibold text-gray-900">Approved Projects</h2>
              <Badge variant="secondary">{approvedProjects.length} completed</Badge>
            </div>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-700">Time Period:</label>
              <select 
                value={timeFilter}
                onChange={(e) => setTimeFilter(e.target.value)}
                className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#ff5a00]"
              >
                <option value="past-week">Past Week</option>
                <option value="past-month">Past Month</option>
                <option value="past-quarter">Past Quarter</option>
                <option value="past-year">Past Year</option>
                <option value="all-time">All Time</option>
              </select>
            </div>
          </div>        <div className="bg-white rounded-lg border">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Project
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Owner
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Completion Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {approvedProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{project.name}</div>
                        <div className="text-sm text-gray-500 line-clamp-1">{project.description}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className=
                      {
                        project.type === 'New Product' ? 'border-purple-200 text-purple-600 rounded-md py-2' :
                        project.type === 'Feature' ? 'border-blue-200 text-blue-600 rounded-md py-1' :
                        'border-orange-200 text-orange-600 rounded-md py-1'
                      }>
                        {project.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {project.owner}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {new Date(project.completionDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <Badge className={`${getStatusColor(project.status)} rounded-md`} variant="secondary">
                        {project.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {project.status === "Needs Release Notes" ? (
                        <Button 
                          size="sm" 
                          onClick={() => handleAddReleaseNotes(project)}
                          className="bg-[#ff5a00] hover:bg-[#e54f00]"
                        >
                          <FileText className="h-3 w-3 mr-2" />
                          Add Release Notes
                        </Button>
                      ) : (
                        <Button variant="outline" size="sm" disabled>
                          <CheckCircle className="h-3 w-3 mr-2" />
                          Already Added
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pending Approvals Section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Clock className="h-6 w-6 text-[#ff5a00]" />
          <h2 className="text-2xl font-semibold text-gray-900">Pending Approvals</h2>
          <Badge variant="secondary">{pendingApprovals.length} pending</Badge>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
          {pendingApprovals.map((approval) => (
            <Card key={approval.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{approval.name}</CardTitle>
                  <Badge className={getPriorityColor(approval.priority)} variant="secondary">
                    {approval.priority}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{approval.description}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge className={getStatusColor(approval.stage)} variant="secondary">
                    {approval.stage}
                  </Badge>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <User className="h-4 w-4" />
                    <span>{approval.submitter}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="h-4 w-4" />
                    <span>{new Date(approval.submitDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="pt-2">
                  <div className="text-xs text-gray-500 mb-2">Reviewers:</div>
                  <div className="flex flex-wrap gap-1">
                    {approval.reviewers.map((reviewer, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {reviewer}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Eye className="h-3 w-3 mr-2" />
                    Review
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Release Notes Modal Placeholder */}
      {showReleaseNotesModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl mx-4">
            <h3 className="text-lg font-semibold mb-4">Generate Release Notes</h3>
            <p className="text-gray-600 mb-4">
              AI-powered release notes generation for: {selectedProject?.name}
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setShowReleaseNotesModal(false)}>
                Cancel
              </Button>
              <Button className="bg-[#ff5a00] hover:bg-[#e54f00]">
                Generate & Publish
              </Button>
            </div>
          </div>
        </div>
      )}
      </main>
    </div>
  );
};

export default ApprovalWorkflow;