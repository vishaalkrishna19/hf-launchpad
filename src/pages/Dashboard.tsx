import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Target, Clock } from "lucide-react";

import { StatsCard } from "@/components/ui/stats-card";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Search, Filter, Eye, Edit, MoreHorizontal, Lightbulb, TrendingUp, Users, BarChart3, Package, Wrench, Calendar, User, Github, ExternalLink } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const stats = [
	{
		title: "Tasks Due Today",
		value: "12",
		change: "3 overdue",
		trend: "down" as const,
		icon: "Clock",
		color: "text-red-600",
	},
	{
		title: "Active Deployments",
		value: "7",
		change: "2 deploying now",
		trend: "up" as const,
		icon: "TrendingUp",
		color: "text-green-600",
	},
	{
		title: "Pending Reviews",
		value: "15",
		change: "+5 since yesterday",
		trend: "up" as const,
		icon: "Target",
		color: "text-orange-600",
	},
	{
		title: "Ongoing Projects",
		value: "4",
		change: "3 near completion",
		trend: "up" as const,
		icon: "Wrench",
		color: "text-blue-600",
	},
];

// Chart data
const projectTimelineData = [
	{ month: 'Sep', products: 7, projects: 2, ideas: 8 },
	{ month: 'Oct', products: 8, projects: 3, ideas: 10 },
	{ month: 'Nov', products: 8, projects: 4, ideas: 12 },
	{ month: 'Dec', products: 9, projects: 4, ideas: 15 },
	{ month: 'Jan', products: 9, projects: 4, ideas: 4 },
];

const completionTrendData = [
	{ week: 'Week 1', completed: 0 },
	{ week: 'Week 2', completed: 1 },
	{ week: 'Week 3', completed: 2 },
	{ week: 'Week 4', completed: 5 },
];

const productStatusData = [
	{ name: 'Active Products', value: 9, color: '#10b981' },
	{ name: 'In Development', value: 4, color: '#f59e0b' },
	{ name: 'Planning Phase', value: 4, color: '#3b82f6' },
];

// Dynamic operational chart data
const operationalTimelineData = [
  { month: 'Sep', tasks: 120, deployments: 8, reviews: 30 },
  { month: 'Oct', tasks: 140, deployments: 10, reviews: 35 },
  { month: 'Nov', tasks: 160, deployments: 12, reviews: 40 },
  { month: 'Dec', tasks: 180, deployments: 15, reviews: 45 },
  { month: 'Jan', tasks: 90, deployments: 7, reviews: 20 },
];

// Mock recent activities data
const recentActivities = [
	{
		id: 1,
		type: 'product',
		name: 'Zero Q Platform',
		action: 'Deployment completed',
		owner: 'Sarah Chen',
		timestamp: '2 hours ago',
		status: 'Completed'
	},
	{
		id: 2,
		type: 'idea',
		name: 'Voice-to-Text Integration',
		action: 'Moved to technical review',
		owner: 'John Doe',
		timestamp: '4 hours ago',
		status: 'In Review'
	},
	{
		id: 3,
		type: 'project',
		name: 'Mobile App Enhancement',
		action: 'Progress updated to 75%',
		owner: 'Mike Johnson',
		timestamp: '6 hours ago',
		status: 'In Progress'
	},
	{
		id: 4,
		type: 'product',
		name: 'Business Intelligence',
		action: 'Version v3.5.0 released',
		owner: 'Lisa Wang',
		timestamp: '1 day ago',
		status: 'Released'
	},
	{
		id: 5,
		type: 'idea',
		name: 'Customer Sentiment Analysis',
		action: 'Approved for development',
		owner: 'Amy Wilson',
		timestamp: '1 day ago',
		status: 'Approved'
	}
];

const Dashboard = () => {
	const [searchTerm, setSearchTerm] = useState("");
	const [filterStatus, setFilterStatus] = useState("all");
	const navigate = useNavigate();

	const filteredActivities = recentActivities.filter((activity) => {
		const matchesSearch =
			activity.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			activity.owner.toLowerCase().includes(searchTerm.toLowerCase());
		const matchesFilter = filterStatus === "all" || activity.status === filterStatus;
		return matchesSearch && matchesFilter;
	});

	const getStatusColor = (status: string) => {
		const colors = {
			Planning: "secondary",
			"Ready for Registration": "warning",
			"In Approval": "chart-2",
			Scheduled: "primary",
			Deployed: "success",
			Rollback: "destructive",
		};
		return colors[status as keyof typeof colors] || "secondary";
	};

	const getPriorityColor = (priority: string) => {
		const colors = {
			Low: "secondary",
			Medium: "warning",
			High: "chart-2",
			Critical: "destructive",
		};
		return colors[priority as keyof typeof colors] || "secondary";
	};

	return (
		<div className="min-h-screen bg-background">
			<main className="container mx-auto px-4 pt-2 pb-8 animate-fade-in">
				{/* Welcome Section */}
				<div className="mb-8">
					<h1 className="text-3xl font-medium text-foreground mb-2">
						Welcome back, Vishaal Krishna 👋
					</h1>
					<p className="text-muted-foreground">
						Here&apos;s what&apos;s happening with your projects today.
					</p>
				</div>

				{/* Stats Cards */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
					{stats.map((stat, index) => (
						<div
							key={stat.title}
							className="animate-slide-in"
							style={{ animationDelay: `${index * 100}ms` }}
						>
							<StatsCard {...stat} />
						</div>
					))}
				</div>

				{/* Analytics Charts Section */}
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
					{/* Product Development Timeline */}
					<Card className="shadow-lg bg-gradient-to-br from-white to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border-blue-200 dark:border-blue-800">
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<BarChart3 className="h-5 w-5 text-blue-600" />
								Operational Activity Timeline
							</CardTitle>
							<CardDescription>
								Monthly trends for tasks completed, deployments, and reviews
							</CardDescription>
						</CardHeader>
						<CardContent>
							<ResponsiveContainer width="100%" height={300}>
								<AreaChart data={operationalTimelineData}>
									<defs>
										<linearGradient id="tasksGradient" x1="0" y1="0" x2="0" y2="1">
											<stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
											<stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
										</linearGradient>
										<linearGradient id="deploymentsGradient" x1="0" y1="0" x2="0" y2="1">
											<stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
											<stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
										</linearGradient>
										<linearGradient id="reviewsGradient" x1="0" y1="0" x2="0" y2="1">
											<stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
											<stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
										</linearGradient>
									</defs>
									<CartesianGrid strokeDasharray="3 3" className="stroke-border" />
									<XAxis dataKey="month" className="stroke-muted-foreground" />
									<YAxis className="stroke-muted-foreground" />
									<Tooltip 
										contentStyle={{ 
											backgroundColor: 'hsl(var(--card))', 
											border: '1px solid hsl(var(--border))', 
											borderRadius: '8px',
											boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
											color: 'hsl(var(--card-foreground))'
										}} 
									/>
									<Area 
										type="monotone" 
										dataKey="tasks" 
										stroke="#3b82f6" 
										strokeWidth={2}
										fill="url(#tasksGradient)" 
										name="Tasks Completed"
									/>
									<Area 
										type="monotone" 
										dataKey="deployments" 
										stroke="#f59e0b" 
										strokeWidth={2}
										fill="url(#deploymentsGradient)" 
										name="Deployments"
									/>
									<Area 
										type="monotone" 
										dataKey="reviews" 
										stroke="#10b981" 
										strokeWidth={2}
										fill="url(#reviewsGradient)" 
										name="Reviews"
									/>
								</AreaChart>
							</ResponsiveContainer>
						</CardContent>
					</Card>

					{/* Product Status Distribution */}
					<Card className="shadow-lg bg-gradient-to-br from-white to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border-purple-200 dark:border-purple-800">
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<Package className="h-5 w-5 text-purple-600" />
								Product Portfolio Status
							</CardTitle>
							<CardDescription>
								Current distribution of product development stages
							</CardDescription>
						</CardHeader>
						<CardContent>
							<div className="flex items-center justify-between">
								<ResponsiveContainer width="60%" height={300}>
									<PieChart>
										<Pie
											data={productStatusData}
											cx="50%"
											cy="50%"
											innerRadius={60}
											outerRadius={100}
											paddingAngle={5}
											dataKey="value"
										>
											{productStatusData.map((entry, index) => (
												<Cell key={`cell-${index}`} fill={entry.color} />
											))}
										</Pie>
										<Tooltip 
											contentStyle={{ 
												backgroundColor: 'hsl(var(--card))', 
												border: '1px solid hsl(var(--border))', 
												borderRadius: '8px',
												color: 'hsl(var(--card-foreground))'
											}} 
										/>
									</PieChart>
								</ResponsiveContainer>
								<div className="space-y-3">
									{productStatusData.map((entry, index) => (
										<div key={index} className="flex items-center gap-3">
											<div 
												className="w-3 h-3 rounded-full" 
												style={{ backgroundColor: entry.color }}
											></div>
											<div>
												<div className="text-sm font-medium text-foreground">{entry.name}</div>
												<div className="text-2xl font-bold" style={{ color: entry.color }}>
													{entry.value}
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Completion Trend Chart */}
				<Card className="shadow-lg mb-8 bg-gradient-to-r from-white to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-200 dark:border-green-800">
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<TrendingUp className="h-5 w-5 text-green-600" />
							Weekly Completion Trend
						</CardTitle>
						<CardDescription>
							Track the completion rate of projects and ideas over time
						</CardDescription>
					</CardHeader>
					<CardContent>
						<ResponsiveContainer width="100%" height={200}>
							<AreaChart data={completionTrendData}>
								<defs>
									<linearGradient id="completedGradient" x1="0" y1="0" x2="0" y2="1">
										<stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
										<stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
									</linearGradient>
								</defs>
								<CartesianGrid strokeDasharray="3 3" className="stroke-border" />
								<XAxis dataKey="week" className="stroke-muted-foreground" />
								<YAxis className="stroke-muted-foreground" />
								<Tooltip 
									contentStyle={{ 
										backgroundColor: 'hsl(var(--card))', 
										border: '1px solid hsl(var(--border))', 
										borderRadius: '8px',
										boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
										color: 'hsl(var(--card-foreground))'
									}} 
								/>
								<Area 
									type="monotone" 
									dataKey="completed" 
									stroke="#10b981" 
									strokeWidth={3}
									fill="url(#completedGradient)" 
								/>
							</AreaChart>
						</ResponsiveContainer>
					</CardContent>
				</Card>

				{/* Launch Planning Section */}
				<Card className="shadow-md mb-8 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/20 dark:to-red-950/20 border-orange-200">
					<CardHeader>
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-3">
								<div className="p-3 bg-[#ff5a00] rounded-lg">
									<Lightbulb className="h-6 w-6 text-white" />
								</div>
								<div>
									<CardTitle className="text-xl">
										Start Planning Your Next Launch
									</CardTitle>
									<CardDescription>
										Strategic planning phase for new product features and
										initiatives
									</CardDescription>
								</div>
							</div>
							<Button
								onClick={() => navigate("/launch-plan")}
								className="bg-[#ff5a00] hover:bg-[#e54f00] text-white"
							>
								<Plus className="h-4 w-4 mr-2" />
								Start Planning
							</Button>
						</div>
					</CardHeader>
					<CardContent>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
							<div className="flex items-center gap-3">
								<TrendingUp className="h-5 w-5 text-[#ff5a00]" />
								<div>
									<div className="font-medium">Market Analysis</div>
									<div className="text-sm text-muted-foreground">
										AI-powered competitive insights
									</div>
								</div>
							</div>
							<div className="flex items-center gap-3">
								<Users className="h-5 w-5 text-[#ff5a00]" />
								<div>
									<div className="font-medium">Team Coordination</div>
									<div className="text-sm text-muted-foreground">
										Cross-functional planning tools
									</div>
								</div>
							</div>
							<div className="flex items-center gap-3">
								<BarChart3 className="h-5 w-5 text-[#ff5a00]" />
								<div>
									<div className="font-medium">Success Prediction</div>
									<div className="text-sm text-muted-foreground">
										ML-based outcome forecasting
									</div>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>

				{/* Recent Activities Section */}
				<Card className="shadow-md">
					<CardHeader>
						<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
							<div>
								<CardTitle className="text-xl font-semibold">
									Recent Activities
								</CardTitle>
								<CardDescription>
									Track latest updates across products, projects, and ideas
								</CardDescription>
							</div>
							<div className="flex gap-2">
								<Button
									onClick={() => navigate("/ideas-registry")}
									variant="outline"
									className="w-full sm:w-auto"
								>
									<Package className="h-4 w-4 mr-2" />
									View Registry
								</Button>
								<Button
									onClick={() => navigate("/new-registration")}
									className="bg-[#ff5a00] hover:bg-[#e54f00] text-white w-full sm:w-auto"
								>
									<Plus className="h-4 w-4 mr-2" />
									New Idea
								</Button>
							</div>
						</div>
					</CardHeader>

					<CardContent>
						{/* Filters */}
						<div className="flex flex-col sm:flex-row gap-4 mb-6">
							<div className="relative flex-1">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
								<Input
									placeholder="Search activities..."
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									className="pl-10"
								/>
							</div>
							<Select
								value={filterStatus}
								onValueChange={setFilterStatus}
							>
								<SelectTrigger className="w-full sm:w-48">
									<Filter className="h-4 w-4 mr-2" />
									<SelectValue placeholder="Filter by status" />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="all">All Activities</SelectItem>
									<SelectItem value="Completed">Completed</SelectItem>
									<SelectItem value="In Progress">In Progress</SelectItem>
									<SelectItem value="In Review">In Review</SelectItem>
									<SelectItem value="Released">Released</SelectItem>
									<SelectItem value="Approved">Approved</SelectItem>
								</SelectContent>
							</Select>
						</div>

						{/* Activities List */}
						<div className="space-y-4">
							{filteredActivities.map((activity) => (
								<div
									key={activity.id}
									className="flex items-center gap-4 p-4 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
									onClick={() => {
										if (activity.type === 'product') navigate(`/product-details/${activity.id}`);
										else if (activity.type === 'project') navigate(`/project-details/${activity.id}`);
										else if (activity.type === 'idea') navigate(`/idea-details/${activity.id}`);
									}}
								>
									<div className="flex-shrink-0">
										{activity.type === 'product' && (
											<div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-lg flex items-center justify-center">
												<Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
											</div>
										)}
										{activity.type === 'project' && (
											<div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-lg flex items-center justify-center">
												<Wrench className="h-5 w-5 text-orange-600 dark:text-orange-400" />
											</div>
										)}
										{activity.type === 'idea' && (
											<div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-lg flex items-center justify-center">
												<Lightbulb className="h-5 w-5 text-purple-600 dark:text-purple-400" />
											</div>
										)}
									</div>
									
									<div className="flex-1">
										<div className="flex items-center justify-between">
											<h4 className="font-medium">{activity.name}</h4>
											<Badge
												variant="outline"
												className={`text-xs ${
													activity.status === 'Completed' ? 'border-green-200 dark:border-green-800 text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/20' :
													activity.status === 'In Progress' ? 'border-orange-200 dark:border-orange-800 text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/20' :
													activity.status === 'In Review' ? 'border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/20' :
													activity.status === 'Released' ? 'border-purple-200 dark:border-purple-800 text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/20' :
													'border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-950/20'
												}`}
											>
												{activity.status}
											</Badge>
										</div>
										<p className="text-sm text-muted-foreground">{activity.action}</p>
										<div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
											<div className="flex items-center gap-1">
												<User className="h-3 w-3" />
												<span>{activity.owner}</span>
											</div>
											<div className="flex items-center gap-1">
												<Calendar className="h-3 w-3" />
												<span>{activity.timestamp}</span>
											</div>
										</div>
									</div>

									<div className="flex-shrink-0">
										<Button variant="ghost" size="icon" className="h-8 w-8">
											<ExternalLink className="h-4 w-4" />
										</Button>
									</div>
								</div>
							))}
						</div>

						{filteredActivities.length === 0 && (
							<div className="text-center py-12">
								<div className="text-muted-foreground mb-4">
									No activities found matching your criteria.
								</div>
								<Button
									onClick={() => navigate("/ideas-registry")}
									className="bg-[#ff5a00] hover:bg-[#e54f00] text-white"
								>
									<Package className="h-4 w-4 mr-2" />
									Explore Product Registry
								</Button>
							</div>
						)}
					</CardContent>
				</Card>
			</main>
		</div>
	);
};

export default Dashboard;