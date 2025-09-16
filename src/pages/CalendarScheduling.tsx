import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  Clock, 
  Users, 
  MapPin, 
  AlertCircle,
  Plus,
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Bookmark,
  Video,
  CheckCircle
} from "lucide-react";

export default function CalendarScheduling() {
  const deployments = [
    {
      project: "Core Backend Update",
      date: "2024-01-20",
      time: "02:00 AM",
      duration: "4h",
      status: "Scheduled",
      team: "Backend Team",
      risk: "High"
    },
    {
      project: "Mobile App Release",
      date: "2024-01-22",
      time: "10:00 PM",
      duration: "2h",
      status: "Confirmed",
      team: "Mobile Team",
      risk: "Medium"
    },
    {
      project: "Database Migration",
      date: "2024-01-25",
      time: "01:00 AM",
      duration: "6h",
      status: "Pending Approval",
      team: "Infrastructure",
      risk: "Critical"
    }
  ];

  const resources = [
    {
      name: "Staging Environment",
      type: "Environment",
      availability: "Available",
      bookedBy: null,
      nextAvailable: "Now"
    },
    {
      name: "QA Test Suite",
      type: "Testing",
      availability: "Booked",
      bookedBy: "Mobile Team",
      nextAvailable: "Jan 23, 2:00 PM"
    },
    {
      name: "Security Review Slot",
      type: "Review",
      availability: "Available",
      bookedBy: null,
      nextAvailable: "Now"
    },
    {
      name: "Production DB Access",
      type: "Database",
      availability: "Maintenance",
      bookedBy: "DBA Team",
      nextAvailable: "Jan 21, 6:00 AM"
    }
  ];

  const meetings = [
    {
      title: "Sprint Planning Meeting",
      date: "2024-01-18",
      time: "10:00 AM",
      duration: "2h",
      attendees: 8,
      location: "Conference Room A",
      type: "Planning"
    },
    {
      title: "Architecture Review",
      date: "2024-01-19",
      time: "2:00 PM",
      duration: "1h",
      attendees: 5,
      location: "Virtual",
      type: "Review"
    },
    {
      title: "Security Assessment",
      date: "2024-01-20",
      time: "9:00 AM",
      duration: "1.5h",
      attendees: 4,
      location: "Security Lab",
      type: "Assessment"
    }
  ];

  const milestones = [
    {
      title: "Feature Freeze",
      date: "2024-01-25",
      project: "Mobile App v2.0",
      status: "Upcoming",
      dependencies: ["Code review complete", "Testing phase done"]
    },
    {
      title: "Security Audit Complete",
      date: "2024-01-30",
      project: "Core Backend",
      status: "On Track",
      dependencies: ["Penetration testing", "Compliance review"]
    },
    {
      title: "Beta Release",
      date: "2024-02-05",
      project: "Dashboard Redesign",
      status: "At Risk",
      dependencies: ["User testing", "Performance optimization"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-6 pt-2 pb-8 animate-fade-in">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-medium text-foreground mb-2">
            Calendar & Scheduling
          </h1>
          <p className="text-muted-foreground">
            Coordinate deployments, resources, meetings, and track project milestones.
          </p>
        </div>

        {/* Calendar Navigation */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="text-xl font-semibold">January 2024</h2>
            <Button variant="outline" size="sm">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">Today</Button>
            <Button className="hf-button-primary">
              <Plus className="h-4 w-4 mr-2" />
              Schedule Event
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="deployments" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="deployments" className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              Deployment Calendar
            </TabsTrigger>
            <TabsTrigger value="resources" className="flex items-center gap-2">
              <Bookmark className="h-4 w-4" />
              Resource Booking
            </TabsTrigger>
            <TabsTrigger value="meetings" className="flex items-center gap-2">
              <Video className="h-4 w-4" />
              Meeting Scheduler
            </TabsTrigger>
            <TabsTrigger value="milestones" className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Milestone Tracker
            </TabsTrigger>
          </TabsList>

          <TabsContent value="deployments" className="mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card className="shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CalendarDays className="h-5 w-5" />
                      Deployment Calendar
                    </CardTitle>
                    <CardDescription>
                      Visual timeline of all scheduled releases and maintenance windows
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-7 gap-2 mb-4">
                      {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                        <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
                          {day}
                        </div>
                      ))}
                    </div>
                    <div className="grid grid-cols-7 gap-2">
                      {Array.from({length: 35}, (_, i) => {
                        const day = i - 6; // Start from previous month
                        const hasEvent = [14, 16, 19, 22, 25].includes(day);
                        const isToday = day === 15;
                        
                        return (
                          <div 
                            key={i} 
                            className={`aspect-square flex items-center justify-center text-sm border rounded-lg cursor-pointer transition-colors ${
                              day < 1 || day > 31 ? 'text-muted-foreground bg-muted/20' :
                              isToday ? 'bg-primary text-primary-foreground' :
                              hasEvent ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 border-blue-300' :
                              'hover:bg-muted/50'
                            }`}
                          >
                            {day > 0 && day <= 31 ? day : ''}
                            {hasEvent && day > 0 && day <= 31 && (
                              <div className="absolute w-1 h-1 bg-blue-500 rounded-full mt-4" />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Upcoming Deployments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {deployments.map((deployment, index) => (
                        <div key={index} className="flex items-start gap-3 p-3 border rounded-lg">
                          <div className="p-2 rounded bg-blue-100 dark:bg-blue-900/20 flex-shrink-0">
                            <Calendar className="h-4 w-4 text-blue-600" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-sm truncate">{deployment.project}</h4>
                            <p className="text-xs text-muted-foreground">
                              {deployment.date} at {deployment.time}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${
                                  deployment.status === 'Confirmed' ? 'border-green-500 text-green-500' :
                                  deployment.status === 'Scheduled' ? 'border-blue-500 text-blue-500' :
                                  'border-yellow-500 text-yellow-500'
                                }`}
                              >
                                {deployment.status}
                              </Badge>
                              <Badge 
                                variant="outline" 
                                className={`text-xs ${
                                  deployment.risk === 'Critical' ? 'border-red-500 text-red-500' :
                                  deployment.risk === 'High' ? 'border-orange-500 text-orange-500' :
                                  'border-yellow-500 text-yellow-500'
                                }`}
                              >
                                {deployment.risk}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="resources" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bookmark className="h-5 w-5" />
                  Resource Booking
                </CardTitle>
                <CardDescription>
                  Reserve shared resources like test environments and review slots
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {resources.map((resource, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded bg-purple-100 dark:bg-purple-900/20">
                          <MapPin className="h-4 w-4 text-purple-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{resource.name}</h4>
                          <p className="text-sm text-muted-foreground">
                            {resource.type} • Next available: {resource.nextAvailable}
                          </p>
                          {resource.bookedBy && (
                            <p className="text-xs text-muted-foreground">
                              Currently booked by {resource.bookedBy}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge 
                          variant="outline" 
                          className={`${
                            resource.availability === 'Available' ? 'border-green-500 text-green-500' :
                            resource.availability === 'Booked' ? 'border-red-500 text-red-500' :
                            'border-yellow-500 text-yellow-500'
                          }`}
                        >
                          {resource.availability}
                        </Badge>
                        <Button 
                          variant="outline" 
                          size="sm"
                          disabled={resource.availability !== 'Available'}
                        >
                          {resource.availability === 'Available' ? 'Book Now' : 'View Schedule'}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="meetings" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Video className="h-5 w-5" />
                  Meeting Scheduler
                </CardTitle>
                <CardDescription>
                  Coordinate approval meetings and stakeholder reviews
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {meetings.map((meeting, index) => (
                    <div key={index} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded bg-green-100 dark:bg-green-900/20">
                          <Video className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <h4 className="font-medium">{meeting.title}</h4>
                          <p className="text-sm text-muted-foreground">
                            {meeting.date} at {meeting.time} • {meeting.duration}
                          </p>
                          <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <Users className="h-3 w-3" />
                              {meeting.attendees} attendees
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {meeting.location}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge variant="outline" className="text-xs">
                          {meeting.type}
                        </Badge>
                        <Button variant="outline" size="sm">
                          Join Meeting
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-6 border-t">
                  <Button className="hf-button-primary">
                    <Plus className="h-4 w-4 mr-2" />
                    Schedule New Meeting
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="milestones" className="mt-6">
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5" />
                  Milestone Tracker
                </CardTitle>
                <CardDescription>
                  Visual project timeline with key milestones and dependencies
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="relative">
                      <div className="flex items-start gap-4">
                        <div className={`p-2 rounded-full ${
                          milestone.status === 'On Track' ? 'bg-green-100 dark:bg-green-900/20' :
                          milestone.status === 'Upcoming' ? 'bg-blue-100 dark:bg-blue-900/20' :
                          'bg-red-100 dark:bg-red-900/20'
                        }`}>
                          {milestone.status === 'On Track' ? 
                            <CheckCircle className="h-4 w-4 text-green-600" /> :
                            milestone.status === 'Upcoming' ? 
                            <Clock className="h-4 w-4 text-blue-600" /> :
                            <AlertCircle className="h-4 w-4 text-red-600" />
                          }
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-medium">{milestone.title}</h4>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${
                                milestone.status === 'On Track' ? 'border-green-500 text-green-500' :
                                milestone.status === 'Upcoming' ? 'border-blue-500 text-blue-500' :
                                'border-red-500 text-red-500'
                              }`}
                            >
                              {milestone.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {milestone.project} • Due: {milestone.date}
                          </p>
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground font-medium">Dependencies:</p>
                            {milestone.dependencies.map((dep, i) => (
                              <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground">
                                <div className="w-1 h-1 rounded-full bg-muted-foreground" />
                                {dep}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      {index < milestones.length - 1 && (
                        <div className="absolute left-4 top-10 w-0.5 h-8 bg-border" />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}