import { useState } from "react"
import { 
  Building2, 
  Users, 
  Calendar, 
  Target, 
  TrendingUp, 
  Search, 
  Filter,
  Plus,
  Eye,
  Download,
  Star,
  Clock,
  CheckCircle
} from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { Link } from "react-router-dom"

const stats = [
  {
    title: "Active Drives",
    value: "8",
    change: "+2",
    icon: Calendar,
    color: "text-primary",
  },
  {
    title: "Total Applications",
    value: "342",
    change: "+23",
    icon: Users,
    color: "text-success",
  },
  {
    title: "Shortlisted",
    value: "67",
    change: "+12",
    icon: Target,
    color: "text-warning",
  },
  {
    title: "Hired",
    value: "15",
    change: "+5",
    icon: CheckCircle,
    color: "text-accent",
  },
]

const activeDrives = [
  {
    id: 1,
    role: "Software Engineer",
    university: "MIT University",
    applications: 89,
    shortlisted: 23,
    deadline: "2024-03-20",
    status: "Active",
    avgScore: 8.2,
  },
  {
    id: 2,
    role: "Data Scientist",
    university: "Stanford College",
    applications: 67,
    shortlisted: 18,
    deadline: "2024-03-18",
    status: "Screening",
    avgScore: 7.9,
  },
  {
    id: 3,
    role: "Frontend Developer",
    university: "Tech Institute",
    applications: 45,
    shortlisted: 12,
    deadline: "2024-03-25",
    status: "Active",
    avgScore: 7.6,
  },
]

const topCandidates = [
  {
    id: 1,
    name: "Alice Johnson",
    university: "MIT University",
    course: "Computer Science",
    cgpa: 9.2,
    skills: ["React", "Node.js", "Python"],
    aiScore: 94,
    experience: "2 Internships",
  },
  {
    id: 2,
    name: "Bob Smith",
    university: "Stanford College",
    course: "Data Science",
    cgpa: 8.8,
    skills: ["Python", "ML", "SQL"],
    aiScore: 91,
    experience: "Research Projects",
  },
  {
    id: 3,
    name: "Carol Davis",
    university: "Tech Institute",
    course: "Software Engineering",
    cgpa: 9.0,
    skills: ["JavaScript", "React", "AWS"],
    aiScore: 89,
    experience: "1 Internship",
  },
]

const upcomingInterviews = [
  {
    id: 1,
    candidate: "Alice Johnson",
    role: "Software Engineer",
    date: "2024-03-15",
    time: "10:00 AM",
    type: "Technical",
    status: "Confirmed",
  },
  {
    id: 2,
    candidate: "Bob Smith",
    role: "Data Scientist",
    date: "2024-03-15",
    time: "2:00 PM",
    type: "HR Round",
    status: "Pending",
  },
]

export default function CompanyDashboard() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-card border-b">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-success to-accent rounded-lg flex items-center justify-center">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">UniNest</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-lg font-semibold">Company Dashboard</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search candidates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <ThemeToggle />
            <Button variant="success" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Create Drive
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-success">
                      {stat.change} this week
                    </p>
                  </div>
                  <div className={`p-3 rounded-full bg-muted ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Active Drives */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Active Recruitment Drives</CardTitle>
                  <CardDescription>Monitor your ongoing placements</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {activeDrives.map((drive) => (
                <div key={drive.id} className="p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold">{drive.role}</div>
                    <Badge variant={drive.status === "Active" ? "default" : "secondary"}>
                      {drive.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-3">
                    {drive.university} • Deadline: {drive.deadline}
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <div className="font-medium">{drive.applications}</div>
                      <div className="text-muted-foreground">Applications</div>
                    </div>
                    <div>
                      <div className="font-medium">{drive.shortlisted}</div>
                      <div className="text-muted-foreground">Shortlisted</div>
                    </div>
                    <div>
                      <div className="font-medium text-success">{drive.avgScore}/10</div>
                      <div className="text-muted-foreground">Avg Score</div>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full">
                View All Drives
              </Button>
            </CardContent>
          </Card>

          {/* Top Candidates */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Star className="h-5 w-5 mr-2 text-warning" />
                Top AI-Matched Candidates
              </CardTitle>
              <CardDescription>Best fits for your requirements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {topCandidates.map((candidate) => (
                <div key={candidate.id} className="p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <div className="font-semibold">{candidate.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {candidate.course} • CGPA: {candidate.cgpa}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-success">{candidate.aiScore}%</div>
                      <div className="text-xs text-muted-foreground">AI Match</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {candidate.skills.map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-muted-foreground">
                      {candidate.university} • {candidate.experience}
                    </div>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4 mr-1" />
                        View
                      </Button>
                      <Button size="sm" variant="success">
                        Shortlist
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Interviews */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Clock className="h-5 w-5 mr-2" />
                Upcoming Interviews
              </CardTitle>
              <CardDescription>Your scheduled interviews</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingInterviews.map((interview) => (
                <div key={interview.id} className="p-4 rounded-lg border-l-4 border-l-primary bg-primary/5">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-semibold">{interview.candidate}</div>
                    <Badge variant={interview.status === "Confirmed" ? "default" : "secondary"}>
                      {interview.status}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">
                    {interview.role} • {interview.type} Interview
                  </div>
                  <div className="text-sm font-medium">
                    {interview.date} at {interview.time}
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full">
                View Calendar
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Frequently used features</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline" className="h-20 flex-col space-y-2">
                  <Plus className="h-6 w-6" />
                  <span>New Drive</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col space-y-2">
                  <Download className="h-6 w-6" />
                  <span>Download CVs</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col space-y-2">
                  <Calendar className="h-6 w-6" />
                  <span>Schedule Interviews</span>
                </Button>
                <Button variant="outline" className="h-20 flex-col space-y-2">
                  <TrendingUp className="h-6 w-6" />
                  <span>View Analytics</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}