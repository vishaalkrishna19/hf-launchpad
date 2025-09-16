export interface Project {
  id: number;
  name: string;
  type: "Product Feature" | "Customer Experience" | "Regulatory Update" | "Security Enhancement" | "Platform Improvement" | "Emergency Fix";
  status: "Planning" | "Ready for Registration" | "In Approval" | "Scheduled" | "Deployed" | "Rollback";
  owner: string;
  created: string;
  targetDate: string;
  businessImpact: "Low" | "Medium" | "High" | "Critical";
  description: string;
  progress: number;
  customersImpacted: number;
  revenueAtRisk: string;
  complianceFlags: string[];
  riskScore: number;
}

export interface Approver {
  id: number;
  name: string;
  role: string;
  department: string;
  status: "pending" | "approved" | "rejected" | "escalated";
  avatar: string;
  approvedAt?: string;
  businessJustification?: string;
  riskAssessment?: string;
}

export interface StatCard {
  title: string;
  value: string | number;
  change: string;
  trend: "up" | "down" | "neutral";
  icon: string;
}

export const mockProjects: Project[] = [
  {
    id: 1,
    name: "Premium Customer Portal Launch",
    type: "Product Feature",
    status: "In Approval",
    owner: "Sarah Johnson",
    created: "2025-09-10",
    targetDate: "2025-09-20",
    businessImpact: "High",
    description: "New premium customer portal with enhanced features for enterprise clients",
    progress: 75,
    customersImpacted: 15000,
    revenueAtRisk: "$2.3M",
    complianceFlags: ["GDPR", "SOX"],
    riskScore: 7.2
  },
  {
    id: 2,
    name: "Payment Processing Enhancement",
    type: "Customer Experience",
    status: "In Approval",
    owner: "Michael Chen",
    created: "2025-09-08",
    targetDate: "2025-09-25",
    businessImpact: "Critical",
    description: "Enhanced payment processing with multi-currency support for global expansion",
    progress: 60,
    customersImpacted: 45000,
    revenueAtRisk: "$8.7M",
    complianceFlags: ["PCI DSS", "GDPR"],
    riskScore: 8.9
  },
  {
    id: 3,
    name: "GDPR Compliance Update",
    type: "Regulatory Update",
    status: "Deployed",
    owner: "Emma Thompson",
    created: "2025-09-05",
    targetDate: "2025-09-15",
    businessImpact: "Critical",
    description: "Mandatory compliance updates for European data protection regulations",
    progress: 100,
    customersImpacted: 25000,
    revenueAtRisk: "$5.1M",
    complianceFlags: ["GDPR", "Data Protection"],
    riskScore: 9.5
  },
  {
    id: 4,
    name: "API Rate Limiting Optimization",
    type: "Platform Improvement",
    status: "Scheduled",
    owner: "David Park",
    created: "2025-09-12",
    targetDate: "2025-09-30",
    businessImpact: "Medium",
    description: "Optimize API performance and implement intelligent rate limiting",
    progress: 30,
    customersImpacted: 8500,
    revenueAtRisk: "$890K",
    complianceFlags: ["SLA"],
    riskScore: 4.2
  },
  {
    id: 5,
    name: "Critical Security Patch",
    type: "Emergency Fix",
    status: "Ready for Registration",
    owner: "Lisa Rodriguez",
    created: "2025-09-14",
    targetDate: "2025-09-22",
    businessImpact: "Critical",
    description: "Critical security vulnerability fix for customer data protection",
    progress: 15,
    customersImpacted: 120000,
    revenueAtRisk: "$15.2M",
    complianceFlags: ["Security", "GDPR", "SOX"],
    riskScore: 9.8
  }
];

export const mockApprovers: Approver[] = [
  {
    id: 1,
    name: "Sarah Wilson",
    role: "Product Director",
    department: "Product Management",
    status: "approved",
    avatar: "SW",
    approvedAt: "2025-09-11T10:30:00Z",
    businessJustification: "Strategic alignment confirmed. Customer impact assessment approved.",
    riskAssessment: "Low business risk. High customer value potential."
  },
  {
    id: 2,
    name: "David Chen",
    role: "VP of Engineering",
    department: "Engineering",
    status: "pending",
    avatar: "DC"
  },
  {
    id: 3,
    name: "Lisa Brown",
    role: "Chief Marketing Officer",
    department: "Marketing",
    status: "pending",
    avatar: "LB"
  },
  {
    id: 4,
    name: "Michael Torres",
    role: "Head of Compliance",
    department: "Legal & Compliance",
    status: "approved",
    avatar: "MT",
    approvedAt: "2025-09-11T14:15:00Z",
    businessJustification: "All regulatory requirements validated. Compliance framework satisfied.",
    riskAssessment: "Regulatory compliance verified. No legal blockers identified."
  }
];

export const mockStats: StatCard[] = [
  {
    title: "Active Users Impacted",
    value: "213K",
    change: "+45K from last quarter",
    trend: "up",
    icon: "Users"
  },
  {
    title: "Revenue at Risk",
    value: "$31.2M",
    change: "-$5.8M from last month",
    trend: "down",
    icon: "DollarSign"
  },
  {
    title: "Launch Pipeline",
    value: 8,
    change: "+3 in approval stage",
    trend: "up",
    icon: "Rocket"
  },
  {
    title: "Risk-Adjusted ROI",
    value: "284%",
    change: "+12% from last quarter",
    trend: "up",
    icon: "TrendingUp"
  }
];

export const chartData = {
  deployments: [
    { month: "Jan", deployments: 12, success: 11 },
    { month: "Feb", deployments: 15, success: 14 },
    { month: "Mar", deployments: 18, success: 17 },
    { month: "Apr", deployments: 22, success: 21 },
    { month: "May", deployments: 25, success: 24 },
    { month: "Jun", deployments: 28, success: 26 }
  ],
  approvalTimes: [
    { team: "Frontend", avgTime: 2.5 },
    { team: "Backend", avgTime: 3.2 },
    { team: "DevOps", avgTime: 1.8 },
    { team: "Security", avgTime: 4.1 },
    { team: "QA", avgTime: 2.9 }
  ],
  projectTypes: [
    { type: "Features", count: 45, percentage: 35 },
    { type: "Bug Fixes", count: 38, percentage: 30 },
    { type: "Security", count: 20, percentage: 15 },
    { type: "Integration", count: 15, percentage: 12 },
    { type: "Infrastructure", count: 10, percentage: 8 }
  ]
};

export const deploymentChecklist = [
  { id: 1, title: "Code Review Completed", status: "completed", required: true },
  { id: 2, title: "Unit Tests Passed", status: "completed", required: true },
  { id: 3, title: "Integration Tests Passed", status: "completed", required: true },
  { id: 4, title: "Security Scan Completed", status: "in-progress", required: true },
  { id: 5, title: "Performance Tests Passed", status: "pending", required: true },
  { id: 6, title: "Documentation Updated", status: "pending", required: false },
  { id: 7, title: "Stakeholder Approval", status: "completed", required: true },
  { id: 8, title: "Rollback Plan Prepared", status: "completed", required: true }
];

export const projectTypes = [
  {
    id: "feature",
    title: "Feature Release",
    description: "New features and enhancements",
    icon: "Star",
    color: "primary"
  },
  {
    id: "bugfix",
    title: "Bug Fix",
    description: "Critical and non-critical bug fixes",
    icon: "Bug",
    color: "destructive"
  },
  {
    id: "integration",
    title: "Integration Update",
    description: "Third-party service integrations",
    icon: "Link",
    color: "chart-2"
  },
  {
    id: "newproduct",
    title: "New Product",
    description: "Launching a brand new product or service offering",
    icon: "Package",
    color: "warning"
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    description: "System and infrastructure changes",
    icon: "Server",
    color: "chart-3"
  },
  {
    id: "emergency",
    title: "Emergency",
    description: "Critical hotfixes and emergency releases",
    icon: "AlertTriangle",
    color: "destructive"
  }
];