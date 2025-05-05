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
  ArrowRight
} from "lucide-react";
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

export default function AppSidebar() {
  const { pathname } = useLocation();
  const isMobile = useIsMobile();

  const mainMenuItems = [
    {
      title: "Dashboard",
      icon: BarChart,
      url: "/",
    },
    {
      title: "Leaderboard",
      icon: Award,
      url: "/leaderboard",
    },
    {
      title: "Profile",
      icon: User,
      url: "/profile",
    },
    {
      title: "Settings",
      icon: Settings,
      url: "/settings",
    },
  ];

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
          <span className="font-bold text-xl">OmniScore</span>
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
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup className="mt-6">
          <SidebarGroupLabel>Connected Platforms</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {platformsItems.map((item) => {
                const isConnected = false; // This will be dynamic in the real app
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
                          <item.icon className="h-4 w-4" />
                          <span>{item.title}</span>
                        </div>
                        {!isConnected && <span className="text-xs">Connect</span>}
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
              <p className="text-sm font-medium">Guest User</p>
              <p className="text-xs text-muted-foreground">Sign in to track your score</p>
            </div>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
