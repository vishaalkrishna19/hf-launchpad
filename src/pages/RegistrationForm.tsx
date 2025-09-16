import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ArrowRight, Save, Calendar, Users, Target, AlertCircle } from "lucide-react";

const RegistrationForm = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const projectType = searchParams.get('type') || '';
  
  // Form state
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    businessJustification: '',
    targetAudience: '',
    expectedOutcome: '',
    priority: '',
    timeline: '',
    resources: '',
    risks: '',
    success_metrics: '',
    stakeholders: '',
    technical_requirements: '',
    budget_estimate: ''
  });

  type FormFields = keyof typeof formData;
  type ErrorsType = Partial<Record<FormFields, string | null>>;
  const [errors, setErrors] = useState<ErrorsType>({});

  // Project type configurations
  const projectTypeConfig = {
    'feature': {
      title: 'New Feature Registration',
      description: 'Register a new feature or enhancement for existing products',
      color: 'bg-blue-100 text-blue-800',
      requiredFields: ['title', 'description', 'businessJustification', 'priority', 'timeline']
    },
    'bug-fix': {
      title: 'Bug Fix Registration', 
      description: 'Register a bug fix or issue resolution',
      color: 'bg-red-100 text-red-800',
      requiredFields: ['title', 'description', 'priority', 'timeline']
    },
    'integration': {
      title: 'Integration Project Registration',
      description: 'Register a new integration or API implementation',
      color: 'bg-green-100 text-green-800',
      requiredFields: ['title', 'description', 'technical_requirements', 'timeline']
    },
    'new-product': {
      title: 'New Product Registration',
      description: 'Register a completely new product or service',
      color: 'bg-purple-100 text-purple-800',
      requiredFields: ['title', 'description', 'businessJustification', 'targetAudience', 'budget_estimate']
    },
    'infrastructure': {
      title: 'Infrastructure Project Registration',
      description: 'Register infrastructure updates or system changes',
      color: 'bg-orange-100 text-orange-800',
      requiredFields: ['title', 'description', 'technical_requirements', 'risks']
    },
    'emergency': {
      title: 'Emergency Fix Registration',
      description: 'Register critical issues requiring immediate attention',
      color: 'bg-red-100 text-red-800',
      requiredFields: ['title', 'description', 'priority']
    }
  };

  const currentConfig = projectTypeConfig[projectType] || projectTypeConfig['feature'];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    currentConfig.requiredFields.forEach(field => {
      if (!formData[field]?.trim()) {
        newErrors[field] = 'This field is required';
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validateForm()) {
      // Navigate to review step
      const formDataString = encodeURIComponent(JSON.stringify({
        ...formData,
        projectType
      }));
      navigate(`/submissions`);
    }
  };

  const handleSaveDraft = () => {
    // Save as draft logic here
    console.log('Saving draft...', formData);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <h1 className="text-3xl font-medium text-foreground">{currentConfig.title}</h1>
            <Badge className={currentConfig.color} variant="secondary">
              {projectType.charAt(0).toUpperCase() + projectType.slice(1).replace('-', ' ')}
            </Badge>
          </div>
          <p className="text-muted-foreground">{currentConfig.description}</p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <div className="hf-progress-step-completed">1</div>
              <div className="w-12 h-0.5 bg-primary mx-2"></div>
              <div className="hf-progress-step-active">2</div>
              <div className="w-12 h-0.5 bg-muted mx-2"></div>
              <div className="hf-progress-step">3</div>
              <div className="w-12 h-0.5 bg-muted mx-2"></div>
              <div className="hf-progress-step">4</div>
              <div className="w-12 h-0.5 bg-muted mx-2"></div>
              <div className="hf-progress-step">5</div>
            </div>
          </div>
          <div className="flex justify-center mt-4">
            <div className="text-sm text-muted-foreground">
              Step 2 of 5: Project Details
            </div>
          </div>
        </div>

        {/* Registration Form */}
        <Card className="max-w-4xl mx-auto shadow-elevated">
          <CardHeader>
            <CardTitle className="text-2xl">Project Information</CardTitle>
            <CardDescription>
              Provide detailed information about your project for proper evaluation and approval routing.
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Basic Information */}
            <div className="grid grid-cols-1 gap-6">
              <div>
                <Label htmlFor="title" className="text-base font-medium">
                  Project Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="Enter a clear, descriptive title for your project"
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  className={errors.title ? 'border-red-500 dark:border-red-400' : ''}
                />
                {errors.title && (
                  <p className="text-sm text-red-500 dark:text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.title}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="description" className="text-base font-medium">
                  Description <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="description"
                  placeholder="Provide a comprehensive description of what this project will accomplish"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className={errors.description ? 'border-red-500 dark:border-red-400' : ''}
                />
                {errors.description && (
                  <p className="text-sm text-red-500 dark:text-red-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.description}
                  </p>
                )}
              </div>
            </div>

            {/* Conditional Fields Based on Project Type */}
            {(projectType === 'feature' || projectType === 'new-product') && (
              <div>
                <Label htmlFor="businessJustification" className="text-base font-medium">
                  Business Justification <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="businessJustification"
                  placeholder="Explain the business value and reasoning behind this project"
                  rows={3}
                  value={formData.businessJustification}
                  onChange={(e) => handleInputChange('businessJustification', e.target.value)}
                  className={errors.businessJustification ? 'border-red-500' : ''}
                />
                {errors.businessJustification && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.businessJustification}
                  </p>
                )}
              </div>
            )}

            {projectType === 'new-product' && (
              <>
                <div>
                  <Label htmlFor="targetAudience" className="text-base font-medium">
                    Target Audience <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="targetAudience"
                    placeholder="Who is the intended audience for this product?"
                    value={formData.targetAudience}
                    onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                    className={errors.targetAudience ? 'border-red-500' : ''}
                  />
                  {errors.targetAudience && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.targetAudience}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="budget_estimate" className="text-base font-medium">
                    Budget Estimate <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="budget_estimate"
                    placeholder="Estimated budget for this project (e.g., $50,000)"
                    value={formData.budget_estimate}
                    onChange={(e) => handleInputChange('budget_estimate', e.target.value)}
                    className={errors.budget_estimate ? 'border-red-500' : ''}
                  />
                  {errors.budget_estimate && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.budget_estimate}
                    </p>
                  )}
                </div>
              </>
            )}

            {(projectType === 'integration' || projectType === 'infrastructure') && (
              <div>
                <Label htmlFor="technical_requirements" className="text-base font-medium">
                  Technical Requirements <span className="text-red-500">*</span>
                </Label>
                <Textarea
                  id="technical_requirements"
                  placeholder="Detail the technical specifications, systems involved, and requirements"
                  rows={3}
                  value={formData.technical_requirements}
                  onChange={(e) => handleInputChange('technical_requirements', e.target.value)}
                  className={errors.technical_requirements ? 'border-red-500' : ''}
                />
                {errors.technical_requirements && (
                  <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    {errors.technical_requirements}
                  </p>
                )}
              </div>
            )}

            {/* Common Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projectType !== 'emergency' && (
                <div>
                  <Label htmlFor="priority" className="text-base font-medium">
                    Priority Level <span className="text-red-500">*</span>
                  </Label>
                  <Select 
                    value={formData.priority} 
                    onValueChange={(value) => handleInputChange('priority', value)}
                  >
                    <SelectTrigger className={errors.priority ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select priority level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.priority && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.priority}
                    </p>
                  )}
                </div>
              )}

              {projectType !== 'emergency' && (
                <div>
                  <Label htmlFor="timeline" className="text-base font-medium">
                    Expected Timeline <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="timeline"
                    placeholder="e.g., 2-3 months, Q2 2024"
                    value={formData.timeline}
                    onChange={(e) => handleInputChange('timeline', e.target.value)}
                    className={errors.timeline ? 'border-red-500' : ''}
                  />
                  {errors.timeline && (
                    <p className="text-sm text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="h-3 w-3" />
                      {errors.timeline}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Optional Fields */}
            <div className="space-y-6 pt-4 border-t">
              <h3 className="text-lg font-medium">Additional Information (Optional)</h3>
              
              <div>
                <Label htmlFor="stakeholders" className="text-base font-medium">
                  Key Stakeholders
                </Label>
                <Input
                  id="stakeholders"
                  placeholder="List key stakeholders or team members involved"
                  value={formData.stakeholders}
                  onChange={(e) => handleInputChange('stakeholders', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="risks" className="text-base font-medium">
                  Potential Risks & Mitigation
                </Label>
                <Textarea
                  id="risks"
                  placeholder="Identify potential risks and how they will be addressed"
                  rows={3}
                  value={formData.risks}
                  onChange={(e) => handleInputChange('risks', e.target.value)}
                />
              </div>

              <div>
                <Label htmlFor="success_metrics" className="text-base font-medium">
                  Success Metrics
                </Label>
                <Input
                  id="success_metrics"
                  placeholder="How will success be measured?"
                  value={formData.success_metrics}
                  onChange={(e) => handleInputChange('success_metrics', e.target.value)}
                />
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-6 border-t">
              <Button 
                variant="outline" 
                onClick={() => navigate("/new-registration")}
                className="hf-button-secondary"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>

              <div className="flex gap-3">
                <Button 
                  variant="outline"
                  onClick={handleSaveDraft}
                  className="hf-button-secondary"
                >
                  <Save className="h-4 w-4 mr-2" />
                  Save Draft
                </Button>
                
                <Button 
                  onClick={handleSubmit}
                  className="bg-[#ff5a00] hover:bg-[#e54f00] text-white"
                >
                  Continue to Review
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="max-w-4xl mx-auto mt-8 bg-muted/30">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2 flex items-center gap-2">
              <Target className="h-4 w-4" />
              Tips for Better Registration
            </h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Be specific and detailed in your descriptions</li>
              <li>• Include clear success criteria and measurable outcomes</li>
              <li>• Consider potential risks and dependencies early</li>
              <li>• Align your project with business objectives</li>
              <li>• Save your progress frequently using "Save Draft"</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default RegistrationForm;