import { useState } from "react"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Building2, 
  GraduationCap,
  Calendar,
  Target,
  Award,
  Download,
  Filter,
  RefreshCw
} from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ThemeToggle } from "@/components/theme-toggle"
import { Link } from "react-router-dom"

const overallStats = [
  {
    title: "Total Placements",
    value: "1,247",
    change: "+23%",
    icon: Award,
    color: "text-success",
  },
  {
    title: "Active Students",
    value: "3,456",
    change: "+12%",
    icon: Users,
    color: "text-primary",
  },
  {
    title: "Partner Companies",
    value: "89",
    change: "+8",
    icon: Building2,
    color: "text-warning",
  },
  {
    title: "Success Rate",
    value: "87%",
    change: "+5%",
    icon: Target,
    color: "text-accent",
  },
]

const placementTrends = [
  { month: "Jan", placements: 120, applications: 450 },
  { month: "Feb", placements: 150, applications: 520 },
  { month: "Mar", placements: 180, applications: 610 },
  { month: "Apr", placements: 200, applications: 680 },
  { month: "May", placements: 170, applications: 590 },
  { month: "Jun", placements: 220, applications: 750 },
]

const topCompanies = [
  { name: "TechCorp Solutions", hired: 45, offered: 67, successRate: 87 },
  { name: "DataFlow Systems", hired: 38, offered: 52, successRate: 73 },
  { name: "CloudTech Innovations", hired: 32, offered: 41, successRate: 78 },
  { name: "AI Solutions Ltd", hired: 28, offered: 35, successRate: 80 },
  { name: "NextGen Technologies", hired: 25, offered: 33, successRate: 76 },
]

const departmentStats = [
  { department: "Computer Science", students: 1200, placed: 1050, rate: 87.5 },
  { department: "Information Technology", students: 800, placed: 680, rate: 85.0 },
  { department: "Electronics", students: 600, placed: 480, rate: 80.0 },
  { department: "Mechanical", students: 500, placed: 375, rate: 75.0 },
  { department: "Civil", students: 400, placed: 280, rate: 70.0 },
]

const salaryRanges = [
  { range: "0-3 LPA", count: 180, percentage: 14 },
  { range: "3-6 LPA", count: 450, percentage: 36 },
  { range: "6-10 LPA", count: 380, percentage: 30 },
  { range: "10-15 LPA", count: 180, percentage: 15 },
  { range: "15+ LPA", count: 57, percentage: 5 },
]

const recentInsights = [
  {
    type: "success",
    title: "High Demand for AI Skills",
    description: "70% increase in demand for machine learning and AI-related positions",
    impact: "High",
  },
  {
    type: "warning",
    title: "Communication Skills Gap",
    description: "25% of students need improvement in soft skills for better placement rates",
    impact: "Medium",
  },
  {
    type: "info",
    title: "Remote Work Trend",
    description: "45% of new job offerings include remote work options",
    impact: "Low",
  },
]

export default function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("6months")
  const [selectedDepartment, setSelectedDepartment] = useState("all")

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-card border-b">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-lg flex items-center justify-center">
                <BarChart3 className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">UniNest</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-lg font-semibold">Analytics Dashboard</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1month">1 Month</SelectItem>
                <SelectItem value="3months">3 Months</SelectItem>
                <SelectItem value="6months">6 Months</SelectItem>
                <SelectItem value="1year">1 Year</SelectItem>
              </SelectContent>
            </Select>
            <ThemeToggle />
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Refresh
            </Button>
            <Button variant="hero" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {overallStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-lg transition-all duration-300">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-xs text-success">
                      {stat.change} vs last period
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

        <Tabs defaultValue="overview" className="w-full">
          <div className="flex items-center justify-between mb-6">
            <TabsList className="grid w-fit grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="placements">Placements</TabsTrigger>
              <TabsTrigger value="companies">Companies</TabsTrigger>
              <TabsTrigger value="departments">Departments</TabsTrigger>
              <TabsTrigger value="insights">AI Insights</TabsTrigger>
            </TabsList>
            
            <div className="flex space-x-2">
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="All Departments" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Departments</SelectItem>
                  <SelectItem value="cse">Computer Science</SelectItem>
                  <SelectItem value="it">Information Technology</SelectItem>
                  <SelectItem value="ece">Electronics</SelectItem>
                  <SelectItem value="mech">Mechanical</SelectItem>
                  <SelectItem value="civil">Civil</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
            </div>
          </div>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Placement Trends Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="h-5 w-5 mr-2" />
                    Placement Trends
                  </CardTitle>
                  <CardDescription>Monthly placement statistics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {placementTrends.map((trend, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-12 text-sm font-medium">{trend.month}</div>
                          <div className="flex-1">
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-primary rounded-full"
                                style={{ width: `${(trend.placements / 250) * 100}%` }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="text-sm font-medium">{trend.placements}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Salary Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Salary Distribution</CardTitle>
                  <CardDescription>Package ranges and student distribution</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {salaryRanges.map((range, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                          <div className="w-20 text-sm font-medium">{range.range}</div>
                          <div className="flex-1">
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-gradient-secondary rounded-full"
                                style={{ width: `${range.percentage}%` }}
                              />
                            </div>
                          </div>
                        </div>
                        <div className="text-sm font-medium">{range.count}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Department Performance */}
            <Card>
              <CardHeader>
                <CardTitle>Department Performance</CardTitle>
                <CardDescription>Placement rates by department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {departmentStats.map((dept, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="font-semibold">{dept.department}</div>
                        <Badge variant={dept.rate >= 85 ? "default" : dept.rate >= 75 ? "secondary" : "outline"}>
                          {dept.rate}%
                        </Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm text-muted-foreground">
                        <div>
                          <div className="font-medium text-foreground">{dept.students}</div>
                          <div>Total Students</div>
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{dept.placed}</div>
                          <div>Placed</div>
                        </div>
                        <div>
                          <div className="font-medium text-foreground">{dept.students - dept.placed}</div>
                          <div>Pending</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="companies" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Recruiting Companies</CardTitle>
                <CardDescription>Companies with highest hiring rates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topCompanies.map((company, index) => (
                    <div key={index} className="p-4 border rounded-lg hover:bg-accent/50 transition-colors">
                      <div className="flex items-center justify-between mb-3">
                        <div className="font-semibold">{company.name}</div>
                        <Badge variant="default">{company.successRate}% Success Rate</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <div className="font-medium text-success">{company.hired}</div>
                          <div className="text-muted-foreground">Hired</div>
                        </div>
                        <div>
                          <div className="font-medium">{company.offered}</div>
                          <div className="text-muted-foreground">Offers Made</div>
                        </div>
                        <div>
                          <div className="font-medium text-muted-foreground">{company.offered - company.hired}</div>
                          <div className="text-muted-foreground">Pending</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="insights" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentInsights.map((insight, index) => (
                <Card key={index} className={`border-l-4 ${
                  insight.type === "success" ? "border-l-success" :
                  insight.type === "warning" ? "border-l-warning" : "border-l-primary"
                }`}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{insight.title}</CardTitle>
                      <Badge variant={
                        insight.impact === "High" ? "destructive" :
                        insight.impact === "Medium" ? "secondary" : "outline"
                      }>
                        {insight.impact} Impact
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{insight.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="h-5 w-5 mr-2 text-warning" />
                  AI-Powered Recommendations
                </CardTitle>
                <CardDescription>Smart insights to improve placement outcomes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                  <div className="font-semibold text-primary mb-2">Skill Gap Analysis</div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Students lacking React.js skills have 40% lower placement rates in tech companies.
                  </p>
                  <Button variant="outline" size="sm">
                    View Skill Recommendations
                  </Button>
                </div>
                
                <div className="p-4 bg-success/5 border border-success/20 rounded-lg">
                  <div className="font-semibold text-success mb-2">Optimal Timing</div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Companies typically hire 30% more students in March-April period.
                  </p>
                  <Button variant="outline" size="sm">
                    Schedule Strategic Drives
                  </Button>
                </div>
                
                <div className="p-4 bg-warning/5 border border-warning/20 rounded-lg">
                  <div className="font-semibold text-warning mb-2">Interview Success Prediction</div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Students with CGPA &gt; 8.5 and 2+ projects have 85% interview success rate.
                  </p>
                  <Button variant="outline" size="sm">
                    Identify High-Potential Students
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}