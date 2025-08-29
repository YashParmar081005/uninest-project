import { useState } from "react"
import { 
  GraduationCap, 
  Users, 
  Building2, 
  Calendar, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Plus,
  Search,
  Filter
} from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { Link } from "react-router-dom"

const stats = [
  {
    title: "Total Students",
    value: "2,847",
    change: "+12%",
    icon: Users,
    color: "text-primary",
  },
  {
    title: "Active Drives",
    value: "24",
    change: "+3",
    icon: Calendar,
    color: "text-success",
  },
  {
    title: "Partner Companies",
    value: "156",
    change: "+8",
    icon: Building2,
    color: "text-secondary",
  },
  {
    title: "Placement Rate",
    value: "89%",
    change: "+5%",
    icon: TrendingUp,
    color: "text-accent",
  },
]

const recentDrives = [
  {
    id: 1,
    company: "TechCorp Solutions",
    role: "Software Engineer",
    students: 45,
    status: "Active",
    deadline: "2024-03-15",
  },
  {
    id: 2,
    company: "DataFlow Systems",
    role: "Data Analyst",
    students: 32,
    status: "Pending",
    deadline: "2024-03-20",
  },
  {
    id: 3,
    company: "CloudTech Innovations",
    role: "Full Stack Developer",
    students: 67,
    status: "Completed",
    deadline: "2024-03-10",
  },
]

const pendingRequests = [
  {
    id: 1,
    type: "Student Verification",
    student: "John Doe",
    department: "Computer Science",
    submitted: "2024-03-12",
  },
  {
    id: 2,
    type: "Company Registration",
    company: "AI Solutions Ltd",
    contact: "hr@aisolutions.com",
    submitted: "2024-03-11",
  },
]

export default function UniversityDashboard() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-card border-b">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">UniNest</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-lg font-semibold">University Dashboard</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students, drives..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <ThemeToggle />
            <Button variant="hero" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              New Drive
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
                      {stat.change} from last month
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
          {/* Recent Drives */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Recent Placement Drives</CardTitle>
                  <CardDescription>Latest recruitment activities</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentDrives.map((drive) => (
                <div key={drive.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                  <div className="space-y-1">
                    <div className="font-semibold">{drive.company}</div>
                    <div className="text-sm text-muted-foreground">{drive.role}</div>
                    <div className="text-xs text-muted-foreground">
                      {drive.students} students applied • Deadline: {drive.deadline}
                    </div>
                  </div>
                  <div className="text-right space-y-2">
                    <Badge variant={
                      drive.status === "Active" ? "default" :
                      drive.status === "Pending" ? "secondary" : "outline"
                    }>
                      {drive.status}
                    </Badge>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full">
                View All Drives
              </Button>
            </CardContent>
          </Card>

          {/* Pending Requests */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="h-5 w-5 mr-2 text-warning" />
                Pending Requests
              </CardTitle>
              <CardDescription>Items requiring your attention</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingRequests.map((request) => (
                <div key={request.id} className="flex items-center justify-between p-4 rounded-lg border-l-4 border-l-warning bg-warning/5">
                  <div className="space-y-1">
                    <div className="font-semibold">{request.type}</div>
                    <div className="text-sm text-muted-foreground">
                      {request.student && `Student: ${request.student} (${request.department})`}
                      {request.company && `Company: ${request.company}`}
                      {request.contact && ` • ${request.contact}`}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Submitted: {request.submitted}
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="success">
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Approve
                    </Button>
                    <Button size="sm" variant="outline">
                      Review
                    </Button>
                  </div>
                </div>
              ))}
              <Button variant="ghost" className="w-full">
                View All Requests
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Frequently used features</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col space-y-2">
                <Users className="h-6 w-6" />
                <span>Add Students</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2">
                <Building2 className="h-6 w-6" />
                <span>Invite Company</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2">
                <Calendar className="h-6 w-6" />
                <span>Schedule Drive</span>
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
  )
}