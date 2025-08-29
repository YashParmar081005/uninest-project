import { ArrowRight, Shield, Users, Building2, GraduationCap, Brain, BarChart3, Check } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Button } from "@/components/ui/enhanced-button"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    name: "AI-Powered Matching",
    description: "Smart algorithms match students with the perfect job opportunities based on skills, experience, and career goals.",
    icon: Brain,
  },
  {
    name: "Real-time Analytics",
    description: "Comprehensive insights and analytics for all stakeholders to make data-driven decisions.",
    icon: BarChart3,
  },
  {
    name: "Secure Verification",
    description: "Multi-layer verification system ensures authenticity and trust across the platform.",
    icon: Shield,
  },
]

const benefits = [
  "Streamlined placement process",
  "AI-enhanced resume building",
  "Smart candidate screening",
  "Real-time progress tracking",
  "Automated offer management",
  "Comprehensive analytics dashboard",
]

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden hero-section text-white py-24">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Transform Campus Recruitment with{" "}
              <span className="text-white drop-shadow-lg">AI Power</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto animate-fade-in">
              UniNest revolutionizes university placement management by connecting Universities, Students, and Companies on one unified, intelligent platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-fade-in">
              <Button variant="glass" size="xl" className="group">
                Get Started Today
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="outline" size="xl" className="border-white/20 text-white hover:bg-white/10">
                Watch Demo
              </Button>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            {[
              { number: "50+", label: "Universities" },
              { number: "10K+", label: "Students" },
              { number: "500+", label: "Companies" },
              { number: "95%", label: "Success Rate" },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-float" style={{ animationDelay: `${index * 0.2}s` }}>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <div className="text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gradient-to-b from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="gradient-text mb-4">Powerful Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to streamline campus recruitment and create meaningful connections.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 bg-gradient-card border-0">
                <CardContent className="p-8 text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary rounded-full mb-6 group-hover:scale-110 transition-transform">
                    <feature.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4">{feature.name}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="gradient-text mb-6">Why Choose UniNest?</h2>
              <p className="text-xl text-muted-foreground mb-8">
                Our platform eliminates manual errors, ensures transparency, and leverages AI to create the most efficient placement experience possible.
              </p>
              
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-success rounded-full flex items-center justify-center">
                      <Check className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: GraduationCap, label: "Universities", color: "hero" },
                  { icon: Users, label: "Students", color: "gradient" },
                  { icon: Building2, label: "Companies", color: "success" },
                  { icon: Shield, label: "Admins", color: "secondary" },
                ].map((item, index) => (
                  <Card key={index} className="p-6 text-center group hover:shadow-glow transition-all duration-300">
                    <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-${item.color} rounded-lg mb-4 group-hover:scale-110 transition-transform`}>
                      <item.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="font-semibold">{item.label}</div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Campus Recruitment?
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            Join thousands of universities, students, and companies already using UniNest to streamline their placement process.
          </p>
          <Button variant="glass" size="xl" className="animate-glow">
            Start Your Journey Today
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 border-t">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">UniNest</span>
            </div>
            <p className="text-muted-foreground">
              © 2024 UniNest. All rights reserved. Transforming campus recruitment with AI.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}