import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, Check } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/components/ui/use-toast";
import { Badge } from "@/components/ui/badge";
import { useConnections } from "@/hooks/useConnections";

export interface ConnectPlatformProps {
  platform: string;
  icon: React.ReactNode;
  benefits: string[];
  permissions: string[];
  isConnected?: boolean;
}

export default function ConnectPlatform({
  platform,
  icon,
  benefits,
  permissions,
  isConnected: propIsConnected,
}: ConnectPlatformProps) {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { isPlatformConnected, connectPlatform, disconnectPlatform, connections } = useConnections();
  const { toast } = useToast();
  
  const isConnected = propIsConnected !== undefined ? propIsConnected : isPlatformConnected(platform);
  const platformData = connections.find(conn => conn.name === platform);
  
  const handleConnect = () => {
    setLoading(true);
    
    // Simulate connection process
    setTimeout(() => {
      setLoading(false);
      if (isConnected) {
        disconnectPlatform(platform);
        toast({ title: "Account disconnected successfully" });
      } else {
        // Simulate connecting with sample data
        connectPlatform(platform, `@${platform.toLowerCase()}_user`, "50K", 3.5);
        toast({ title: "Account connected successfully" });
      }
      // Removed navigate("/") to allow user to see the connection state change
    }, 1500);
  };
  
  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-6">
        {icon}
        <h1 className="text-3xl font-bold tracking-tight">Connect {platform}</h1>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>
            {isConnected 
              ? `Your ${platform} Account is Connected` 
              : `Connect your ${platform} Account`
            }
          </CardTitle>
          <CardDescription>
            {isConnected 
              ? `You can manage your ${platform} connection or disconnect at any time`
              : `Link your ${platform} account to track your performance and boost your Global Social Score`
            }
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {!isConnected && (
            <>
              <div>
                <h3 className="font-medium mb-2">Why connect your account?</h3>
                <ul className="space-y-2">
                  {benefits.map((benefit, i) => (
                    <li key={i} className="flex gap-2 items-center">
                      <Check className="h-4 w-4 text-green-500 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h3 className="font-medium mb-2 flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                  Permissions Required
                </h3>
                <p className="text-sm text-muted-foreground mb-2">
                  OmniScore will request the following permissions:
                </p>
                <ul className="space-y-1 text-sm">
                  {permissions.map((permission, i) => (
                    <li key={i} className="pl-4 relative before:absolute before:left-0 before:content-['•']">
                      {permission}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-muted-foreground mt-2">
                  We use these permissions only to calculate metrics and will never post on your behalf.
                </p>
              </div>
            </>
          )}
          
          {isConnected && platformData && (
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex justify-between">
                <div>
                  <h3 className="font-medium">Connected Account</h3>
                  <p className="text-sm text-muted-foreground">{platformData.account}</p>
                </div>
                <Badge variant="outline" className="bg-green-500/10 text-green-600">Active</Badge>
              </div>
              <div className="mt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Last synced</span>
                  <span className="text-sm font-medium">
                    {platformData.lastSync 
                      ? `${Math.floor((Date.now() - platformData.lastSync.getTime()) / 60000)} minutes ago`
                      : 'Never'
                    }
                  </span>
                </div>
                {platformData.followers && (
                  <div className="flex justify-between">
                    <span className="text-sm">Followers</span>
                    <span className="text-sm font-medium">{platformData.followers}</span>
                  </div>
                )}
                {platformData.engagement && (
                  <div className="flex justify-between">
                    <span className="text-sm">Engagement Rate</span>
                    <span className="text-sm font-medium">{platformData.engagement}%</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
        <CardFooter className="flex gap-4">
          <Button
            onClick={handleConnect}
            disabled={loading}
            variant={isConnected ? "outline" : "default"}
            className={isConnected ? "text-destructive hover:text-destructive" : ""}
          >
            {loading 
              ? (isConnected ? "Disconnecting..." : "Connecting...") 
              : (isConnected ? "Disconnect Account" : `Connect with ${platform}`)
            }
          </Button>
          {!isConnected && (
            <Button variant="ghost" onClick={() => navigate("/")}>
              Skip for Now
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
