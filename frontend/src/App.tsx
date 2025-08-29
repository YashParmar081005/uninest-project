import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Auth pages
import UniversityLogin from "./pages/auth/UniversityLogin";
import StudentLogin from "./pages/auth/StudentLogin";
import CompanyLogin from "./pages/auth/CompanyLogin";
import AdminLogin from "./pages/auth/AdminLogin";
import OTPVerification from "./pages/auth/OTPVerification";

// Dashboard pages
import UniversityDashboard from "./pages/dashboard/UniversityDashboard";
import StudentDashboard from "./pages/dashboard/StudentDashboard";
import CompanyDashboard from "./pages/dashboard/CompanyDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";

// Feature pages
import DriveManagement from "./pages/features/DriveManagement";
import StudentProfile from "./pages/features/StudentProfile";
import Analytics from "./pages/features/Analytics";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="uninest-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            
            {/* Authentication Routes */}
            <Route path="/university/login" element={<UniversityLogin />} />
            <Route path="/student/login" element={<StudentLogin />} />
            <Route path="/company/login" element={<CompanyLogin />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/verify-otp" element={<OTPVerification />} />
            
            {/* Dashboard Routes */}
            <Route path="/university/dashboard" element={<UniversityDashboard />} />
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/company/dashboard" element={<CompanyDashboard />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            
            {/* Feature Routes */}
            <Route path="/drives" element={<DriveManagement />} />
            <Route path="/profile" element={<StudentProfile />} />
            <Route path="/analytics" element={<Analytics />} />
            
            {/* Catch-all route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
