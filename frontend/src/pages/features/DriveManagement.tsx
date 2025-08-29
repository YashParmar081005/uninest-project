import { useState } from "react"
import { 
  Calendar, 
  Building2, 
  Users, 
  Plus, 
  Search, 
  Filter,
  Eye,
  Edit,
  Trash2,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle
} from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeToggle } from "@/components/theme-toggle"
import { Link } from "react-router-dom"

const drives = [
  {
    id: 1,
    title: "Software Engineer - Full Stack",
    company: "TechCorp Solutions",
    companyLogo: "TC",
    university: "MIT University",
    status: "Active",
    applications: 89,
    shortlisted: 23,
    hired: 0,
    deadline: "2024-03-20",
    salary: "₹8-12 LPA",
    requirements: ["React", "Node.js", "Python", "AWS"],
    description: "Looking for passionate full-stack developers to join our growing team.",
    cgpaRequired: 7.5,
    eligibleBranches: ["CSE", "IT", "ECE"],
  },
  {
    id: 2,
    title: "Data Scientist",
    company: "DataFlow Systems",
    companyLogo: "DF",
    university: "Stanford College",
    status: "Screening",
    applications: 67,
    shortlisted: 18,
    hired: 0,
    deadline: "2024-03-18",
    salary: "₹10-15 LPA",
    requirements: ["Python", "Machine Learning", "SQL", "Statistics"],
    description: "Join our data science team to work on cutting-edge AI projects.",
    cgpaRequired: 8.0,
    eligibleBranches: ["CSE", "IT", "Mathematics"],
  },
  {
    id: 3,
    title: "Frontend Developer",
    company: "CloudTech Innovations",
    companyLogo: "CT",
    university: "Tech Institute",
    status: "Completed",
    applications: 45,
    shortlisted: 12,
    hired: 8,
    deadline: "2024-03-10",
    salary: "₹6-9 LPA",
    requirements: ["React", "JavaScript", "HTML/CSS", "TypeScript"],
    description: "Create amazing user experiences with modern web technologies.",
    cgpaRequired: 7.0,
    eligibleBranches: ["CSE", "IT"],
  },
]

const upcomingDrives = [
  {
    id: 4,
    title: "Backend Developer",
    company: "ServerTech Ltd",
    scheduledDate: "2024-03-25",
    status: "Scheduled",
  },
  {
    id: 5,
    title: "DevOps Engineer",
    company: "CloudOps Inc",
    scheduledDate: "2024-03-28",
    status: "Draft",
  },
]

export default function DriveManagement() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTab, setSelectedTab] = useState("active")

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Active":
        return <Clock className="h-4 w-4" />
      case "Completed":
        return <CheckCircle className="h-4 w-4" />
      case "Screening":
        return <AlertTriangle className="h-4 w-4" />
      default:
        return <XCircle className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "default"
      case "Completed":
        return "outline"
      case "Screening":
        return "secondary"
      default:
        return "destructive"
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-card border-b">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">UniNest</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-lg font-semibold">Drive Management</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search drives..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <ThemeToggle />
            <Button variant="hero" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Create Drive
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6">
        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <div className="flex items-center justify-between mb-6">
            <TabsList className="grid w-fit grid-cols-4">
              <TabsTrigger value="active">Active Drives</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="drafts">Drafts</TabsTrigger>
            </TabsList>
            
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                Filter
              </Button>
              <Button variant="outline" size="sm">
                Export
              </Button>
            </div>
          </div>

          <TabsContent value="active" className="space-y-6">
            <div className="grid gap-6">
              {drives.filter(drive => drive.status === "Active" || drive.status === "Screening").map((drive) => (
                <Card key={drive.id} className="hover:shadow-lg transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold">
                          {drive.companyLogo}
                        </div>
                        <div>
                          <CardTitle className="text-xl">{drive.title}</CardTitle>
                          <CardDescription className="flex items-center space-x-2">
                            <Building2 className="h-4 w-4" />
                            <span>{drive.company}</span>
                            <span>•</span>
                            <span>{drive.university}</span>
                          </CardDescription>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant={getStatusColor(drive.status)} className="flex items-center space-x-1">
                          {getStatusIcon(drive.status)}
                          <span>{drive.status}</span>
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{drive.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-primary">{drive.applications}</div>
                        <div className="text-sm text-muted-foreground">Applications</div>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-warning">{drive.shortlisted}</div>
                        <div className="text-sm text-muted-foreground">Shortlisted</div>
                      </div>
                      <div className="p-4 bg-muted/50 rounded-lg">
                        <div className="text-2xl font-bold text-success">{drive.hired}</div>
                        <div className="text-sm text-muted-foreground">Hired</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Salary:</span>
                        <span className="font-semibold">{drive.salary}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Deadline:</span>
                        <span className="font-semibold">{drive.deadline}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Min CGPA:</span>
                        <span className="font-semibold">{drive.cgpaRequired}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm font-medium">Required Skills:</div>
                      <div className="flex flex-wrap gap-2">
                        {drive.requirements.map((req, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {req}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="text-sm font-medium">Eligible Branches:</div>
                      <div className="flex flex-wrap gap-2">
                        {drive.eligibleBranches.map((branch, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {branch}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex space-x-2 pt-4 border-t">
                      <Button variant="outline" size="sm">
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="outline" size="sm">
                        <Users className="h-4 w-4 mr-2" />
                        View Applications
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                      <Button variant="destructive" size="sm">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="completed" className="space-y-6">
            <div className="grid gap-6">
              {drives.filter(drive => drive.status === "Completed").map((drive) => (
                <Card key={drive.id} className="opacity-80">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-card rounded-lg flex items-center justify-center text-muted-foreground font-bold border">
                          {drive.companyLogo}
                        </div>
                        <div>
                          <CardTitle className="text-xl">{drive.title}</CardTitle>
                          <CardDescription className="flex items-center space-x-2">
                            <Building2 className="h-4 w-4" />
                            <span>{drive.company}</span>
                            <span>•</span>
                            <span>Completed on {drive.deadline}</span>
                          </CardDescription>
                        </div>
                      </div>
                      <Badge variant="outline" className="flex items-center space-x-1">
                        <CheckCircle className="h-4 w-4" />
                        <span>Completed</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold">{drive.applications}</div>
                        <div className="text-sm text-muted-foreground">Total Applications</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold">{drive.shortlisted}</div>
                        <div className="text-sm text-muted-foreground">Shortlisted</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-success">{drive.hired}</div>
                        <div className="text-sm text-muted-foreground">Successfully Hired</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="upcoming" className="space-y-6">
            <div className="grid gap-4">
              {upcomingDrives.map((drive) => (
                <Card key={drive.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{drive.title}</div>
                        <div className="text-sm text-muted-foreground">
                          {drive.company} • Scheduled for {drive.scheduledDate}
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">{drive.status}</Badge>
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="drafts">
            <Card>
              <CardContent className="p-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Draft Drives</h3>
                <p className="text-muted-foreground mb-4">Create a new drive to get started</p>
                <Button variant="hero">
                  <Plus className="h-4 w-4 mr-2" />
                  Create New Drive
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}