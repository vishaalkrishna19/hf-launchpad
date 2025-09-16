import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { Header } from "./components/layout/Header";
import { Sidebar } from "./components/layout/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import LaunchPlan from "./pages/LaunchPlan";
import NewRegistration from "./pages/NewRegistration";
import ProjectDetails from "./pages/ProjectDetailsNew";
import ApprovalWorkflow from "./pages/ApprovalWorkflow";
import DeploymentDashboard from "./pages/DeploymentDashboard";
import Analytics from "./pages/ModernAnalytics";
import NotFound from "./pages/NotFound";
import Settings from "./pages/Settings";
import Integrations from "./pages/Integrations";
import RiskAssessment from "./pages/RiskAssessment";
import Compliance from "./pages/Compliance";
import Templates from "./pages/Templates";
import CalendarScheduling from "./pages/CalendarScheduling";
import IdeasRegistry from "./pages/IdeasRegistry";
import ProductDetails from "./pages/ProductDetails";
import IdeaDetails from "./pages/IdeaDetails";
import RegistrationForm from "./pages/RegistrationForm";
import Submissions from "./pages/Submissions";
import { useEffect, useRef } from "react";

const queryClient = new QueryClient();

function ScrollToTop({ scrollRef }: { scrollRef: React.RefObject<HTMLDivElement> }) {
  const { pathname } = useLocation();
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, scrollRef]);
  return null;
}

function AppLayout() {
  const mainScrollRef = useRef<HTMLDivElement>(null);
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <ScrollToTop scrollRef={mainScrollRef} />
        <main ref={mainScrollRef} className="flex-1 overflow-auto p-4">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ideas-registry" element={<IdeasRegistry />} />
            <Route path="/launch-plan" element={<LaunchPlan />} />
            <Route path="/new-registration" element={<NewRegistration />} />
            <Route path="/approvals" element={<ApprovalWorkflow />} />
            <Route path="/integrations" element={<Integrations />} />
            <Route path="/settings" element={<Settings />} />
            
            {/* Hidden from sidebar but accessible via direct routes */}
            <Route path="/product-details/:id?" element={<ProductDetails />} />
            <Route path="/idea-details/:id?" element={<IdeaDetails />} />
            <Route path="/project-details/:id?" element={<ProjectDetails />} />
            <Route path="/registration-form" element={<RegistrationForm />} />
            <Route path="/submissions" element={<Submissions />} />
            <Route path="/approval-workflow/:id?" element={<ApprovalWorkflow />} />
            <Route path="/deployment/:id?" element={<DeploymentDashboard />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/risk-assessment" element={<RiskAssessment />} />
            <Route path="/compliance" element={<Compliance />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/calendar" element={<CalendarScheduling />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/*" element={<AppLayout />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
