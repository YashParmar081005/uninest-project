import { useState, useEffect } from "react"
import { Link, useNavigate, useLocation } from "react-router-dom"
import { Shield, ArrowLeft, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/enhanced-button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { useToast } from "@/hooks/use-toast"

export default function OTPVerification() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""])
  const [isLoading, setIsLoading] = useState(false)
  const [timer, setTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const { toast } = useToast()

  const userType = location.state?.userType || "student"
  const email = location.state?.email || "user@example.com"

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          setCanResend(true)
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-${index + 1}`)
      nextInput?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`)
      prevInput?.focus()
    }
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    const otpCode = otp.join("")
    
    if (otpCode.length !== 6) {
      toast({
        title: "Invalid OTP",
        description: "Please enter all 6 digits.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate OTP verification
    setTimeout(() => {
      toast({
        title: "Verification Successful",
        description: "Redirecting to your dashboard...",
      })
      
      // Redirect based on user type
      const dashboardRoutes = {
        university: "/university/dashboard",
        student: "/student/dashboard",
        company: "/company/dashboard",
        admin: "/admin/dashboard",
      }
      
      navigate(dashboardRoutes[userType as keyof typeof dashboardRoutes] || "/student/dashboard")
      setIsLoading(false)
    }, 2000)
  }

  const handleResend = () => {
    setTimer(60)
    setCanResend(false)
    toast({
      title: "OTP Resent",
      description: "A new verification code has been sent to your email.",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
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
          <h1 className="text-3xl font-bold text-white mb-2">Verify Your Account</h1>
          <p className="text-white/80">Enter the 6-digit code sent to your email</p>
        </div>

        {/* Verification Card */}
        <Card className="glass-effect border-white/10">
          <CardHeader className="space-y-1">
            <CardTitle className="text-2xl font-bold text-center text-white">Email Verification</CardTitle>
            <CardDescription className="text-center text-white/70">
              We sent a verification code to<br />
              <span className="font-semibold text-white">{email}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <form onSubmit={handleVerify} className="space-y-6">
              <div className="space-y-2">
                <Label className="text-white/90">Enter OTP Code</Label>
                <div className="flex justify-center space-x-2">
                  {otp.map((digit, index) => (
                    <Input
                      key={index}
                      id={`otp-${index}`}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleKeyDown(index, e)}
                      className="w-12 h-12 text-center text-lg font-bold bg-white/10 border-white/20 text-white focus:border-white/40"
                    />
                  ))}
                </div>
              </div>

              <Button 
                type="submit" 
                variant="glass" 
                className="w-full"
                disabled={isLoading || otp.join("").length !== 6}
              >
                {isLoading ? "Verifying..." : "Verify Account"}
              </Button>
            </form>

            <div className="text-center space-y-4">
              <div className="text-white/70">
                {canResend ? (
                  <Button
                    variant="ghost"
                    onClick={handleResend}
                    className="text-white/80 hover:text-white p-0 h-auto"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Resend Code
                  </Button>
                ) : (
                  <span>
                    Resend code in {timer}s
                  </span>
                )}
              </div>

              <div className="text-sm text-white/60">
                Didn't receive the code? Check your spam folder or try resending.
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Back Button */}
        <div className="text-center mt-6">
          <Button variant="ghost" asChild className="text-white/70 hover:text-white">
            <Link to={`/${userType}/login`}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Login
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}