import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/components/ui/sonner";

interface LocationState {
  from?: string;
}

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the page user was trying to visit
  const from = (location.state as LocationState)?.from || "/";
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await signIn(email, password);
      toast("Successfully logged in!");
      navigate(from, { replace: true });
    } catch (error) {
      console.error("Login error:", error);
      // Error is already handled in signIn function
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-b from-background to-muted/30">
      <div className="mb-8 text-center">
        <div className="inline-block bg-gradient-to-r from-omni-purple via-omni-teal to-omni-orange p-0.5 rounded-lg mb-4">
          <div className="bg-background rounded-lg p-2">
            <span className="font-bold text-3xl score-gradient">O</span>
          </div>
        </div>
        <h1 className="text-3xl font-bold mb-2">Welcome to Omniedia</h1>
        <p className="text-muted-foreground">Your universal social analytics dashboard</p>
      </div>
      
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Sign In</CardTitle>
          <CardDescription>
            Enter your credentials to access your account
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link to="/auth/forgot-password" className="text-xs text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Input 
                id="password" 
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={loading}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex-col space-y-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </Button>
            <div className="text-center text-sm">
              Don't have an account?{" "}
              <Link to="/auth/register" className="text-primary hover:underline">
                Create account
              </Link>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">
                  or continue with
                </span>
              </div>
            </div>
            
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1" type="button" disabled={loading}>
                <Facebook className="h-4 w-4 mr-2" />
                Facebook
              </Button>
              <Button variant="outline" className="flex-1" type="button" disabled={loading}>
                <Twitter className="h-4 w-4 mr-2" />
                Twitter
              </Button>
            </div>
          </CardFooter>
        </form>
      </Card>
      
      <div className="mt-8 text-center">
        <p className="text-sm text-muted-foreground mb-4">Connect and track your performance across platforms</p>
        <div className="flex justify-center space-x-4">
          <Instagram className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          <Youtube className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          <Twitter className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          <Facebook className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
          <Linkedin className="h-6 w-6 text-muted-foreground hover:text-foreground transition-colors" />
        </div>
      </div>
    </div>
  );
}
