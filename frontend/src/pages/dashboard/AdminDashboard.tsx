import { useState } from "react"
import { 
  Shield, 
  Users, 
  Building2, 
  GraduationCap,
  TrendingUp, 
  AlertTriangle,
  Activity,
  DollarSign,
  Search,
  Filter,
  Eye,
  Settings,
  Database,
  BarChart3
} from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { Link } from "react-router-dom"

const systemStats = [
  {
    title: "Total Universities",
    value: "127",
    change: "+8",
    icon: GraduationCap,
    color: "text-primary",
  },
  {
    title: "Active Students",
    value: "45,892",
    change: "+1,234",
    icon: Users,
    color: "text-success",
  },
  {
    title: "Partner Companies",
    value: "3,456",
    change: "+89",
    icon: Building2,
    color: "text-warning",
  },
  {
    title: "Monthly Revenue",
    value: "₹12.5L",
    change: "+15%",
    icon: DollarSign,
    color: "text-accent",
  },
]

const recentActivities = [
  {
    id: 1,
    type: "university",
    action: "New University Registration",
    details: "Tech University Mumbai requested access",
    time: "2 minutes ago",
    priority: "high",
  },
  {
    id: 2,
    type: "company",
    action: "Company Verification",
    details: "AI Solutions Ltd completed verification process",
    time: "15 minutes ago",
    priority: "medium",
  },
  {
    id: 3,
    type: "system",
    action: "High Traffic Alert",
    details: "Server load at 85% - scaling recommended",
    time: "1 hour ago",
    priority: "high",
  },
  {
    id: 4,
    type: "payment",
    action: "Payment Received",
    details: "Stanford College - Annual subscription renewed",
    time: "2 hours ago",
    priority: "low",
  },
]

const platformMetrics = [
  {
    name: "Active Sessions",
    value: "2,847",
    trend: "+12%",
    color: "success",
  },
  {
    name: "API Calls/min",
    value: "1,234",
    trend: "+5%",
    color: "primary",
  },
  {
    name: "Storage Used",
    value: "78%",
    trend: "+2%",
    color: "warning",
  },
  {
    name: "Error Rate",
    value: "0.02%",
    trend: "-45%",
    color: "success",
  },
]

const pendingApprovals = [
  {
    id: 1,
    type: "University",
    name: "Delhi Technical Institute",
    requester: "admin@dti.edu",
    submitted: "2024-03-12",
    status: "Pending Review",
  },
  {
    id: 2,
    type: "Company",
    name: "NextGen Technologies",
    requester: "hr@nextgen.com",
    submitted: "2024-03-11",
    status: "Document Verification",
  },
  {
    id: 3,
    type: "Feature Request",
    name: "Bulk Student Import API",
    requester: "MIT University",
    submitted: "2024-03-10",
    status: "Technical Review",
  },
]

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-card border-b border-destructive/20">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-secondary to-primary rounded-lg flex items-center justify-center">
                <Shield className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">UniNest</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-lg font-semibold">Admin Control Panel</h1>
            <Badge variant="destructive" className="text-xs">ADMIN</Badge>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search system wide..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <ThemeToggle />
            <Button variant="secondary" size="sm">
              <Settings className="h-4 w-4 mr-2" />
              System Settings
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* System Alert */}
        <div className="bg-gradient-to-r from-warning/10 via-warning/5 to-transparent border border-warning/20 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="h-5 w-5 text-warning" />
            <div>
              <div className="font-semibold text-warning">System Monitoring Active</div>
              <div className="text-sm text-muted-foreground">All systems operational • Last security scan: 2 hours ago</div>
            </div>
          </div>
        </div>

        {/* System Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {systemStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-success">
                      {stat.change} this month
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
          {/* Recent Activities */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2" />
                    System Activities
                  </CardTitle>
                  <CardDescription>Real-time platform monitoring</CardDescription>
                </div>
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-2" />
                  Filter
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className={`p-4 rounded-lg border-l-4 ${
                  activity.priority === "high" ? "border-l-destructive bg-destructive/5" :
                  activity.priority === "medium" ? "border-l-warning bg-warning/5" :
                  "border-l-success bg-success/5"
                }`}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-semibold text-sm">{activity.action}</div>
                    <Badge variant={
                      activity.priority === "high" ? "destructive" :
                      activity.priority === "medium" ? "secondary" : "outline"
                    } className="text-xs">
                      {activity.priority}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mb-2">{activity.details}</div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
              ))}
              <Button variant="ghost" className="w-full">
                View All Activities
              </Button>
            </CardContent>
          </Card>

          {/* Platform Metrics */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <BarChart3 className="h-5 w-5 mr-2" />
                Platform Health
              </CardTitle>
              <CardDescription>Real-time system metrics</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {platformMetrics.map((metric, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">{metric.name}</div>
                    <div className="text-sm text-muted-foreground">
                      <span className={`text-${metric.color}`}>{metric.trend}</span> vs last hour
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold">{metric.value}</div>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <Eye className="h-4 w-4 mr-2" />
                Detailed Analytics
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Pending Approvals */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
              Pending Approvals
            </CardTitle>
            <CardDescription>Items requiring administrative attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingApprovals.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 rounded-lg border hover:bg-accent/50 transition-colors">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline" className="text-xs">{item.type}</Badge>
                    <div className="font-semibold">{item.name}</div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Requested by: {item.requester} • {item.submitted}
                  </div>
                  <div className="text-xs text-muted-foreground">Status: {item.status}</div>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-1" />
                    Review
                  </Button>
                  <Button size="sm" variant="success">
                    Approve
                  </Button>
                  <Button size="sm" variant="destructive">
                    Reject
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* System Tools */}
        <Card>
          <CardHeader>
            <CardTitle>Administrative Tools</CardTitle>
            <CardDescription>System management and monitoring</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Button variant="outline" className="h-20 flex-col space-y-2">
                <Database className="h-6 w-6" />
                <span>Database</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2">
                <Users className="h-6 w-6" />
                <span>User Management</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2">
                <Shield className="h-6 w-6" />
                <span>Security</span>
              </Button>
              <Button variant="outline" className="h-20 flex-col space-y-2">
                <BarChart3 className="h-6 w-6" />
                <span>Reports</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}