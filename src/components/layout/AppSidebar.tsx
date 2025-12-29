import React from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  BarChart, 
  Award, 
  User, 
  Settings, 
  Instagram, 
  Youtube, 
  Twitter, 
  Facebook, 
  Linkedin, 
  Twitch, 
  ArrowRight,
  ShieldCheck,
  Check
} from "lucide-react";

// Custom Pinterest icon
const PinterestIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.001 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z"/>
  </svg>
);

// Custom TikTok icon
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
  </svg>
);
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAuth } from "@/hooks/useAuth";
import { useConnections } from "@/hooks/useConnections";

export default function AppSidebar() {
  const { pathname } = useLocation();
  const isMobile = useIsMobile();
  const { user, isAdmin } = useAuth();
  const { isPlatformConnected } = useConnections();

  const mainMenuItems = [
    {
      title: "Home",
      icon: BarChart,
      url: "/",
    },
    {
      title: "Leaderboard",
      icon: Award,
      url: "/leaderboard",
    },
    {
      title: "Settings",
      icon: Settings,
      url: "/settings",
    },
  ];

  // Admin menu item - only shown to admins
  const adminMenuItem = {
    title: "Admin Dashboard",
    icon: ShieldCheck,
    url: "/admin",
  };

  const platformsItems = [
    {
      title: "Instagram",
      icon: Instagram,
      url: "/connect/instagram",
    },
    {
      title: "YouTube",
      icon: Youtube,
      url: "/connect/youtube",
    },
    {
      title: "Twitter",
      icon: Twitter,
      url: "/connect/twitter",
    },
    {
      title: "Facebook",
      icon: Facebook,
      url: "/connect/facebook",
    },
    {
      title: "LinkedIn",
      icon: Linkedin,
      url: "/connect/linkedin",
    },
    {
      title: "Twitch",
      icon: Twitch,
      url: "/connect/twitch",
    },
    {
      title: "Pinterest",
      icon: PinterestIcon,
      url: "/connect/pinterest",
    },
    {
      title: "TikTok",
      icon: TikTokIcon,
      url: "/connect/tiktok",
    },
  ];

  return (
    <Sidebar>
      <SidebarHeader className="border-b p-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="bg-gradient-to-r from-omni-purple via-omni-teal to-omni-orange p-0.5 rounded-lg">
            <div className="bg-white dark:bg-omni-dark rounded-lg p-1">
              <span className="font-bold text-xl score-gradient">O</span>
            </div>
          </div>
          <span className="font-bold text-xl">OMNIEDIA</span>
        </Link>
        {isMobile && (
          <SidebarTrigger className="ml-auto">
            <Button variant="ghost" size="icon">
              <ArrowRight className="h-4 w-4" />
            </Button>
          </SidebarTrigger>
        )}
      </SidebarHeader>
      
      <SidebarContent className="px-2 py-4">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainMenuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={pathname === item.url}>
                    <Link to={item.url} className="flex items-center gap-2">
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              
              {/* Show Admin Dashboard link only to admin users */}
              {isAdmin && (
                <SidebarMenuItem>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === adminMenuItem.url}
                    className="bg-gradient-to-r from-omni-purple/10 to-omni-teal/10 hover:from-omni-purple/20 hover:to-omni-teal/20"
                  >
                    <Link to={adminMenuItem.url} className="flex items-center gap-2">
                      <adminMenuItem.icon className="h-4 w-4 text-primary" />
                      <span className="font-medium">{adminMenuItem.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-6">
          <SidebarGroupLabel>Connected Platforms</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {platformsItems.map((item) => {
                const isConnected = isPlatformConnected(item.title);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link 
                        to={item.url}
                        className={cn("flex items-center justify-between", 
                          !isConnected && "text-muted-foreground"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <item.icon className={cn("h-4 w-4", isConnected && "text-green-600")} />
                          <span>{item.title}</span>
                        </div>
                        {isConnected ? (
                          <Check className="h-3 w-3 text-green-600" />
                        ) : (
                          <span className="text-xs">Connect</span>
                        )}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      
      <SidebarFooter className="p-4 border-t">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
              <User className="h-4 w-4" />
            </div>
            <div>
              <p className="text-sm font-medium">{user?.user_metadata?.username || 'User'}</p>
              <p className="text-xs text-muted-foreground">{user?.email || 'Sign in to track your score'}</p>
            </div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
