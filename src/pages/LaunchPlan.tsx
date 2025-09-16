import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  Lightbulb,
  TrendingUp,
  Users,
  DollarSign,
  Calendar,
  Target,
  Brain,
  CheckCircle,
  Clock,
  AlertTriangle,
  ArrowRight,
  Plus,
  BarChart3,
  Shield,
  Zap,
  Building,
  MapPin,
  FileText,
  Settings,
  ChevronRight,
  Star,
  Workflow,
  X
} from "lucide-react";

const LaunchPlan = () => {
  const navigate = useNavigate();
  const [planningInput, setPlanningInput] = useState("");
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [selectedSuggestion, setSelectedSuggestion] = useState<string | null>(null);

  // AI-Suggested Product Enhancements
  const aiSuggestions = [
    {
      id: "suggestion-1",
      product: "Help Desk",
      logoUrl: "//assets.www.happyfox.com/v2/images/site-nav/helpdesk-logo-2022.svg",
      description: "Add advanced ticket filtering and bulk operations for improved agent productivity",
      type: "Customer Requested",
      typeColor: "bg-blue-100 text-blue-700 border-blue-200"
    },
    {
      id: "suggestion-2", 
      product: "Live Chat",
      logoUrl: "//assets.www.happyfox.com/v2/images/site-nav/livechat-logo-2022.svg",
      description: "Integrate canned responses and quick actions for faster customer support interactions",
      type: "Quick Win",
      typeColor: "bg-yellow-100 text-yellow-700 border-yellow-200"
    },
    {
      id: "suggestion-3",
      product: "Business Intelligence",
      logoUrl: "//assets.www.happyfox.com/v2/images/site-nav/bi-logo-2022.svg",
      description: "Add real-time visitor tracking display with live activity monitoring dashboards",
      type: "Trending Feature",
      typeColor: "bg-green-100 text-green-700 border-green-200"
    },
    {
      id: "suggestion-4",
      product: "Service Desk",
      logoUrl: "//assets.www.happyfox.com/v2/images/site-nav/service-desk-logo-2022.svg",
      description: "Implement two-factor authentication and advanced security controls for IT teams",
      type: "Security Enhancement",
      typeColor: "bg-red-100 text-red-700 border-red-200"
    },
    {
      id: "suggestion-5",
      product: "HappyFox AI",
      logoUrl: "//assets.www.happyfox.com/v2/images/happyfox-ai/happyfox-ai-icon.svg",
      description: "Add email digest options with AI-powered summaries and customizable frequency settings",
      type: "Quick Win", 
      typeColor: "bg-yellow-100 text-yellow-700 border-yellow-200"
    },
    {
      id: "suggestion-6",
      product: "Workflows",
      logoUrl: "//assets.www.happyfox.com/v2/images/site-nav/workflows-logo-2022.svg",
      description: "Export workflow performance reports to PDF with customizable templates and metrics",
      type: "Trending Feature",
      typeColor: "bg-green-100 text-green-700 border-green-200"
    },
    {
      id: "suggestion-7",
      product: "Assist AI",
      logoUrl: "//assets.www.happyfox.com/v2/images/site-nav/assist-ai-logo.svg",
      description: "Session timeout settings with configurable idle time limits and auto-save functionality",
      type: "Security Enhancement",
      typeColor: "bg-red-100 text-red-700 border-red-200"
    },
    {
      id: "suggestion-8",
      product: "Help Desk",
      logoUrl: "//assets.www.happyfox.com/v2/images/site-nav/helpdesk-logo-2022.svg",
      description: "Brand customization options for customer-facing portal with white-label capabilities",
      type: "Customer Requested",
      typeColor: "bg-blue-100 text-blue-700 border-blue-200"
    }
  ];



  const handleStartPlanning = (suggestion: any) => {
    setSelectedSuggestion(suggestion.id);
    setPlanningInput(`${suggestion.product}: ${suggestion.description}`);
    setShowAIAnalysis(false);
    // Scroll to planning assistant
    document.getElementById('planning-assistant')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleAnalyzeIdea = () => {
    if (!planningInput.trim()) return;
    
    setIsAnalyzing(true);
    // Simulate AI processing
    setTimeout(() => {
      setIsAnalyzing(false);
      setShowAIAnalysis(true);
    }, 2000);
  };

  const refreshSuggestions = () => {
    // Simple shuffle of suggestions
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-medium text-foreground mb-2">
                Launch Planning Hub
              </h1>
              <p className="text-muted-foreground">
                AI-powered planning workspace for product ideas
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button variant="outline" onClick={refreshSuggestions}>
                Refresh Suggestions
              </Button>
              <Button variant="secondary" onClick={() => navigate("/planning-history")}>
                Planning History
              </Button>
              <Button onClick={() => navigate("/new-registration")} className="bg-[#ff5a00] hover:bg-[#e54f00] text-white">
                <Plus className="h-4 w-4 mr-2" />
                New Plan
              </Button>
            </div>
          </div>
        </div>



        {/* Section 1: AI-Suggested Product Enhancements */}
        <div className="mb-12">
          <div className="mb-6">
            <h2 className="text-2xl font-normal text-foreground mb-2">AI-Suggested Enhancements</h2>
            <p className="text-muted-foreground">Based on customer feedback and product analysis</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiSuggestions.map((suggestion, index) => (
              <Card 
                key={suggestion.id} 
                className="relative overflow-hidden border border-gray-200 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group bg-gradient-to-br from-white to-gray-50/50 dark:from-gray-900 dark:to-gray-800/50"
              >
                {/* Gradient Background Overlay */}
                <div className="absolute inset-0 " />
                
                <CardHeader className="pb-4 relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white dark:bg-gray-800 shadow-sm border">
                        <img 
                          src={`https:${suggestion.logoUrl}`} 
                          alt={suggestion.product} 
                          className="h-5 w-5" 
                        />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground text-base leading-tight">{suggestion.product}</h3>
                        <p className="text-xs text-muted-foreground/80 mt-0.5">Enhancement Suggestion</p>
                      </div>
                    </div>
                  </div>
                  
                  <Badge 
                    className={`${suggestion.typeColor} text-xs w-fit font-medium px-2.5 py-1 border-0 shadow-sm`}
                  >
                    {suggestion.type}
                  </Badge>
                </CardHeader>
                
                <CardContent className="pt-0 pb-6 relative z-10">
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 line-clamp-3">
                    {suggestion.description}
                  </p>
                  
                  <div className="space-y-3">
                    <Button 
                      onClick={() => handleStartPlanning(suggestion)}
                      className="w-full bg-[#ff5a00] hover:bg-[#e54f00] text-white font-medium shadow-sm hover:shadow-md transition-all duration-200 group-hover:scale-[1.02]"
                      size="sm"
                    >
                      <Lightbulb className="h-3.5 w-3.5 mr-2" />
                      Start Planning
                    </Button>
                    
                    
                  </div>
                </CardContent>
                
                {/* Hover indicator */}
                <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="p-1 rounded-full bg-[#ff5a00]/10">
                    <ArrowRight className="h-3 w-3 text-[#ff5a00]" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Section 2: AI-Powered Planning Assistant */}
        <Card className="shadow-elevated mb-8" id="planning-assistant">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-6 w-6 text-[#ff5a00]" />
              Start AI-Assisted Planning
            </CardTitle>
            <CardDescription>
              Describe your idea or paste customer feedback for intelligent planning assistance
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Planning Input Area */}
            <div className="space-y-3">
              <Label htmlFor="planning-input" className="text-sm font-medium">
                Describe your idea or enhancement
              </Label>
              <Textarea
                id="planning-input"
                placeholder="Describe your idea or paste customer feedback here... (e.g., 'Add dark mode to mobile app')"
                value={planningInput}
                onChange={(e) => setPlanningInput(e.target.value)}
                className="min-h-[120px] resize-none"
              />
              <p className="text-xs text-muted-foreground">
                The more details you provide, the better AI can assist with planning
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button 
                onClick={handleAnalyzeIdea}
                disabled={!planningInput.trim() || isAnalyzing}
                className="bg-[#ff5a00] hover:bg-[#e54f00] text-white"
              >
                {isAnalyzing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="h-4 w-4 mr-2" />
                    Get AI Analysis
                  </>
                )}
              </Button>
              {planningInput.trim() && (
                <Button 
                  variant="outline"
                  onClick={() => setPlanningInput("")}
                >
                  Clear
                </Button>
              )}
            </div>

            {/* AI Analysis Results */}
            {showAIAnalysis && (
              <div className="border rounded-lg p-6 bg-muted/30 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-foreground">AI Planning Analysis</h3>
                  <Badge className="bg-[#ff5a00] text-white">Analysis Complete</Badge>
                </div>

                {/* Project Analysis */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <Target className="h-4 w-4 text-[#ff5a00]" />
                      Project Analysis
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Project Type:</span>
                        <div className="font-medium">Feature Enhancement</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Complexity Level:</span>
                        <div className="font-medium text-orange-600">Medium</div>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Estimated Duration:</span>
                        <div className="font-medium">3-4 weeks</div>
                      </div>
                    </div>
                  </div>

                  {/* Suggested Planning Steps */}
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-[#ff5a00]" />
                      Suggested Planning Steps
                    </h4>
                    <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground ml-6">
                      <li>Requirements gathering with design team</li>
                      <li>Technical feasibility review</li>
                      <li>UI/UX mockups creation</li>
                      <li>Development planning</li>
                      <li>Testing strategy definition</li>
                    </ol>
                  </div>

                  {/* Recommended Team */}
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <Users className="h-4 w-4 text-[#ff5a00]" />
                      Recommended Team
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline">UI/UX Designer</Badge>
                      <Badge variant="outline">Frontend Developer</Badge>
                      <Badge variant="outline">QA Engineer</Badge>
                    </div>
                  </div>

                  {/* Key Considerations */}
                  <div>
                    <h4 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <FileText className="h-4 w-4 text-[#ff5a00]" />
                      Key Considerations
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground ml-6">
                      <li>User preference settings storage</li>
                      <li>Theme switching mechanism</li>
                      <li>Existing color scheme adaptation</li>
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3 pt-4 border-t">
                  <Button 
                    onClick={() => navigate("/new-registration")}
                    className="bg-[#ff5a00] hover:bg-[#e54f00] text-white"
                  >
                    Create Planning Session
                  </Button>
                  <Button variant="outline" onClick={() => setShowAIAnalysis(false)}>
                    Refine Analysis
                  </Button>
                  <Button variant="secondary">
                    Save for Later
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Planning Tools Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-foreground mb-4">Quick Planning Tools</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <FileText className="h-8 w-8 text-[#ff5a00] mx-auto mb-2" />
                <h3 className="font-medium text-foreground mb-1">Browse Templates</h3>
                <p className="text-xs text-muted-foreground">Ready-to-use planning templates</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <Calendar className="h-8 w-8 text-[#ff5a00] mx-auto mb-2" />
                <h3 className="font-medium text-foreground mb-1">Team Calendar</h3>
                <p className="text-xs text-muted-foreground">Check team availability</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 text-[#ff5a00] mx-auto mb-2" />
                <h3 className="font-medium text-foreground mb-1">Recent Plans</h3>
                <p className="text-xs text-muted-foreground">View planning history</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-md hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-4 text-center">
                <Shield className="h-8 w-8 text-[#ff5a00] mx-auto mb-2" />
                <h3 className="font-medium text-foreground mb-1">Planning Guidelines</h3>
                <p className="text-xs text-muted-foreground">Best practices and tips</p>
              </CardContent>
            </Card>
          </div>
        </div>

      </main>
    </div>
  );

};

export default LaunchPlan;
