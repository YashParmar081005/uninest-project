import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Home, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/enhanced-button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-hero">
      <div className="text-center space-y-6 p-8">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <AlertTriangle className="h-12 w-12 text-white" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-6xl font-bold text-white mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-white mb-2">Page Not Found</h2>
          <p className="text-xl text-white/80 mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        
        <div className="space-y-4">
          <Button variant="glass" size="lg" asChild>
            <Link to="/" className="flex items-center space-x-2">
              <Home className="h-5 w-5" />
              <span>Return to Home</span>
            </Link>
          </Button>
          
          <div className="text-white/70 text-sm">
            or try one of these:
          </div>
          
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" size="sm" asChild className="border-white/20 text-white/80 hover:bg-white/10">
              <Link to="/university/login">University Portal</Link>
            </Button>
            <Button variant="outline" size="sm" asChild className="border-white/20 text-white/80 hover:bg-white/10">
              <Link to="/student/login">Student Portal</Link>
            </Button>
            <Button variant="outline" size="sm" asChild className="border-white/20 text-white/80 hover:bg-white/10">
              <Link to="/company/login">Company Portal</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
