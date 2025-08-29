import { useState } from "react"
import { 
  Users, 
  FileText, 
  Calendar, 
  Award, 
  TrendingUp, 
  Bell, 
  Target,
  Star,
  BookOpen,
  CheckCircle,
  Clock,
  AlertTriangle
} from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ThemeToggle } from "@/components/theme-toggle"
import { Link } from "react-router-dom"

const profileCompletion = {
  overall: 78,
  sections: [
    { name: "Personal Info", completed: true },
    { name: "Academic Details", completed: true },
    { name: "Skills", completed: true },
    { name: "Projects", completed: false },
    { name: "Experience", completed: false },
    { name: "Achievements", completed: true },
  ]
}

const appliedDrives = [
  {
    id: 1,
    company: "TechCorp Solutions",
    role: "Software Engineer",
    status: "Under Review",
    appliedDate: "2024-03-10",
    nextRound: "Technical Interview",
    salary: "₹8-12 LPA",
  },
  {
    id: 2,
    company: "DataFlow Systems", 
    role: "Data Analyst",
    status: "Shortlisted",
    appliedDate: "2024-03-08",
    nextRound: "HR Round",
    salary: "₹6-9 LPA",
  },
  {
    id: 3,
    company: "CloudTech Innovations",
    role: "Frontend Developer",
    status: "Rejected",
    appliedDate: "2024-03-05",
    nextRound: null,
    salary: "₹7-10 LPA",
  },
]

const availableDrives = [
  {
    id: 4,
    company: "AI Solutions Ltd",
    role: "Machine Learning Engineer",
    deadline: "2024-03-20",
    salary: "₹10-15 LPA",
    requirements: ["Python", "TensorFlow", "Statistics"],
    matchScore: 92,
  },
  {
    id: 5,
    company: "FinTech Innovations",
    role: "Full Stack Developer",
    deadline: "2024-03-18",
    salary: "₹8-12 LPA", 
    requirements: ["React", "Node.js", "MongoDB"],
    matchScore: 85,
  },
]

const notifications = [
  {
    id: 1,
    type: "interview",
    title: "Interview Scheduled",
    message: "TechCorp Solutions - Technical Round on March 15, 2024",
    time: "2 hours ago",
    urgent: true,
  },
  {
    id: 2,
    type: "result",
    title: "Application Update",
    message: "You've been shortlisted for DataFlow Systems",
    time: "1 day ago",
    urgent: false,
  },
]

export default function StudentDashboard() {
  const [selectedTab, setSelectedTab] = useState("overview")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-card border-b">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-secondary rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">UniNest</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-lg font-semibold">Student Dashboard</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full text-xs text-white flex items-center justify-center">
                2
              </span>
            </Button>
            <ThemeToggle />
            <Button variant="gradient" size="sm">
              <FileText className="h-4 w-4 mr-2" />
              Resume Builder
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-secondary text-white rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold mb-2">Welcome back, John!</h2>
              <p className="text-white/80">Ready to take the next step in your career journey?</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-white/80">Profile Completion</div>
              <div className="text-2xl font-bold">{profileCompletion.overall}%</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Completion */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="h-5 w-5 mr-2" />
                  Complete Your Profile
                </CardTitle>
                <CardDescription>
                  Increase your chances of getting noticed by companies
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={profileCompletion.overall} className="w-full" />
                <div className="grid grid-cols-2 gap-4">
                  {profileCompletion.sections.map((section, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      {section.completed ? (
                        <CheckCircle className="h-4 w-4 text-success" />
                      ) : (
                        <Clock className="h-4 w-4 text-warning" />
                      )}
                      <span className={`text-sm ${section.completed ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {section.name}
                      </span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm">
                  Complete Profile
                </Button>
              </CardContent>
            </Card>

            {/* Applied Drives */}
            <Card>
              <CardHeader>
                <CardTitle>Your Applications</CardTitle>
                <CardDescription>Track your placement drive applications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {appliedDrives.map((drive) => (
                  <div key={drive.id} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{drive.company}</div>
                        <div className="text-sm text-muted-foreground">{drive.role}</div>
                      </div>
                      <Badge variant={
                        drive.status === "Shortlisted" ? "default" :
                        drive.status === "Under Review" ? "secondary" : "destructive"
                      }>
                        {drive.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <span>Applied: {drive.appliedDate}</span>
                      <span>{drive.salary}</span>
                    </div>
                    {drive.nextRound && (
                      <div className="text-sm text-primary font-medium">
                        Next: {drive.nextRound}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Available Opportunities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Star className="h-5 w-5 mr-2 text-warning" />
                  Recommended for You
                </CardTitle>
                <CardDescription>AI-matched opportunities based on your profile</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {availableDrives.map((drive) => (
                  <div key={drive.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{drive.company}</div>
                        <div className="text-sm text-muted-foreground">{drive.role}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-success">{drive.matchScore}% Match</div>
                        <div className="text-xs text-muted-foreground">AI Score</div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {drive.requirements.map((req, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {req}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="text-sm text-muted-foreground">
                        Deadline: {drive.deadline} • {drive.salary}
                      </div>
                      <Button size="sm" variant="hero">
                        Apply Now
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Notifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Bell className="h-5 w-5 mr-2" />
                  Notifications
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className={`p-3 rounded-lg border-l-4 ${
                    notification.urgent ? 'border-l-destructive bg-destructive/5' : 'border-l-primary bg-primary/5'
                  }`}>
                    <div className="font-medium text-sm">{notification.title}</div>
                    <div className="text-xs text-muted-foreground mt-1">{notification.message}</div>
                    <div className="text-xs text-muted-foreground mt-2">{notification.time}</div>
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="w-full">
                  View All Notifications
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Your Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Applications</span>
                  <span className="font-semibold">3</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Interviews</span>
                  <span className="font-semibold">2</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Profile Views</span>
                  <span className="font-semibold">47</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Match Score</span>
                  <span className="font-semibold text-success">89%</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="h-4 w-4 mr-2" />
                  Update Resume
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <BookOpen className="h-4 w-4 mr-2" />
                  Skill Assessment
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Calendar className="h-4 w-4 mr-2" />
                  Mock Interview
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Award className="h-4 w-4 mr-2" />
                  Certificates
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}