import { Home, Lightbulb, Brain, FileText, CheckCircle, Puzzle, Settings, Menu, X, Target, PlusCircle, Link, LayoutDashboard } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { Button } from '../ui/button';
import { useState } from 'react';
import happyfoxLogo from '@/assets/happyfox-logo.png';

const navigationItems = [
	{ name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
	{ name: 'Ideas Registry', href: '/ideas-registry', icon: Lightbulb },
	{ name: 'Launch Planning', href: '/launch-plan', icon: Target },
	{ name: 'New Registration', href: '/new-registration', icon: PlusCircle },
	{ name: 'My Submissions', href: '/submissions', icon: FileText },
	{ name: 'Approvals', href: '/approvals', icon: CheckCircle },
	{ name: 'Integrations', href: '/integrations', icon: Link },
	{ name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
	const [collapsed, setCollapsed] = useState(false);
	const [mobileOpen, setMobileOpen] = useState(false);

	return (
		<>
			{/* Mobile backdrop */}
			{mobileOpen && (
				<div
					className="fixed inset-0 bg-black/50 z-40 md:hidden"
					onClick={() => setMobileOpen(false)}
				/>
			)}

			{/* Mobile menu button */}
			<Button
				variant="ghost"
				size="icon"
				className="fixed top-4 left-4 z-50 md:hidden"
				onClick={() => setMobileOpen(!mobileOpen)}
			>
				{mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
			</Button>

			{/* Sidebar */}
			<div className={`
        fixed left-0 top-0 h-full bg-sidebar z-50 transition-all duration-300 ease-in-out
        ${collapsed ? 'w-16' : 'w-64'}
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
				{/* Logo section */}
				<div className={`${collapsed ? 'p-3' : 'p-6'} border-b border-sidebar-border`}>
					<div className={`flex items-center ${collapsed ? 'justify-center' : 'space-x-3'}`}>
						<div className="w-10 h-10 flex items-center justify-center flex-shrink-0">
							<img
								src='/logo.svg'
								alt="HappyFox"
								className="w-10 h-10 object-contain"
							/>
						</div>
						{!collapsed && (
							<div>
								<h1 className="text-white text-lg font-medium">HF LaunchPad</h1>
								<p className="text-sidebar-foreground/70 text-xs">PLL Registration</p>
							</div>
						)}
					</div>
				</div>

				{/* Navigation */}
				<nav className="p-4 space-y-2">
					{navigationItems.map((item) => (
						<NavLink
							key={item.name}
							to={item.href}
							className={({ isActive }) =>
								`flex items-center ${collapsed ? 'justify-center px-3' : 'space-x-3 px-3'} py-2.5 rounded-sm text-sm transition-all duration-200 ${
									isActive
										? 'bg-white/30 text-white'
										: 'text-sidebar-foreground hover:bg-sidebar-foreground/10'
								}`
							}
							onClick={() => setMobileOpen(false)}
						>
							<item.icon className="h-5 w-5 flex-shrink-0" />
							{!collapsed && <span>{item.name}</span>}
						</NavLink>
					))}
				</nav>

				{/* Collapse toggle - desktop only */}
				<div className="absolute bottom-4 left-4 hidden md:block">
					<Button
						variant="ghost"
						size="icon"
						onClick={() => setCollapsed(!collapsed)}
						className="text-sidebar-foreground hover:bg-sidebar-foreground/10"
					>
						<Menu className="h-4 w-4" />
					</Button>
				</div>
			</div>

			{/* Spacer for main content - desktop only */}
			<div className={`hidden md:block transition-all duration-300 ${collapsed ? 'w-16' : 'w-64'}`} />
		</>
	);
}