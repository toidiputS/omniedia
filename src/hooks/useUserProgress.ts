
import { useState, useEffect } from 'react';

// Define ranks with their XP thresholds
export interface Rank {
  name: string;
  minXp: number;
  maxXp: number;
  color?: string;
}

export const ranks: Rank[] = [
  { name: "Spectator", minXp: 0, maxXp: 999, color: "text-slate-500" },
  { name: "Rookie Analyst", minXp: 1000, maxXp: 4999, color: "text-green-500" },
  { name: "Contender", minXp: 5000, maxXp: 19999, color: "text-blue-500" },
  { name: "Stat Gladiator", minXp: 20000, maxXp: 74999, color: "text-purple-500" },
  { name: "Arena Champion", minXp: 75000, maxXp: 249999, color: "text-amber-500" },
  { name: "Social Legend", minXp: 250000, maxXp: Infinity, color: "text-rose-500" }
];

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  xpReward: number;
}

// Sample badges based on the gamification strategy
export const availableBadges: Badge[] = [
  {
    id: "arena-entrant",
    name: "Arena Entrant",
    description: "First successful login",
    icon: "🏟️",
    earned: true,
    xpReward: 100
  },
  {
    id: "triple-threat",
    name: "Triple Threat",
    description: "Connected accounts from 3 distinct platforms",
    icon: "🔗",
    earned: true,
    xpReward: 300
  },
  {
    id: "omni-connector",
    name: "OmniConnector",
    description: "Connected accounts from 5+ distinct platforms",
    icon: "🌐",
    earned: false,
    xpReward: 1000
  },
  {
    id: "follower-foundation",
    name: "Follower Foundation",
    description: "Reached 1,000 total aggregated followers",
    icon: "👥",
    earned: true,
    xpReward: 200
  },
  {
    id: "10k-collective",
    name: "10k Collective",
    description: "Reached 10,000 total aggregated followers",
    icon: "👥",
    earned: true,
    xpReward: 500
  },
  {
    id: "100k-command",
    name: "100k Command",
    description: "Reached 100,000 total aggregated followers",
    icon: "👑",
    earned: true,
    xpReward: 1500
  },
  {
    id: "millionaire-milestone",
    name: "Millionaire Milestone",
    description: "Reached 1,000,000 total aggregated followers",
    icon: "💯",
    earned: false,
    xpReward: 5000
  },
  {
    id: "view-vanguard",
    name: "View Vanguard",
    description: "Achieved 100,000 total aggregated views/impressions",
    icon: "👁️",
    earned: true,
    xpReward: 500
  },
  {
    id: "million-views-club",
    name: "Million Views Club",
    description: "Achieved 1,000,000 total aggregated views/impressions",
    icon: "📺",
    earned: true,
    xpReward: 2000
  },
  {
    id: "engagement-engine",
    name: "Engagement Engine",
    description: "Achieved 50,000 total weighted engagement actions",
    icon: "⚙️",
    earned: false,
    xpReward: 1000
  },
  {
    id: "community-champion",
    name: "Community Champion",
    description: "Achieved 500,000 total weighted engagement actions",
    icon: "🏆",
    earned: false,
    xpReward: 3000
  },
  {
    id: "daily-dedication",
    name: "Daily Dedication",
    description: "Logged in 7 consecutive days",
    icon: "📅",
    earned: true,
    xpReward: 300
  },
  {
    id: "weekly-warrior",
    name: "Weekly Warrior",
    description: "Completed 5 weekly challenges",
    icon: "⚔️",
    earned: false,
    xpReward: 500
  },
  {
    id: "gss-guru",
    name: "GSS Guru",
    description: "Reached a Global Social Score of 10,000",
    icon: "🚀",
    earned: false,
    xpReward: 2000
  },
  {
    id: "rank-ascender",
    name: "Rank Ascender",
    description: "Improved global GSS rank by over 500 positions in one month",
    icon: "📈",
    earned: false,
    xpReward: 1500
  },
];

export function useUserProgress() {
  const [currentXp, setCurrentXp] = useState(6750);
  const [currentRank, setCurrentRank] = useState<Rank>(ranks[0]);
  const [nextRank, setNextRank] = useState<Rank | null>(ranks[1]);
  const [progress, setProgress] = useState(0);
  const [badges, setBadges] = useState<Badge[]>(availableBadges);
  const [streakDays, setStreakDays] = useState(4);
  
  // Calculate current rank and next rank based on XP
  useEffect(() => {
    // Find the current rank
    const rank = ranks.find(r => currentXp >= r.minXp && currentXp <= r.maxXp);
    if (rank) {
      setCurrentRank(rank);
    }
    
    // Find the next rank
    const nextRankIndex = ranks.findIndex(r => r.minXp > currentXp);
    if (nextRankIndex !== -1) {
      setNextRank(ranks[nextRankIndex]);
      
      // Calculate progress to next rank
      const xpForNextRank = ranks[nextRankIndex].minXp - currentRank.minXp;
      const xpProgress = currentXp - currentRank.minXp;
      setProgress((xpProgress / xpForNextRank) * 100);
    } else {
      setNextRank(null);
      setProgress(100); // Max rank reached
    }
  }, [currentXp, currentRank]);
  
  // In a real app, we would fetch this data from an API
  const awardXp = (amount: number) => {
    setCurrentXp(prev => prev + amount);
  };
  
  const earnBadge = (badgeId: string) => {
    setBadges(prev => 
      prev.map(badge => 
        badge.id === badgeId 
          ? { ...badge, earned: true } 
          : badge
      )
    );
    
    // Also award XP for the badge
    const badge = badges.find(b => b.id === badgeId);
    if (badge && !badge.earned) {
      awardXp(badge.xpReward);
    }
  };
  
  const incrementStreak = () => {
    setStreakDays(prev => prev + 1);
    // Could award XP for streak milestones
    if ((streakDays + 1) % 7 === 0) {
      awardXp(300); // Weekly streak bonus
    }
  };
  
  return {
    currentXp,
    currentRank,
    nextRank,
    progress,
    badges,
    earnedBadges: badges.filter(b => b.earned),
    streakDays,
    awardXp,
    earnBadge,
    incrementStreak
  };
}
