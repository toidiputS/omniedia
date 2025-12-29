
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Calendar, 
  TrendingUp, 
  Users, 
  Heart, 
  MessageSquare, 
  Share2, 
  Eye, 
  Award, 
  Target, 
  Zap, 
  Star,
  Clock,
  Flame,
  Trophy,
  Crown,
  Gem,
  Rocket,
  Sparkles,
  Medal,
  Shield
} from "lucide-react";

interface Challenge {
  id: string;
  title: string;
  description: string;
  progress: number;
  total: number;
  xpReward: number;
  completed: boolean;
  icon: React.ReactNode;
  category: 'daily' | 'weekly' | 'monthly' | 'special';
  difficulty: 'easy' | 'medium' | 'hard' | 'legendary';
  bonusReward?: number;
}

// Daily Challenges - Reset every 24 hours
const dailyChallenges: Challenge[] = [
  {
    id: "daily-login",
    title: "Daily Check-in",
    description: "Log into the app today",
    progress: 1,
    total: 1,
    xpReward: 25,
    completed: true,
    icon: <Calendar className="h-4 w-4" />,
    category: 'daily',
    difficulty: 'easy'
  },
  {
    id: "content-creator",
    title: "Content Creator",
    description: "Post content on 2+ platforms today",
    progress: 1,
    total: 2,
    xpReward: 75,
    completed: false,
    icon: <Share2 className="h-4 w-4" />,
    category: 'daily',
    difficulty: 'medium'
  },
  {
    id: "engagement-master",
    title: "Engagement Master",
    description: "Get 50+ likes/comments across all platforms",
    progress: 32,
    total: 50,
    xpReward: 100,
    completed: false,
    icon: <Heart className="h-4 w-4" />,
    category: 'daily',
    difficulty: 'medium'
  },
  {
    id: "view-gainer",
    title: "View Gainer",
    description: "Gain 500+ new views across all platforms",
    progress: 187,
    total: 500,
    xpReward: 125,
    completed: false,
    icon: <Eye className="h-4 w-4" />,
    category: 'daily',
    difficulty: 'medium'
  },
  {
    id: "gss-booster",
    title: "Score Booster",
    description: "Increase your GSS by 15+ points today",
    progress: 8,
    total: 15,
    xpReward: 150,
    completed: false,
    icon: <TrendingUp className="h-4 w-4" />,
    category: 'daily',
    difficulty: 'hard'
  },
  {
    id: "network-builder",
    title: "Network Builder",
    description: "Connect with 10+ new people across platforms",
    progress: 3,
    total: 10,
    xpReward: 80,
    completed: false,
    icon: <Users className="h-4 w-4" />,
    category: 'daily',
    difficulty: 'medium'
  },
  {
    id: "comment-warrior",
    title: "Comment Warrior",
    description: "Leave 25+ meaningful comments today",
    progress: 12,
    total: 25,
    xpReward: 60,
    completed: false,
    icon: <MessageSquare className="h-4 w-4" />,
    category: 'daily',
    difficulty: 'easy'
  }
];

// Weekly Challenges - Reset every 7 days
const weeklyChallenges: Challenge[] = [
  {
    id: "weekly-streak",
    title: "Weekly Warrior",
    description: "Login 7 days in a row",
    progress: 4,
    total: 7,
    xpReward: 300,
    completed: false,
    icon: <Flame className="h-4 w-4" />,
    category: 'weekly',
    difficulty: 'hard'
  },
  {
    id: "platform-explorer",
    title: "Platform Explorer",
    description: "Post on 5+ different platforms this week",
    progress: 2,
    total: 5,
    xpReward: 250,
    completed: false,
    icon: <Rocket className="h-4 w-4" />,
    category: 'weekly',
    difficulty: 'medium'
  },
  {
    id: "viral-content",
    title: "Viral Content",
    description: "Get one post with 1000+ views",
    progress: 0,
    total: 1,
    xpReward: 500,
    bonusReward: 1000,
    completed: false,
    icon: <Sparkles className="h-4 w-4" />,
    category: 'weekly',
    difficulty: 'legendary'
  },
  {
    id: "follower-growth",
    title: "Follower Growth",
    description: "Gain 500+ new followers this week",
    progress: 127,
    total: 500,
    xpReward: 400,
    completed: false,
    icon: <Users className="h-4 w-4" />,
    category: 'weekly',
    difficulty: 'hard'
  },
  {
    id: "consistency-king",
    title: "Consistency King",
    description: "Post content every day this week",
    progress: 4,
    total: 7,
    xpReward: 350,
    completed: false,
    icon: <Crown className="h-4 w-4" />,
    category: 'weekly',
    difficulty: 'hard'
  }
];

// Monthly Challenges - Reset every 30 days
const monthlyChallenges: Challenge[] = [
  {
    id: "monthly-milestone",
    title: "Monthly Milestone",
    description: "Reach 10K+ total views this month",
    progress: 3450,
    total: 10000,
    xpReward: 750,
    completed: false,
    icon: <Trophy className="h-4 w-4" />,
    category: 'monthly',
    difficulty: 'hard'
  },
  {
    id: "engagement-champion",
    title: "Engagement Champion",
    description: "Get 1000+ total engagements this month",
    progress: 234,
    total: 1000,
    xpReward: 600,
    completed: false,
    icon: <Medal className="h-4 w-4" />,
    category: 'monthly',
    difficulty: 'hard'
  },
  {
    id: "content-legend",
    title: "Content Legend",
    description: "Post 50+ pieces of content this month",
    progress: 18,
    total: 50,
    xpReward: 800,
    completed: false,
    icon: <Star className="h-4 w-4" />,
    category: 'monthly',
    difficulty: 'medium'
  },
  {
    id: "social-butterfly",
    title: "Social Butterfly",
    description: "Connect with 100+ new people this month",
    progress: 34,
    total: 100,
    xpReward: 500,
    completed: false,
    icon: <Users className="h-4 w-4" />,
    category: 'monthly',
    difficulty: 'medium'
  }
];

// Special Event Challenges - Limited time
const specialChallenges: Challenge[] = [
  {
    id: "double-xp-weekend",
    title: "Double XP Weekend",
    description: "Complete any challenge during double XP event",
    progress: 0,
    total: 1,
    xpReward: 200,
    bonusReward: 400,
    completed: false,
    icon: <Gem className="h-4 w-4" />,
    category: 'special',
    difficulty: 'easy'
  },
  {
    id: "speed-demon",
    title: "Speed Demon",
    description: "Complete 5 challenges within 2 hours",
    progress: 2,
    total: 5,
    xpReward: 450,
    bonusReward: 900,
    completed: false,
    icon: <Zap className="h-4 w-4" />,
    category: 'special',
    difficulty: 'legendary'
  },
  {
    id: "perfect-day",
    title: "Perfect Day",
    description: "Complete all daily challenges in one day",
    progress: 1,
    total: 7,
    xpReward: 1000,
    bonusReward: 2000,
    completed: false,
    icon: <Award className="h-4 w-4" />,
    category: 'special',
    difficulty: 'legendary'
  }
];

const getDifficultyColor = (difficulty: Challenge['difficulty']) => {
  switch (difficulty) {
    case 'easy': return 'text-green-500 bg-green-50 border-green-200';
    case 'medium': return 'text-blue-500 bg-blue-50 border-blue-200';
    case 'hard': return 'text-purple-500 bg-purple-50 border-purple-200';
    case 'legendary': return 'text-amber-500 bg-amber-50 border-amber-200';
    default: return 'text-gray-500 bg-gray-50 border-gray-200';
  }
};

const getDifficultyIcon = (difficulty: Challenge['difficulty']) => {
  switch (difficulty) {
    case 'easy': return '⭐';
    case 'medium': return '⭐⭐';
    case 'hard': return '⭐⭐⭐';
    case 'legendary': return '👑';
    default: return '⭐';
  }
};

const ChallengeCard = ({ challenge }: { challenge: Challenge }) => {
  const progressPercentage = (challenge.progress / challenge.total) * 100;
  
  return (
    <div className="space-y-3 p-4 border rounded-lg hover:bg-muted/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3">
          <div className={`rounded-full p-2 ${getDifficultyColor(challenge.difficulty)}`}>
            {challenge.icon}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-semibold">{challenge.title}</h4>
              <Badge variant="outline" className={`text-xs ${getDifficultyColor(challenge.difficulty)}`}>
                {getDifficultyIcon(challenge.difficulty)} {challenge.difficulty}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-1">{challenge.description}</p>
            <div className="flex items-center gap-3 mt-2">
              <Badge variant="outline" className="text-xs">
                +{challenge.xpReward} XP
              </Badge>
              {challenge.bonusReward && (
                <Badge className="text-xs bg-gradient-to-r from-amber-500 to-orange-500">
                  Bonus: +{challenge.bonusReward} XP
                </Badge>
              )}
              <Badge variant="secondary" className="text-xs">
                {challenge.category}
              </Badge>
            </div>
          </div>
        </div>
        {challenge.completed && (
          <Badge className="bg-green-500">
            <Shield className="h-3 w-3 mr-1" />
            Complete
          </Badge>
        )}
      </div>
      
      <div>
        <div className="flex justify-between items-center mb-1">
          <span className="text-xs font-medium">Progress</span>
          <span className="text-xs text-muted-foreground">
            {challenge.progress}/{challenge.total} ({Math.floor(progressPercentage)}%)
          </span>
        </div>
        <Progress 
          value={progressPercentage} 
          className="h-2" 
        />
      </div>
    </div>
  );
};

export default function DailyChallenges() {
  const allChallenges = [...dailyChallenges, ...weeklyChallenges, ...monthlyChallenges, ...specialChallenges];
  const uncompletedDaily = dailyChallenges.filter(challenge => !challenge.completed);
  const uncompletedWeekly = weeklyChallenges.filter(challenge => !challenge.completed);
  const uncompletedMonthly = monthlyChallenges.filter(challenge => !challenge.completed);
  const uncompletedSpecial = specialChallenges.filter(challenge => !challenge.completed);
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl">Challenges & Quests</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs">
              {allChallenges.filter(c => c.completed).length}/{allChallenges.length} Complete
            </Badge>
            <Badge className="text-xs bg-gradient-to-r from-purple-500 to-pink-500">
              {allChallenges.filter(c => c.completed).reduce((sum, c) => sum + c.xpReward, 0)} XP Earned
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="daily" className="text-xs">
              Daily ({uncompletedDaily.length})
            </TabsTrigger>
            <TabsTrigger value="weekly" className="text-xs">
              Weekly ({uncompletedWeekly.length})
            </TabsTrigger>
            <TabsTrigger value="monthly" className="text-xs">
              Monthly ({uncompletedMonthly.length})
            </TabsTrigger>
            <TabsTrigger value="special" className="text-xs">
              Special ({uncompletedSpecial.length})
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="daily" className="mt-4">
            <div className="space-y-3">
              {uncompletedDaily.length > 0 ? (
                uncompletedDaily.map((challenge) => (
                  <ChallengeCard key={challenge.id} challenge={challenge} />
                ))
              ) : (
                <div className="text-center py-8">
                  <Trophy className="h-12 w-12 mx-auto text-green-500 mb-3" />
                  <p className="text-sm font-medium text-green-600">All daily challenges completed!</p>
                  <p className="text-xs text-muted-foreground mt-1">Come back tomorrow for new challenges.</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="weekly" className="mt-4">
            <div className="space-y-3">
              {uncompletedWeekly.length > 0 ? (
                uncompletedWeekly.map((challenge) => (
                  <ChallengeCard key={challenge.id} challenge={challenge} />
                ))
              ) : (
                <div className="text-center py-8">
                  <Flame className="h-12 w-12 mx-auto text-orange-500 mb-3" />
                  <p className="text-sm font-medium text-orange-600">Weekly goals achieved!</p>
                  <p className="text-xs text-muted-foreground mt-1">New weekly challenges start soon.</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="monthly" className="mt-4">
            <div className="space-y-3">
              {uncompletedMonthly.length > 0 ? (
                uncompletedMonthly.map((challenge) => (
                  <ChallengeCard key={challenge.id} challenge={challenge} />
                ))
              ) : (
                <div className="text-center py-8">
                  <Crown className="h-12 w-12 mx-auto text-purple-500 mb-3" />
                  <p className="text-sm font-medium text-purple-600">Monthly milestone reached!</p>
                  <p className="text-xs text-muted-foreground mt-1">New monthly challenges coming next month.</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="special" className="mt-4">
            <div className="space-y-3">
              {specialChallenges.length > 0 ? (
                specialChallenges.map((challenge) => (
                  <div key={challenge.id} className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg blur-xl"></div>
                    <div className="relative space-y-3">
                      <ChallengeCard challenge={challenge} />
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <Sparkles className="h-12 w-12 mx-auto text-purple-500 mb-3" />
                  <p className="text-sm font-medium text-purple-600">No special events right now</p>
                  <p className="text-xs text-muted-foreground mt-1">Check back for limited-time challenges!</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
