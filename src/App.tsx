import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { ConnectionProvider } from "@/contexts/ConnectionContext";
import { SettingsProvider } from "@/contexts/SettingsContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AdminRoute from "@/components/auth/AdminRoute";
import { TwentyFirstToolbar } from "@21st-extension/toolbar-react";
import { ReactPlugin } from "@21st-extension/react";

// Auth Pages
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

// Main Pages
import Index from "./pages/Index";
import Leaderboard from "./pages/Leaderboard";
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
import PinterestConnect from "./pages/connect/PinterestConnect";
import TikTokConnect from "./pages/connect/TikTokConnect";

// Layout
import AppLayout from "./components/layout/AppLayout";
import DevModeNotice from "./components/DevModeNotice";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ConnectionProvider>
        <SettingsProvider>
          <TooltipProvider>
          <Toaster />
          <Sonner />
          <DevModeNotice />
          <TwentyFirstToolbar 
            config={{
              plugins: [ReactPlugin],
            }}
          />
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
              <Route path="/" element={<Index />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/settings" element={<Settings />} />

              {/* Connect Platform Routes */}
              <Route path="/connect/instagram" element={<InstagramConnect />} />
              <Route path="/connect/youtube" element={<YoutubeConnect />} />
              <Route path="/connect/twitter" element={<TwitterConnect />} />
              <Route path="/connect/facebook" element={<FacebookConnect />} />
              <Route path="/connect/linkedin" element={<LinkedinConnect />} />
              <Route path="/connect/twitch" element={<TwitchConnect />} />
              <Route path="/connect/pinterest" element={<PinterestConnect />} />
              <Route path="/connect/tiktok" element={<TikTokConnect />} />
            </Route>

            {/* Not Found Route */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
        </SettingsProvider>
    </ConnectionProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
