
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Activity {
  id: string;
  user: {
    name: string;
    image?: string;
    initials: string;
  };
  action: string;
  platform?: string;
  time: string;
}

export default function ActivityFeed() {
  // Sample activity data
  const activities: Activity[] = [
    {
      id: "1",
      user: {
        name: "Alex Johnson",
        initials: "AJ",
        image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=64&h=64&fit=crop&crop=faces",
      },
      action: "reached 10,000 followers on YouTube",
      platform: "youtube",
      time: "2 minutes ago"
    },
    {
      id: "2",
      user: {
        name: "Maria Garcia",
        initials: "MG",
      },
      action: "increased their Global Social Score by 50 points",
      time: "30 minutes ago"
    },
    {
      id: "3",
      user: {
        name: "Sam Taylor",
        initials: "ST",
        image: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=64&h=64&fit=crop&crop=faces",
      },
      action: "achieved the 'Viral Creator' badge",
      time: "2 hours ago"
    },
    {
      id: "4",
      user: {
        name: "Jesse Kim",
        initials: "JK",
      },
      action: "connected their Instagram account",
      platform: "instagram",
      time: "5 hours ago"
    },
  ];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {activities.map((activity) => (
          <div key={activity.id} className="flex items-start gap-3">
            <Avatar>
              <AvatarImage src={activity.user.image} />
              <AvatarFallback>{activity.user.initials}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm">
                <span className="font-medium">{activity.user.name}</span>{" "}
                {activity.action}
              </p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
