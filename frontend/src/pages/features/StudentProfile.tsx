import { useState } from "react"
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar,
  Award,
  BookOpen,
  Briefcase,
  Star,
  Edit,
  Upload,
  Download,
  Eye,
  CheckCircle,
  AlertTriangle,
  FileText,
  Code
} from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ThemeToggle } from "@/components/theme-toggle"
import { Link } from "react-router-dom"

const studentData = {
  personalInfo: {
    name: "John Doe",
    email: "john.doe@university.edu",
    phone: "+91 9876543210",
    address: "123 Student Street, University City, State 12345",
    dateOfBirth: "1999-05-15",
    prn: "PRN2021CS001",
  },
  academic: {
    university: "MIT University",
    course: "B.Tech Computer Science",
    year: "Final Year",
    cgpa: 8.75,
    percentage: 87.5,
    semester: "8th Semester",
  },
  skills: {
    technical: ["JavaScript", "React", "Node.js", "Python", "SQL", "AWS", "Docker"],
    soft: ["Leadership", "Communication", "Problem Solving", "Team Work"],
  },
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack web application with React and Node.js",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      link: "https://github.com/johndoe/ecommerce",
      verified: true,
    },
    {
      id: 2,
      title: "Machine Learning Classifier",
      description: "Image classification using deep learning",
      technologies: ["Python", "TensorFlow", "OpenCV"],
      link: "https://github.com/johndoe/ml-classifier",
      verified: false,
    },
  ],
  experience: [
    {
      id: 1,
      company: "TechCorp Solutions",
      role: "Software Development Intern",
      duration: "Jun 2023 - Aug 2023",
      description: "Developed features for the main web application using React and Node.js",
      verified: true,
    },
  ],
  achievements: [
    {
      id: 1,
      title: "Best Project Award",
      organization: "MIT University",
      date: "2023",
      description: "Won best project award for innovative solution",
      verified: true,
    },
    {
      id: 2,
      title: "Coding Competition Winner",
      organization: "HackerRank",
      date: "2023",
      description: "First place in university coding competition",
      verified: false,
    },
  ],
}

const completionStatus = {
  personalInfo: 100,
  academic: 100,
  skills: 80,
  projects: 60,
  experience: 40,
  achievements: 70,
}

const overallCompletion = Math.round(
  Object.values(completionStatus).reduce((a, b) => a + b, 0) / Object.keys(completionStatus).length
)

export default function StudentProfile() {
  const [selectedTab, setSelectedTab] = useState("overview")
  const [isEditing, setIsEditing] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full bg-card border-b">
        <div className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-secondary rounded-lg flex items-center justify-center">
                <User className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">UniNest</span>
            </Link>
            <div className="h-6 w-px bg-border" />
            <h1 className="text-lg font-semibold">Student Profile</h1>
          </div>
          
          <div className="flex items-center space-x-4">
            <ThemeToggle />
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export Profile
            </Button>
            <Button 
              variant="gradient" 
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit className="h-4 w-4 mr-2" />
              {isEditing ? "Save Changes" : "Edit Profile"}
            </Button>
          </div>
        </div>
      </header>

      <div className="p-6 space-y-6">
        {/* Profile Header */}
        <Card className="bg-gradient-secondary text-white">
          <CardContent className="p-6">
            <div className="flex items-center space-x-6">
              <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center text-3xl font-bold backdrop-blur-sm">
                JD
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold mb-2">{studentData.personalInfo.name}</h2>
                <p className="text-white/80 mb-4">
                  {studentData.academic.course} • {studentData.academic.year} • CGPA: {studentData.academic.cgpa}
                </p>
                <div className="flex items-center space-x-4 text-sm text-white/80">
                  <div className="flex items-center space-x-1">
                    <Mail className="h-4 w-4" />
                    <span>{studentData.personalInfo.email}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Phone className="h-4 w-4" />
                    <span>{studentData.personalInfo.phone}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm text-white/80 mb-1">Profile Completion</div>
                <div className="text-3xl font-bold">{overallCompletion}%</div>
                <Progress value={overallCompletion} className="w-24 mt-2" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="personal">Personal</TabsTrigger>
            <TabsTrigger value="academic">Academic</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Profile Completion */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <CheckCircle className="h-5 w-5 mr-2 text-success" />
                    Profile Sections
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {Object.entries(completionStatus).map(([section, completion]) => (
                    <div key={section} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="capitalize">{section.replace(/([A-Z])/g, ' $1')}</span>
                        <span>{completion}%</span>
                      </div>
                      <Progress value={completion} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Quick Stats */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Projects</span>
                    <span className="font-semibold">{studentData.projects.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Work Experience</span>
                    <span className="font-semibold">{studentData.experience.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Achievements</span>
                    <span className="font-semibold">{studentData.achievements.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Technical Skills</span>
                    <span className="font-semibold">{studentData.skills.technical.length}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Verification Status */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-5 w-5 mr-2 text-warning" />
                    Verification Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Personal Info</span>
                    <CheckCircle className="h-4 w-4 text-success" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Academic Details</span>
                    <CheckCircle className="h-4 w-4 text-success" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Projects</span>
                    <AlertTriangle className="h-4 w-4 text-warning" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Experience</span>
                    <CheckCircle className="h-4 w-4 text-success" />
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Request Verification
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Recent Projects */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Code className="h-5 w-5 mr-2" />
                  Recent Projects
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {studentData.projects.map((project) => (
                  <div key={project.id} className="p-4 border rounded-lg space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-semibold">{project.title}</h4>
                      <div className="flex items-center space-x-2">
                        {project.verified ? (
                          <CheckCircle className="h-4 w-4 text-success" />
                        ) : (
                          <AlertTriangle className="h-4 w-4 text-warning" />
                        )}
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{project.description}</p>
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="personal" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>
                  Basic personal details and contact information
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input 
                      id="name" 
                      value={studentData.personalInfo.name}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email"
                      value={studentData.personalInfo.email}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input 
                      id="phone" 
                      value={studentData.personalInfo.phone}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth</Label>
                    <Input 
                      id="dob" 
                      type="date"
                      value={studentData.personalInfo.dateOfBirth}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Textarea 
                    id="address"
                    value={studentData.personalInfo.address}
                    disabled={!isEditing}
                    rows={3}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="academic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Academic Information</CardTitle>
                <CardDescription>
                  Educational background and academic performance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="university">University</Label>
                    <Input 
                      id="university" 
                      value={studentData.academic.university}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="course">Course</Label>
                    <Input 
                      id="course" 
                      value={studentData.academic.course}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="year">Year</Label>
                    <Input 
                      id="year" 
                      value={studentData.academic.year}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="semester">Semester</Label>
                    <Input 
                      id="semester" 
                      value={studentData.academic.semester}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cgpa">CGPA</Label>
                    <Input 
                      id="cgpa" 
                      type="number"
                      step="0.01"
                      value={studentData.academic.cgpa}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="percentage">Percentage</Label>
                    <Input 
                      id="percentage" 
                      type="number"
                      step="0.01"
                      value={studentData.academic.percentage}
                      disabled={!isEditing}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="skills" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Technical Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {studentData.skills.technical.map((skill, index) => (
                      <Badge key={index} variant="default" className="mb-2">
                        {skill}
                        {isEditing && <button className="ml-2 text-xs">×</button>}
                      </Badge>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        + Add Skill
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Soft Skills</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {studentData.skills.soft.map((skill, index) => (
                      <Badge key={index} variant="secondary" className="mb-2">
                        {skill}
                        {isEditing && <button className="ml-2 text-xs">×</button>}
                      </Badge>
                    ))}
                    {isEditing && (
                      <Button variant="outline" size="sm">
                        + Add Skill
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="projects" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Projects</h3>
              <Button variant="hero" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Add Project
              </Button>
            </div>
            
            <div className="space-y-4">
              {studentData.projects.map((project) => (
                <Card key={project.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xl font-semibold">{project.title}</h4>
                      <div className="flex items-center space-x-2">
                        {project.verified ? (
                          <Badge variant="default" className="flex items-center space-x-1">
                            <CheckCircle className="h-3 w-3" />
                            <span>Verified</span>
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="flex items-center space-x-1">
                            <AlertTriangle className="h-3 w-3" />
                            <span>Pending</span>
                          </Badge>
                        )}
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary hover:underline text-sm"
                      >
                        View Project →
                      </a>
                      <Button variant="ghost" size="sm">
                        <FileText className="h-4 w-4 mr-1" />
                        Documentation
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="experience" className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">Work Experience</h3>
              <Button variant="hero" size="sm">
                <Briefcase className="h-4 w-4 mr-2" />
                Add Experience
              </Button>
            </div>
            
            <div className="space-y-4">
              {studentData.experience.map((exp) => (
                <Card key={exp.id}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-semibold">{exp.role}</h4>
                        <p className="text-muted-foreground">{exp.company} • {exp.duration}</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        {exp.verified ? (
                          <Badge variant="default" className="flex items-center space-x-1">
                            <CheckCircle className="h-3 w-3" />
                            <span>Verified</span>
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="flex items-center space-x-1">
                            <AlertTriangle className="h-3 w-3" />
                            <span>Pending</span>
                          </Badge>
                        )}
                        <Button variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground">{exp.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}