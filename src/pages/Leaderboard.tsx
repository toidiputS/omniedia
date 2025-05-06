
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useUserProgress, ranks } from "@/hooks/useUserProgress";
import RankBadge from "@/components/gamification/RankBadge";

interface LeaderboardUser {
  id: string;
  rank: number;
  name: string;
  image?: string;
  initials: string;
  score: number;
  arenaXp: number;
  arenaRank: string;
  platforms: string[];
  followers: string;
  change: number;
}

export default function Leaderboard() {
  const [filter, setFilter] = useState("global");
  const [search, setSearch] = useState("");
  
  // Get current user rank data
  const { currentRank } = useUserProgress();
  
  // Mock leaderboard data - in a real app, this would come from an API
  const leaderboardUsers: LeaderboardUser[] = [
    {
      id: "1",
      rank: 1,
      name: "Alex Johnson",
      image: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?w=64&h=64&fit=crop&crop=faces",
      initials: "AJ",
      score: 945,
      arenaXp: 326000,
      arenaRank: "Social Legend",
      platforms: ["instagram", "youtube", "twitter", "facebook", "linkedin"],
      followers: "2.4M",
      change: 2
    },
    {
      id: "2",
      rank: 2,
      name: "Maria Garcia",
      image: "https://images.unsplash.com/photo-1527576539890-dfa815648363?w=64&h=64&fit=crop&crop=faces",
      initials: "MG",
      score: 892,
      arenaXp: 187500,
      arenaRank: "Arena Champion",
      platforms: ["instagram", "youtube", "tiktok"],
      followers: "1.8M",
      change: -1
    },
    {
      id: "3",
      rank: 3,
      name: "Sam Taylor",
      image: "https://images.unsplash.com/photo-1582562124811-c09040d0a901?w=64&h=64&fit=crop&crop=faces",
      initials: "ST",
      score: 864,
      arenaXp: 98750,
      arenaRank: "Arena Champion",
      platforms: ["youtube", "twitter", "twitch"],
      followers: "1.2M",
      change: 1
    },
    {
      id: "4",
      rank: 4,
      name: "Jesse Kim",
      initials: "JK",
      score: 821,
      arenaXp: 46280,
      arenaRank: "Stat Gladiator",
      platforms: ["instagram", "tiktok", "youtube"],
      followers: "950K",
      change: 0
    },
    {
      id: "5",
      rank: 5,
      name: "Taylor Swift",
      initials: "TS",
      score: 796,
      arenaXp: 35940,
      arenaRank: "Stat Gladiator",
      platforms: ["instagram", "twitter", "facebook"],
      followers: "870K",
      change: -2
    },
    {
      id: "6",
      rank: 6,
      name: "Jordan Patel",
      initials: "JP",
      score: 781,
      arenaXp: 28105,
      arenaRank: "Stat Gladiator",
      platforms: ["youtube", "twitch"],
      followers: "720K",
      change: 5
    },
    {
      id: "7",
      rank: 7,
      name: "Morgan Williams",
      initials: "MW",
      score: 760,
      arenaXp: 16780,
      arenaRank: "Contender",
      platforms: ["instagram", "tiktok", "twitter"],
      followers: "650K",
      change: -1
    },
    {
      id: "curr",
      rank: 128,
      name: "You",
      initials: "YO",
      score: 745,
      arenaXp: 6750,
      arenaRank: currentRank.name,
      platforms: ["instagram", "youtube", "twitter"],
      followers: "214.5K",
      change: 5
    }
  ];
  
  // Function to filter users based on search term
  const filteredUsers = search
    ? leaderboardUsers.filter(user => 
        user.name.toLowerCase().includes(search.toLowerCase())
      )
    : leaderboardUsers;

  // Function to get rank color
  const getRankColor = (rankName: string) => {
    return ranks.find(r => r.name === rankName)?.color || "";
  };
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Leaderboard</h1>
        <p className="text-muted-foreground">
          See how you rank against other creators
        </p>
      </div>
      
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Global Rankings</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <Card className="bg-muted/50">
              <CardHeader className="py-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  Your Current Rank
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">128</div>
                <div className="text-xs text-green-500 flex items-center">
                  ↑ Moved up 5 places this week
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/50">
              <CardHeader className="py-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  Your Global Score
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold score-gradient">745</div>
                <div className="text-xs text-green-500 flex items-center">
                  ↑ Increased by 23 points this week
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/50">
              <CardHeader className="py-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  Points to Next Rank
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">15</div>
                <div className="text-xs text-muted-foreground">
                  To surpass Morgan Williams
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-muted/50">
              <CardHeader className="py-2">
                <CardTitle className="text-xs font-medium text-muted-foreground">
                  Your Arena XP
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">6,750</div>
                <div className="flex mt-1">
                  <RankBadge rank={currentRank} size="sm" />
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
      
      <Card className="overflow-hidden">
        <CardHeader className="pb-0">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <CardTitle>Top Social Influencers</CardTitle>
            <div className="flex flex-col md:flex-row gap-4">
              <Select defaultValue="global" onValueChange={setFilter}>
                <SelectTrigger className="w-full md:w-[180px]">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="global">Global</SelectItem>
                  <SelectItem value="tech">Tech</SelectItem>
                  <SelectItem value="beauty">Beauty</SelectItem>
                  <SelectItem value="gaming">Gaming</SelectItem>
                  <SelectItem value="fitness">Fitness</SelectItem>
                </SelectContent>
              </Select>
              <div className="flex gap-2">
                <Input 
                  placeholder="Search users..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full"
                />
                {search && (
                  <Button variant="ghost" onClick={() => setSearch("")}>
                    Clear
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Rank</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Arena Rank</TableHead>
                <TableHead>Platforms</TableHead>
                <TableHead className="text-right">Followers</TableHead>
                <TableHead className="text-right">GSS</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow 
                  key={user.id} 
                  className={user.id === "curr" ? "bg-muted/50 font-medium" : ""}
                >
                  <TableCell className="font-medium">
                    <div className="flex items-center">
                      {user.rank}
                      {user.change > 0 && (
                        <span className="ml-1 text-xs text-green-500">↑{user.change}</span>
                      )}
                      {user.change < 0 && (
                        <span className="ml-1 text-xs text-red-500">↓{Math.abs(user.change)}</span>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={user.image} />
                        <AvatarFallback>{user.initials}</AvatarFallback>
                      </Avatar>
                      <span>{user.name}</span>
                      {user.id === "curr" && (
                        <Badge variant="outline" className="ml-2">You</Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <span className={getRankColor(user.arenaRank)}>
                        {user.arenaRank}
                      </span>
                      <span className="text-xs text-muted-foreground ml-2">
                        ({user.arenaXp.toLocaleString()} XP)
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      {user.platforms.map(platform => (
                        <Badge 
                          key={platform} 
                          variant="secondary" 
                          className="text-xs py-0 px-2"
                        >
                          {platform}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">{user.followers}</TableCell>
                  <TableCell className="text-right font-bold">
                    {user.id === "curr" ? (
                      <span className="score-gradient">{user.score}</span>
                    ) : (
                      user.score
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
