import { useParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Lightbulb, User, Calendar, Target, FileText, CheckCircle, Clock, ArrowRight } from "lucide-react";

const IdeaDetails = () => {
  const { id } = useParams();

  // Mock data - replace with actual API call
  const idea = {
    id: id || "1",
    title: "Voice-to-Text Integration",
    description: "Integrate advanced voice recognition technology to allow customers to create support tickets and add notes using voice commands, improving accessibility and user experience.",
    submitter: "John Doe",
    submitDate: "2024-01-12",
    status: "Research Phase",
    priority: "High",
    estimatedValue: "$1.2M ARR",
    targetQuarter: "Q3 2024",
    nextSteps: "Technical feasibility study",
    detailedDescription: `
      This initiative aims to integrate cutting-edge voice recognition technology into our customer support platform, 
      allowing users to interact with our system using natural speech. This feature will significantly improve 
      accessibility for users with disabilities and provide a more intuitive user experience.

      Key benefits include:
      • Enhanced accessibility for users with physical disabilities
      • Faster ticket creation and response times
      • Improved customer satisfaction through modern interaction methods
      • Competitive advantage in the customer support market
    `,
    businessCase: {
      marketOpportunity: "Growing demand for accessible customer service solutions",
      customerImpact: "Improved satisfaction scores and reduced support time",
      revenue: "$1.2M additional ARR from premium features",
      costs: "Estimated $300K development and integration costs"
    },
    technicalRequirements: [
      "Integration with speech recognition API (Google/Azure)",
      "Real-time audio processing capabilities", 
      "Multi-language support infrastructure",
      "Audio data security and privacy compliance",
      "Mobile and web platform compatibility"
    ],
    risks: [
      {
        risk: "Speech recognition accuracy concerns",
        mitigation: "Implement fallback text input and accuracy testing",
        severity: "Medium"
      },
      {
        risk: "Privacy and data security compliance",
        mitigation: "Ensure GDPR/CCPA compliance for audio data",
        severity: "High"
      },
      {
        risk: "Integration complexity with existing systems",
        mitigation: "Phased rollout and extensive testing",
        severity: "Low"
      }
    ],
    timeline: [
      { phase: "Research & Feasibility", duration: "4 weeks", status: "In Progress" },
      { phase: "Technical Design", duration: "3 weeks", status: "Not Started" },
      { phase: "Development", duration: "12 weeks", status: "Not Started" },
      { phase: "Testing & QA", duration: "4 weeks", status: "Not Started" },
      { phase: "Rollout", duration: "2 weeks", status: "Not Started" }
    ],
    stakeholders: [
      { name: "Sarah Chen", role: "Product Owner", involvement: "Lead" },
      { name: "Mike Johnson", role: "Engineering Lead", involvement: "High" },
      { name: "Lisa Wang", role: "UX Designer", involvement: "Medium" },
      { name: "David Kim", role: "Security Lead", involvement: "Medium" }
    ]
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Research Phase": return "bg-blue-100 text-blue-800";
      case "Approved for Planning": return "bg-green-100 text-green-800";
      case "Needs Review": return "bg-orange-100 text-orange-800";
      case "Planning": return "bg-purple-100 text-purple-800";
      case "In Progress": return "bg-blue-100 text-blue-800";
      case "Not Started": return "bg-gray-100 text-gray-800";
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

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Lightbulb className="h-6 w-6 text-[#ff5a00]" />
            <h1 className="text-3xl font-medium text-foreground">{idea.title}</h1>
            <Badge className={getStatusColor(idea.status)} variant="secondary">
              {idea.status}
            </Badge>
          </div>
          <p className="text-muted-foreground">{idea.description}</p>
          
          <div className="flex items-center gap-6 mt-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              <span>Submitted by {idea.submitter}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{new Date(idea.submitDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              <span>Target: {idea.targetQuarter}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Detailed Description */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  Detailed Description
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  {idea.detailedDescription.split('\n').map((paragraph, index) => (
                    paragraph.trim() && (
                      <p key={index} className="mb-3 text-gray-700">
                        {paragraph.trim()}
                      </p>
                    )
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Business Case */}
            <Card>
              <CardHeader>
                <CardTitle>Business Case</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Market Opportunity</h4>
                    <p className="text-sm text-gray-600">{idea.businessCase.marketOpportunity}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Customer Impact</h4>
                    <p className="text-sm text-gray-600">{idea.businessCase.customerImpact}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Revenue Potential</h4>
                    <p className="text-sm text-[#ff5a00] font-medium">{idea.businessCase.revenue}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Development Costs</h4>
                    <p className="text-sm text-gray-600">{idea.businessCase.costs}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Technical Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Technical Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {idea.technicalRequirements.map((requirement, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-[#ff5a00] rounded-full flex-shrink-0"></div>
                      <span className="text-gray-700">{requirement}</span>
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
                {idea.risks.map((risk, index) => (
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

            {/* Timeline */}
            <Card>
              <CardHeader>
                <CardTitle>Proposed Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {idea.timeline.map((phase, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <div className="flex items-center gap-2 w-48">
                        {phase.status === "In Progress" ? (
                          <Clock className="h-4 w-4 text-orange-500" />
                        ) : phase.status === "Completed" ? (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        ) : (
                          <div className="w-4 h-4 border-2 border-gray-300 rounded-full" />
                        )}
                        <span className="font-medium">{phase.phase}</span>
                      </div>
                      <div className="flex-1">
                        <Progress 
                          value={phase.status === "In Progress" ? 50 : phase.status === "Completed" ? 100 : 0} 
                          className="h-2" 
                        />
                      </div>
                      <div className="w-24 text-sm text-gray-500">{phase.duration}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Info</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Priority</span>
                  <Badge variant="outline" className="text-red-600 border-red-200">
                    {idea.priority}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Estimated Value</span>
                  <span className="font-medium text-[#ff5a00]">{idea.estimatedValue}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Target Quarter</span>
                  <span className="font-medium">{idea.targetQuarter}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Next Steps</span>
                  <span className="font-medium text-right flex-1 ml-2">{idea.nextSteps}</span>
                </div>
              </CardContent>
            </Card>

            {/* Stakeholders */}
            <Card>
              <CardHeader>
                <CardTitle>Key Stakeholders</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {idea.stakeholders.map((stakeholder, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{stakeholder.name}</div>
                      <div className="text-xs text-gray-500">{stakeholder.role}</div>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {stakeholder.involvement}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Next Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button className="w-full bg-[#ff5a00] hover:bg-[#e54f00]">
                  Approve for Planning
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
                <Button variant="outline" className="w-full">
                  Request Changes
                </Button>
                <Button variant="outline" className="w-full">
                  Schedule Review Meeting
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default IdeaDetails;