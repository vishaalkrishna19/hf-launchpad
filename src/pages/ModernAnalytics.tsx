import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { StatsCard } from "@/components/ui/stats-card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ArrowLeft, Download, TrendingUp, Users, Clock, Target } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement,
} from 'chart.js';
import { Line, Bar, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ArcElement
);

const ModernAnalytics = () => {
  const navigate = useNavigate();

  const analyticsStats = [
    {
      title: "Avg Approval Time",
      value: "2.8 days",
      change: "-0.5 days from last month",
      trend: "down" as const,
      icon: "Clock"
    },
    {
      title: "Success Rate",
      value: "94%",
      change: "+2% from last month",
      trend: "up" as const,
      icon: "Target"
    },
    {
      title: "Total Deployments",
      value: "128",
      change: "+24 from last month",
      trend: "up" as const,
      icon: "TrendingUp"
    },
    {
      title: "Active Users",
      value: "47",
      change: "+5 from last month",
      trend: "up" as const,
      icon: "Users"
    }
  ];

  const teamPerformance = [
    { team: "Frontend", projects: 15, avgTime: "2.1 days", successRate: "96%" },
    { team: "Backend", projects: 22, avgTime: "3.2 days", successRate: "91%" },
    { team: "DevOps", projects: 8, avgTime: "1.8 days", successRate: "100%" },
    { team: "Security", projects: 12, avgTime: "4.1 days", successRate: "89%" },
    { team: "QA", projects: 18, avgTime: "2.9 days", successRate: "94%" },
  ];

  // Chart data
  const deploymentTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Total Deployments',
        data: [65, 78, 90, 81, 96, 105],
        borderColor: 'hsl(18, 100%, 50%)',
        backgroundColor: 'hsla(18, 100%, 50%, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'hsl(18, 100%, 50%)',
        pointBorderColor: 'hsl(18, 100%, 50%)',
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBorderWidth: 2,
        pointHoverBorderWidth: 3,
      },
      {
        label: 'Successful Deployments',
        data: [60, 74, 85, 76, 90, 99],
        borderColor: 'hsl(142, 71%, 45%)',
        backgroundColor: 'hsla(142, 71%, 45%, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: 'hsl(142, 71%, 45%)',
        pointBorderColor: 'hsl(142, 71%, 45%)',
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBorderWidth: 2,
        pointHoverBorderWidth: 3,
      }
    ]
  };

  const approvalTimeData = {
    labels: ['Frontend', 'Backend', 'DevOps', 'Security', 'QA'],
    datasets: [
      {
        label: 'Average Time (days)',
        data: [2.1, 3.2, 1.8, 4.1, 2.9],
        backgroundColor: [
          'linear-gradient(135deg, hsl(18, 100%, 50%) 0%, hsl(18, 80%, 60%) 100%)',
          'linear-gradient(135deg, hsl(240, 100%, 60%) 0%, hsl(240, 80%, 70%) 100%)',
          'linear-gradient(135deg, hsl(142, 71%, 45%) 0%, hsl(142, 60%, 55%) 100%)',
          'linear-gradient(135deg, hsl(300, 100%, 60%) 0%, hsl(300, 80%, 70%) 100%)',
          'linear-gradient(135deg, hsl(60, 100%, 50%) 0%, hsl(60, 80%, 60%) 100%)',
        ],
        borderColor: [
          'hsl(18, 100%, 50%)',
          'hsl(240, 100%, 60%)',
          'hsl(142, 71%, 45%)',
          'hsl(300, 100%, 60%)',
          'hsl(60, 100%, 50%)',
        ],
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      }
    ]
  };

  const projectTypeData = {
    labels: ['Frontend', 'Backend', 'Mobile', 'DevOps', 'Security'],
    datasets: [
      {
        data: [35, 25, 20, 12, 8],
        backgroundColor: [
          'hsl(18, 100%, 50%)',
          'hsl(240, 100%, 60%)',
          'hsl(142, 71%, 45%)',
          'hsl(300, 100%, 60%)',
          'hsl(60, 100%, 50%)',
        ],
        borderWidth: 0,
        hoverBorderWidth: 4,
        hoverBorderColor: '#fff',
        hoverBackgroundColor: [
          'hsl(18, 100%, 45%)',
          'hsl(240, 100%, 55%)',
          'hsl(142, 71%, 40%)',
          'hsl(300, 100%, 55%)',
          'hsl(60, 100%, 45%)',
        ],
      }
    ]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            family: 'Inter, sans-serif'
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.9)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'hsl(18, 100%, 50%)',
        borderWidth: 2,
        cornerRadius: 12,
        displayColors: true,
        titleFont: {
          size: 13,
          weight: 'bold' as const
        },
        bodyFont: {
          size: 12
        },
        padding: 12
      }
    },
    scales: {
      x: {
        grid: {
          color: 'rgba(156, 163, 175, 0.1)',
          drawBorder: false,
        },
        ticks: {
          color: '#6b7280',
          font: {
            size: 11,
            family: 'Inter, sans-serif'
          }
        },
        border: {
          display: false
        }
      },
      y: {
        grid: {
          color: 'rgba(156, 163, 175, 0.1)',
          drawBorder: false,
        },
        ticks: {
          color: '#6b7280',
          font: {
            size: 11,
            family: 'Inter, sans-serif'
          }
        },
        border: {
          display: false
        }
      }
    },
    elements: {
      point: {
        hoverRadius: 10,
        hoverBorderWidth: 3,
      },
      line: {
        borderWidth: 3,
      }
    }
  };

  const barChartOptions = {
    ...chartOptions,
    plugins: {
      ...chartOptions.plugins,
      legend: {
        display: false,
      }
    }
  };

  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          usePointStyle: true,
          padding: 20,
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'hsl(18, 100%, 50%)',
        borderWidth: 1,
        cornerRadius: 8,
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          }
        }
      }
    },
    cutout: '60%',
  };

  return (
    <div className="min-h-screen bg-background animate-fade-in">
      <main className="container mx-auto px-4 pt-2 pb-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-medium text-foreground mb-2">
                Analytics Dashboard
              </h1>
              <p className="text-muted-foreground">
                Track performance metrics and deployment insights across your organization.
              </p>
            </div>
            <Button className="hf-button-secondary">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {analyticsStats.map((stat, index) => (
            <div key={stat.title} className="animate-slide-in" style={{ animationDelay: `${index * 100}ms` }}>
              <StatsCard {...stat} />
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Deployment Trends */}
          <Card className="shadow-lg border-0 rounded-xl bg-gradient-to-br from-white/95 to-gray-50/80 dark:from-gray-900/95 dark:to-gray-800/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-sm">
                  <TrendingUp className="h-4 w-4 text-white" />
                </div>
                <CardTitle>Deployment Trends</CardTitle>
              </div>
              <CardDescription>
                Monthly deployment volume and success rates with gradient fills
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <Line data={deploymentTrendData} options={chartOptions} />
              </div>
            </CardContent>
          </Card>

          {/* Approval Times by Team */}
          <Card className="shadow-lg border-0 rounded-xl bg-gradient-to-br from-white/95 to-gray-50/80 dark:from-gray-900/95 dark:to-gray-800/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-sm">
                  <Clock className="h-4 w-4 text-white" />
                </div>
                <CardTitle>Average Approval Times</CardTitle>
              </div>
              <CardDescription>
                Team performance and approval efficiency
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <Bar data={approvalTimeData} options={barChartOptions} />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Types Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <Card className="shadow-lg border-0 rounded-xl bg-gradient-to-br from-white/95 to-gray-50/80 dark:from-gray-900/95 dark:to-gray-800/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Project Types Distribution</CardTitle>
              <CardDescription>
                Breakdown of project categories
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <Doughnut data={projectTypeData} options={doughnutOptions} />
              </div>
            </CardContent>
          </Card>

          {/* Team Performance Table */}
          <Card className="lg:col-span-2 shadow-lg border-0 rounded-xl bg-gradient-to-br from-white/95 to-gray-50/80 dark:from-gray-900/95 dark:to-gray-800/80 backdrop-blur-sm">
            <CardHeader>
              <CardTitle>Team Performance</CardTitle>
              <CardDescription>
                Detailed performance metrics by team
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-lg border overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="font-medium">Team</TableHead>
                      <TableHead className="font-medium">Projects</TableHead>
                      <TableHead className="font-medium">Avg Time</TableHead>
                      <TableHead className="font-medium">Success Rate</TableHead>
                      <TableHead className="font-medium">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {teamPerformance.map((team) => (
                      <TableRow key={team.team} className="hover:bg-muted/50">
                        <TableCell className="font-medium">{team.team}</TableCell>
                        <TableCell>{team.projects}</TableCell>
                        <TableCell>{team.avgTime}</TableCell>
                        <TableCell>{team.successRate}</TableCell>
                        <TableCell>
                          <Badge 
                            variant="outline"
                            className={`text-xs ${
                              parseFloat(team.successRate) >= 95 
                                ? "text-success border-success" 
                                : parseFloat(team.successRate) >= 90 
                                ? "text-warning border-warning" 
                                : "text-destructive border-destructive"
                            }`}
                          >
                            {parseFloat(team.successRate) >= 95 
                              ? "Excellent" 
                              : parseFloat(team.successRate) >= 90 
                              ? "Good" 
                              : "Needs Improvement"
                            }
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Insights */}
        <Card className="shadow-lg border-0 rounded-xl bg-gradient-to-br from-white/95 to-gray-50/80 dark:from-gray-900/95 dark:to-gray-800/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Key Insights</CardTitle>
            <CardDescription>
              Data-driven recommendations for process improvement
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-4 border rounded-lg bg-success/5 border-success/20">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-5 w-5 text-success" />
                  <h4 className="font-semibold text-success">Performance Improvement</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Deployment success rate increased by 12% over the last quarter, showing improved process maturity.
                </p>
              </div>

              <div className="p-4 border rounded-lg bg-warning/5 border-warning/20">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="h-5 w-5 text-warning" />
                  <h4 className="font-semibold text-warning">Optimization Opportunity</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Security team approval times are 40% higher than average. Consider streamlining the security review process.
                </p>
              </div>

              <div className="p-4 border rounded-lg bg-primary/5 border-primary/20">
                <div className="flex items-center gap-2 mb-2">
                  <Target className="h-5 w-5 text-primary" />
                  <h4 className="font-semibold text-primary">Goal Achievement</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  On track to exceed quarterly deployment target by 15%. Feature releases are the primary driver.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default ModernAnalytics;