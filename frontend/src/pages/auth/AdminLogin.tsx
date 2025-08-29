import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Shield, Mail, Lock, Eye, EyeOff, AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ThemeToggle } from "@/components/theme-toggle"
import { useToast } from "@/hooks/use-toast"

export default function AdminLogin() {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()
  const { toast } = useToast()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate login process
    setTimeout(() => {
      if (email && password) {
        toast({
          title: "Admin Access Granted",
          description: "Redirecting to admin dashboard...",
        })
        navigate("/admin/dashboard")
      } else {
        toast({
          title: "Access Denied",
          description: "Invalid admin credentials.",
          variant: "destructive",
        })
      }
      setIsLoading(false)
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-secondary to-primary flex items-center justify-center p-4">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      
      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 mb-6">
            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">UniNest</span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Admin Portal</h1>
          <p className="text-white/80">System administration and monitoring</p>
        </div>

        {/* Security Alert */}
        <Alert className="mb-6 glass-effect border-warning/50">
          <AlertTriangle className="h-4 w-4 text-warning" />
          <AlertDescription className="text-white/90">
            This is a restricted area. All access attempts are logged and monitored.
          </AlertDescription>
        </Alert>

        {/* Login Card */}
        <Card className="glass-effect border-white/10">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center text-white">Admin Access</CardTitle>
            <CardDescription className="text-center text-white/70">
              Enter your administrator credentials
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white/90">Admin Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@uninest.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:border-white/40"
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="password" className="text-white/90">Admin Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-white/50" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter admin password"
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

              <div className="space-y-4">
                <Button 
                  type="submit" 
                  variant="glass" 
                  className="w-full"
                  disabled={isLoading}
                >
                  {isLoading ? "Verifying..." : "Access Admin Panel"}
                </Button>
              </div>
            </form>

            <div className="space-y-4">
              <div className="text-center text-sm text-white/60">
                ⚠️ Authorized personnel only
              </div>
              
              <div className="grid grid-cols-3 gap-2">
                <Button variant="outline" size="sm" asChild className="border-white/20 text-white/80 hover:bg-white/10">
                  <Link to="/university/login">University</Link>
                </Button>
                <Button variant="outline" size="sm" asChild className="border-white/20 text-white/80 hover:bg-white/10">
                  <Link to="/student/login">Student</Link>
                </Button>
                <Button variant="outline" size="sm" asChild className="border-white/20 text-white/80 hover:bg-white/10">
                  <Link to="/company/login">Company</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="text-center mt-6 space-y-2">
          <div className="text-xs text-white/50">
            Secure connection established • All activities logged
          </div>
          <Link to="/" className="text-white/70 hover:text-white text-sm underline">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}