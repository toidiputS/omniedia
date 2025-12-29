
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
  category: 'milestone' | 'engagement' | 'growth' | 'consistency' | 'special' | 'micro' | 'legendary';
  rarity: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';
  progress?: number;
  maxProgress?: number;
  unlockedAt?: string;
  badgeColor?: string;
}

// Comprehensive achievement system with 60+ achievements
export const availableBadges: Badge[] = [
  // === MILESTONE ACHIEVEMENTS ===
  {
    id: "arena-entrant",
    name: "Arena Entrant",
    description: "First successful login",
    icon: "🏟️",
    earned: true,
    xpReward: 100,
    category: 'milestone',
    rarity: 'common',
    badgeColor: '#10b981'
  },
  {
    id: "first-post",
    name: "Content Creator",
    description: "Made your first post",
    icon: "📝",
    earned: true,
    xpReward: 150,
    category: 'milestone',
    rarity: 'common',
    badgeColor: '#3b82f6'
  },
  {
    id: "first-follower",
    name: "First Follower",
    description: "Gained your first follower",
    icon: "👤",
    earned: true,
    xpReward: 200,
    category: 'milestone',
    rarity: 'common',
    badgeColor: '#8b5cf6'
  },

  // === CONNECTION ACHIEVEMENTS ===
  {
    id: "social-starter",
    name: "Social Starter",
    description: "Connected 2 social platforms",
    icon: "🔌",
    earned: true,
    xpReward: 250,
    category: 'growth',
    rarity: 'common',
    badgeColor: '#06b6d4'
  },
  {
    id: "triple-threat",
    name: "Triple Threat",
    description: "Connected accounts from 3 distinct platforms",
    icon: "🔗",
    earned: true,
    xpReward: 300,
    category: 'growth',
    rarity: 'rare',
    badgeColor: '#6366f1'
  },
  {
    id: "platform-master",
    name: "Platform Master",
    description: "Connected 4 different platforms",
    icon: "🌐",
    earned: false,
    xpReward: 600,
    category: 'growth',
    rarity: 'rare',
    badgeColor: '#8b5cf6'
  },
  {
    id: "omni-connector",
    name: "OmniConnector",
    description: "Connected accounts from 5+ distinct platforms",
    icon: "🌍",
    earned: false,
    xpReward: 1000,
    category: 'growth',
    rarity: 'epic',
    badgeColor: '#ec4899'
  },
  {
    id: "social-savant",
    name: "Social Savant",
    description: "Connected all available platforms",
    icon: "🎯",
    earned: false,
    xpReward: 2000,
    category: 'growth',
    rarity: 'legendary',
    badgeColor: '#f59e0b'
  },

  // === FOLLOWER MILESTONES ===
  {
    id: "follower-foundation",
    name: "Follower Foundation",
    description: "Reached 1,000 total aggregated followers",
    icon: "👥",
    earned: true,
    xpReward: 200,
    category: 'growth',
    rarity: 'common',
    badgeColor: '#10b981'
  },
  {
    id: "community-builder",
    name: "Community Builder",
    description: "Reached 2,500 total aggregated followers",
    icon: "🏘️",
    earned: true,
    xpReward: 400,
    category: 'growth',
    rarity: 'common',
    badgeColor: '#22c55e'
  },
  {
    id: "10k-collective",
    name: "10k Collective",
    description: "Reached 10,000 total aggregated followers",
    icon: "🌟",
    earned: true,
    xpReward: 500,
    category: 'growth',
    rarity: 'rare',
    badgeColor: '#3b82f6'
  },
  {
    id: "25k-influence",
    name: "25k Influence",
    description: "Reached 25,000 total aggregated followers",
    icon: "⭐",
    earned: false,
    xpReward: 750,
    category: 'growth',
    rarity: 'rare',
    badgeColor: '#6366f1'
  },
  {
    id: "50k-force",
    name: "50k Force",
    description: "Reached 50,000 total aggregated followers",
    icon: "💫",
    earned: false,
    xpReward: 1200,
    category: 'growth',
    rarity: 'epic',
    badgeColor: '#8b5cf6'
  },
  {
    id: "100k-command",
    name: "100k Command",
    description: "Reached 100,000 total aggregated followers",
    icon: "👑",
    earned: true,
    xpReward: 1500,
    category: 'growth',
    rarity: 'epic',
    badgeColor: '#ec4899'
  },
  {
    id: "250k-empire",
    name: "250k Empire",
    description: "Reached 250,000 total aggregated followers",
    icon: "🏰",
    earned: false,
    xpReward: 2500,
    category: 'growth',
    rarity: 'legendary',
    badgeColor: '#f59e0b'
  },
  {
    id: "500k-dominance",
    name: "500k Dominance",
    description: "Reached 500,000 total aggregated followers",
    icon: "⚡",
    earned: false,
    xpReward: 4000,
    category: 'growth',
    rarity: 'legendary',
    badgeColor: '#f97316'
  },
  {
    id: "millionaire-milestone",
    name: "Millionaire Milestone",
    description: "Reached 1,000,000 total aggregated followers",
    icon: "💎",
    earned: false,
    xpReward: 5000,
    category: 'growth',
    rarity: 'mythic',
    badgeColor: '#ef4444'
  },

  // === VIEW/IMPRESSION MILESTONES ===
  {
    id: "view-vanguard",
    name: "View Vanguard",
    description: "Achieved 100,000 total aggregated views/impressions",
    icon: "👁️",
    earned: true,
    xpReward: 500,
    category: 'engagement',
    rarity: 'common',
    badgeColor: '#3b82f6'
  },
  {
    id: "visibility-virtuoso",
    name: "Visibility Virtuoso",
    description: "Achieved 250,000 total aggregated views/impressions",
    icon: "🔍",
    earned: false,
    xpReward: 800,
    category: 'engagement',
    rarity: 'rare',
    badgeColor: '#6366f1'
  },
  {
    id: "500k-spotlight",
    name: "500k Spotlight",
    description: "Achieved 500,000 total aggregated views/impressions",
    icon: "💡",
    earned: false,
    xpReward: 1200,
    category: 'engagement',
    rarity: 'epic',
    badgeColor: '#8b5cf6'
  },
  {
    id: "million-views-club",
    name: "Million Views Club",
    description: "Achieved 1,000,000 total aggregated views/impressions",
    icon: "🎬",
    earned: true,
    xpReward: 2000,
    category: 'engagement',
    rarity: 'epic',
    badgeColor: '#ec4899'
  },
  {
    id: "viral-visionary",
    name: "Viral Visionary",
    description: "Achieved 5,000,000 total aggregated views/impressions",
    icon: "🚀",
    earned: false,
    xpReward: 4000,
    category: 'engagement',
    rarity: 'legendary',
    badgeColor: '#f59e0b'
  },
  {
    id: "view-emperor",
    name: "View Emperor",
    description: "Achieved 10,000,000 total aggregated views/impressions",
    icon: "👑",
    earned: false,
    xpReward: 6000,
    category: 'engagement',
    rarity: 'mythic',
    badgeColor: '#ef4444'
  },

  // === ENGAGEMENT ACHIEVEMENTS ===
  {
    id: "engagement-starter",
    name: "Engagement Starter",
    description: "Achieved 10,000 total weighted engagement actions",
    icon: "🤝",
    earned: false,
    xpReward: 300,
    category: 'engagement',
    rarity: 'common',
    badgeColor: '#10b981'
  },
  {
    id: "interaction-enthusiast",
    name: "Interaction Enthusiast",
    description: "Achieved 25,000 total weighted engagement actions",
    icon: "💬",
    earned: false,
    xpReward: 500,
    category: 'engagement',
    rarity: 'common',
    badgeColor: '#22c55e'
  },
  {
    id: "engagement-engine",
    name: "Engagement Engine",
    description: "Achieved 50,000 total weighted engagement actions",
    icon: "⚙️",
    earned: false,
    xpReward: 1000,
    category: 'engagement',
    rarity: 'rare',
    badgeColor: '#3b82f6'
  },
  {
    id: "social-butterfly",
    name: "Social Butterfly",
    description: "Achieved 100,000 total weighted engagement actions",
    icon: "🦋",
    earned: false,
    xpReward: 1500,
    category: 'engagement',
    rarity: 'epic',
    badgeColor: '#8b5cf6'
  },
  {
    id: "community-champion",
    name: "Community Champion",
    description: "Achieved 500,000 total weighted engagement actions",
    icon: "🏆",
    earned: false,
    xpReward: 3000,
    category: 'engagement',
    rarity: 'legendary',
    badgeColor: '#f59e0b'
  },
  {
    id: "engagement-emperor",
    name: "Engagement Emperor",
    description: "Achieved 1,000,000 total weighted engagement actions",
    icon: "🌟",
    earned: false,
    xpReward: 5000,
    category: 'engagement',
    rarity: 'mythic',
    badgeColor: '#ef4444'
  },

  // === CONSISTENCY ACHIEVEMENTS ===
  {
    id: "daily-dedication",
    name: "Daily Dedication",
    description: "Logged in 7 consecutive days",
    icon: "📅",
    earned: true,
    xpReward: 300,
    category: 'consistency',
    rarity: 'common',
    badgeColor: '#10b981'
  },
  {
    id: "weekly-warrior",
    name: "Weekly Warrior",
    description: "Logged in 14 consecutive days",
    icon: "⚔️",
    earned: false,
    xpReward: 500,
    category: 'consistency',
    rarity: 'rare',
    badgeColor: '#6366f1'
  },
  {
    id: "monthly-master",
    name: "Monthly Master",
    description: "Logged in 30 consecutive days",
    icon: "🗓️",
    earned: false,
    xpReward: 1000,
    category: 'consistency',
    rarity: 'epic',
    badgeColor: '#8b5cf6'
  },
  {
    id: "quarterly-queen",
    name: "Quarterly Queen",
    description: "Logged in 90 consecutive days",
    icon: "👑",
    earned: false,
    xpReward: 2000,
    category: 'consistency',
    rarity: 'legendary',
    badgeColor: '#ec4899'
  },
  {
    id: "yearly-legend",
    name: "Yearly Legend",
    description: "Logged in 365 consecutive days",
    icon: "🌟",
    earned: false,
    xpReward: 5000,
    category: 'consistency',
    rarity: 'mythic',
    badgeColor: '#f59e0b'
  },

  // === CONTENT CREATION ACHIEVEMENTS ===
  {
    id: "content-casual",
    name: "Content Casual",
    description: "Created 10 posts across all platforms",
    icon: "📝",
    earned: false,
    xpReward: 200,
    category: 'engagement',
    rarity: 'common',
    badgeColor: '#10b981'
  },
  {
    id: "content-regular",
    name: "Content Regular",
    description: "Created 50 posts across all platforms",
    icon: "📄",
    earned: false,
    xpReward: 500,
    category: 'engagement',
    rarity: 'rare',
    badgeColor: '#3b82f6'
  },
  {
    id: "content-machine",
    name: "Content Machine",
    description: "Created 100 posts across all platforms",
    icon: "🏭",
    earned: false,
    xpReward: 1000,
    category: 'engagement',
    rarity: 'epic',
    badgeColor: '#8b5cf6'
  },
  {
    id: "content-legend",
    name: "Content Legend",
    description: "Created 500 posts across all platforms",
    icon: "📚",
    earned: false,
    xpReward: 3000,
    category: 'engagement',
    rarity: 'legendary',
    badgeColor: '#f59e0b'
  },

  // === SPECIAL/LEGENDARY ACHIEVEMENTS ===
  {
    id: "gss-guru",
    name: "GSS Guru",
    description: "Reached a Global Social Score of 10,000",
    icon: "🚀",
    earned: false,
    xpReward: 2000,
    category: 'special',
    rarity: 'legendary',
    badgeColor: '#8b5cf6'
  },
  {
    id: "rank-ascender",
    name: "Rank Ascender",
    description: "Improved global GSS rank by over 500 positions in one month",
    icon: "📈",
    earned: false,
    xpReward: 1500,
    category: 'special',
    rarity: 'epic',
    badgeColor: '#22c55e'
  },
  {
    id: "viral-sensation",
    name: "Viral Sensation",
    description: "Single post reached 100,000+ views",
    icon: "🔥",
    earned: false,
    xpReward: 3000,
    category: 'special',
    rarity: 'legendary',
    badgeColor: '#ef4444'
  },
  {
    id: "platform-perfectionist",
    name: "Platform Perfectionist",
    description: "Reached 10,000+ followers on a single platform",
    icon: "💎",
    earned: false,
    xpReward: 2500,
    category: 'special',
    rarity: 'epic',
    badgeColor: '#6366f1'
  },

  // === MICRO-ACHIEVEMENTS (Quick wins) ===
  {
    id: "first-like",
    name: "First Like",
    description: "Received your first like",
    icon: "❤️",
    earned: true,
    xpReward: 50,
    category: 'micro',
    rarity: 'common',
    badgeColor: '#ef4444'
  },
  {
    id: "first-comment",
    name: "First Comment",
    description: "Received your first comment",
    icon: "💬",
    earned: true,
    xpReward: 75,
    category: 'micro',
    rarity: 'common',
    badgeColor: '#3b82f6'
  },
  {
    id: "first-share",
    name: "First Share",
    description: "Someone shared your content",
    icon: "🔄",
    earned: false,
    xpReward: 100,
    category: 'micro',
    rarity: 'common',
    badgeColor: '#10b981'
  },
  {
    id: "profile-complete",
    name: "Profile Complete",
    description: "Completed your profile setup",
    icon: "✅",
    earned: true,
    xpReward: 100,
    category: 'micro',
    rarity: 'common',
    badgeColor: '#22c55e'
  },
  {
    id: "early-bird",
    name: "Early Bird",
    description: "Logged in before 8 AM for a week",
    icon: "🌅",
    earned: false,
    xpReward: 150,
    category: 'micro',
    rarity: 'rare',
    badgeColor: '#f59e0b'
  },
  {
    id: "night-owl",
    name: "Night Owl",
    description: "Logged in after 10 PM for a week",
    icon: "🦉",
    earned: false,
    xpReward: 150,
    category: 'micro',
    rarity: 'rare',
    badgeColor: '#6366f1'
  },
  {
    id: "explorer",
    name: "Explorer",
    description: "Visited all sections of the app",
    icon: "🗺️",
    earned: false,
    xpReward: 200,
    category: 'micro',
    rarity: 'rare',
    badgeColor: '#8b5cf6'
  },
  {
    id: "helper",
    name: "Helper",
    description: "Helped 5 other users (community engagement)",
    icon: "🤝",
    earned: false,
    xpReward: 300,
    category: 'micro',
    rarity: 'epic',
    badgeColor: '#10b981'
  },

  // === CHALLENGE-BASED ACHIEVEMENTS ===
  {
    id: "challenge-rookie",
    name: "Challenge Rookie",
    description: "Completed your first daily challenge",
    icon: "🎯",
    earned: false,
    xpReward: 250,
    category: 'special',
    rarity: 'common',
    badgeColor: '#3b82f6'
  },
  {
    id: "challenge-veteran",
    name: "Challenge Veteran",
    description: "Completed 25 total challenges",
    icon: "⭐",
    earned: false,
    xpReward: 750,
    category: 'special',
    rarity: 'rare',
    badgeColor: '#6366f1'
  },
  {
    id: "challenge-master",
    name: "Challenge Master",
    description: "Completed 100 total challenges",
    icon: "🏆",
    earned: false,
    xpReward: 2000,
    category: 'special',
    rarity: 'epic',
    badgeColor: '#8b5cf6'
  },
  {
    id: "perfect-day-champ",
    name: "Perfect Day Champ",
    description: "Completed all daily challenges in a single day 5 times",
    icon: "👑",
    earned: false,
    xpReward: 1500,
    category: 'special',
    rarity: 'legendary',
    badgeColor: '#f59e0b'
  },

  // === MYTHIC ACHIEVEMENTS (Ultra rare) ===
  {
    id: "social-god",
    name: "Social God",
    description: "Reached 10,000,000+ total aggregated followers",
    icon: "🌟",
    earned: false,
    xpReward: 10000,
    category: 'legendary',
    rarity: 'mythic',
    badgeColor: '#ef4444'
  },
  {
    id: "content-creator-elite",
    name: "Content Creator Elite",
    description: "Created 1,000+ posts with 1M+ total views",
    icon: "🎬",
    earned: false,
    xpReward: 8000,
    category: 'legendary',
    rarity: 'mythic',
    badgeColor: '#f59e0b'
  },
  {
    id: "engagement-master",
    name: "Engagement Master",
    description: "Achieved 5M+ total weighted engagement actions",
    icon: "💫",
    earned: false,
    xpReward: 7500,
    category: 'legendary',
    rarity: 'mythic',
    badgeColor: '#ec4899'
  }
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
