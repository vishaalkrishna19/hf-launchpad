import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { projectTypes } from "@/data/mockData";
import { ArrowLeft, ArrowRight } from "lucide-react";
import * as Icons from "lucide-react";

const NewRegistration = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleTypeSelect = (typeId: string) => {
    setSelectedType(typeId);
  };

  const handleContinue = () => {
    if (selectedType) {
      navigate(`/registration-form?type=${selectedType}`);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-2">
            New PLL Registration
          </h1>
          <p className="text-muted-foreground">
            Start by selecting the type of project you want to register.
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="mb-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <div className="hf-progress-step-active">1</div>
              <div className="w-12 h-0.5 bg-muted mx-2"></div>
              <div className="hf-progress-step">2</div>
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
              Step 1 of 5: Project Type Selection
            </div>
          </div>
        </div>

        {/* Project Type Selection */}
        <Card className="max-w-4xl mx-auto shadow-elevated">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Choose Project Type</CardTitle>
            <CardDescription>
              Select the category that best describes your project for proper approval routing.
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {projectTypes.map((type, index) => {
                const IconComponent = (Icons as any)[type.icon] || Icons.Package;
                const isSelected = selectedType === type.id;
                
                return (
                  <Card
                    key={type.id}
                    className={`cursor-pointer transition-all duration-200 hover:shadow-md animate-scale-in ${
                      isSelected 
                        ? "ring-2 ring-primary bg-primary/5 border-primary" 
                        : "hover:border-primary/50"
                    }`}
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => handleTypeSelect(type.id)}
                  >
                    <CardHeader className="text-center pb-4">
                      <div className={`w-12 h-12 mx-auto rounded-lg flex items-center justify-center mb-3 ${
                        isSelected ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <CardTitle className="text-lg">{type.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-muted-foreground text-center">
                        {type.description}
                      </p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center">
              <Button 
                variant="outline" 
                onClick={() => navigate("/dashboard")}
                className="hf-button-secondary"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Cancel
              </Button>
              
              <Button 
                onClick={handleContinue}
                disabled={!selectedType}
                className="hf-button-primary"
              >
                Continue
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="max-w-4xl mx-auto mt-8 bg-muted/30">
          <CardContent className="pt-6">
            <h3 className="font-semibold mb-2">Need help choosing?</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li><strong>Feature Release:</strong> New functionality, UI updates, or user-facing improvements</li>
              <li><strong>Bug Fix:</strong> Resolving existing issues, errors, or unexpected behavior</li>
              <li><strong>Integration:</strong> Third-party service connections, API implementations</li>
                <li><strong>New Product:</strong> Launching a brand new product or service offering</li>
              <li><strong>Infrastructure:</strong> Server changes, database migrations, system upgrades</li>
              <li><strong>Emergency:</strong> Critical issues requiring immediate deployment</li>
            </ul>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default NewRegistration;