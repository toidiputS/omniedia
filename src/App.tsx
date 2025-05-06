
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AdminRoute from "@/components/auth/AdminRoute";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Main Pages
import Dashboard from "./pages/Dashboard";
import Leaderboard from "./pages/Leaderboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

// Admin Pages
import AdminDashboard from "./pages/admin/Dashboard";

// Connect Pages
import InstagramConnect from "./pages/connect/InstagramConnect";
import YoutubeConnect from "./pages/connect/YoutubeConnect";
import TwitterConnect from "./pages/connect/TwitterConnect";
import FacebookConnect from "./pages/connect/FacebookConnect";
import LinkedinConnect from "./pages/connect/LinkedinConnect";
import TwitchConnect from "./pages/connect/TwitchConnect";

// Layout
import AppLayout from "./components/layout/AppLayout";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Auth Routes - Public */}
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/register" element={<Register />} />
            
            {/* Admin Routes - Protected and Admin Only */}
            <Route 
              path="/admin"
              element={
                <AdminRoute>
                  <AppLayout />
                </AdminRoute>
              }
            >
              <Route path="" element={<AdminDashboard />} />
            </Route>
            
            {/* Main App Routes - Protected */}
            <Route 
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route path="/" element={<Dashboard />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
              
              {/* Connect Platform Routes */}
              <Route path="/connect/instagram" element={<InstagramConnect />} />
              <Route path="/connect/youtube" element={<YoutubeConnect />} />
              <Route path="/connect/twitter" element={<TwitterConnect />} />
              <Route path="/connect/facebook" element={<FacebookConnect />} />
              <Route path="/connect/linkedin" element={<LinkedinConnect />} />
              <Route path="/connect/twitch" element={<TwitchConnect />} />
            </Route>
            
            {/* Not Found Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
