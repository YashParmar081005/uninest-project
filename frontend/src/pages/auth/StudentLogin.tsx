import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Users, Mail, Lock, Eye, EyeOff, IdCard } from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ThemeToggle } from "@/components/theme-toggle"
import { useToast } from "@/hooks/use-toast"

export default function StudentLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [loginMethod, setLoginMethod] = useState("email")
  const [email, setEmail] = useState("")
  const [prn, setPrn] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { toast } = useToast()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate login process
    setTimeout(() => {
      const identifier = loginMethod === "email" ? email : prn
      if (identifier && password) {
        toast({
          title: "Login Successful",
          description: "Redirecting to student dashboard...",
        })
        navigate("/student/dashboard")
      } else {
        toast({
          title: "Login Failed",
          description: "Please enter valid credentials.",
          variant: "destructive",
        })
      }
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-secondary flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Users className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">UniNest</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Student Portal</h1>
          <p className="text-white/80">Access your placement journey</p>
        </div>

        {/* Login Card */}
        <Card className="glass-effect border-white/10">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center text-white">Welcome Back</CardTitle>
            <CardDescription className="text-center text-white/70">
              Sign in to your student account
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Tabs value={loginMethod} onValueChange={setLoginMethod} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-white/10">
                <TabsTrigger value="email" className="text-white data-[state=active]:bg-white/20">Email</TabsTrigger>
                <TabsTrigger value="prn" className="text-white data-[state=active]:bg-white/20">PRN</TabsTrigger>
              </TabsList>
              
              <form onSubmit={handleLogin} className="space-y-4 mt-4">
                <TabsContent value="email" className="space-y-4 mt-0">
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white/90">Student Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="student@university.edu"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                        required={loginMethod === "email"}
                      />
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="prn" className="space-y-4 mt-0">
                  <div className="space-y-2">
                    <Label htmlFor="prn" className="text-white/90">PRN Number</Label>
                    <div className="relative">
                      <IdCard className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                      <Input
                        id="prn"
                        type="text"
                        placeholder="Enter your PRN"
                        value={prn}
                        onChange={(e) => setPrn(e.target.value)}
                        className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                        required={loginMethod === "prn"}
                      />
                    </div>
                  </div>
                </TabsContent>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-white/90">Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10 pr-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-3 text-white/50 hover:text-white/80"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Link to="/forgot-password" className="text-sm text-white/70 hover:text-white underline">
                    Forgot password?
                  </Link>
                </div>

                <Button 
                  type="submit" 
                  variant="glass" 
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Signing in..." : "Sign In"}
                </Button>
              </form>
            </Tabs>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/20" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-transparent px-2 text-white/70">First time here?</span>
              </div>
            </div>

            <Button variant="outline" className="w-full border-white/20 text-white/80 hover:bg-white/10">
              Request Account Access
            </Button>

            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" size="sm" asChild className="border-white/20 text-white/80 hover:bg-white/10">
                <Link to="/university/login">University</Link>
              </Button>
              <Button variant="outline" size="sm" asChild className="border-white/20 text-white/80 hover:bg-white/10">
                <Link to="/company/login">Company</Link>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Back to Home */}
        <div className="text-center mt-6">
          <Link to="/" className="text-white/70 hover:text-white text-sm underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}