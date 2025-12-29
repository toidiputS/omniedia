"use client"

import type { Variants } from "motion/react"
import * as motion from "motion/react-client"
import { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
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
  ShieldCheck,
  Check,
  Clock
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/hooks/useAuth"
import { useConnections } from "@/hooks/useConnections"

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

const useDimensions = (ref: React.RefObject<HTMLDivElement | null>) => {
    const dimensions = useRef({ width: 0, height: 0 })

    useEffect(() => {
        if (ref.current) {
            dimensions.current.width = ref.current.offsetWidth
            dimensions.current.height = ref.current.offsetHeight
        }
    }, [ref])

    return dimensions.current
}

export default function AnimatedMenu() {
    const [isOpen, setIsOpen] = useState(false)
    const containerRef = useRef<HTMLDivElement>(null)
    const { height } = useDimensions(containerRef)
    const { pathname } = useLocation()
    const { user, isAdmin } = useAuth()
    const { isPlatformConnected } = useConnections()

    const mainMenuItems = [
        {
            title: "Home",
            icon: BarChart,
            url: "/",
        },
        {
            title: "History",
            icon: Clock,
            url: "/history",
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
    ]

    const adminMenuItem = {
        title: "Admin Dashboard",
        icon: ShieldCheck,
        url: "/admin",
    }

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
    ]

    return (
        <div className="relative">
            <motion.nav
                initial={false}
                animate={isOpen ? "open" : "closed"}
                custom={height}
                ref={containerRef}
                className="relative z-50"
            >
                <motion.div 
                    className="absolute top-0 left-0 w-80 h-full bg-slate-800 border-r border-slate-700" 
                    variants={sidebarVariants} 
                />
                <Navigation 
                    mainMenuItems={mainMenuItems}
                    adminMenuItem={adminMenuItem}
                    platformsItems={platformsItems}
                    pathname={pathname}
                    isAdmin={isAdmin}
                    isPlatformConnected={isPlatformConnected}
                />
                <MenuToggle toggle={() => setIsOpen(!isOpen)} />
                {isOpen && (
                    <div className="absolute top-4 left-4 right-4 pointer-events-none">
                        <div className="flex items-center gap-2">
                            <div className="bg-gradient-to-r from-omni-purple via-omni-teal to-omni-orange p-0.5 rounded-lg">
                                <div className="bg-white dark:bg-omni-dark rounded-lg p-1">
                                    <span className="font-bold text-xl score-gradient">O</span>
                                </div>
                            </div>
                            <span className="font-bold text-xl text-white">OMNIEDIA</span>
                        </div>
                    </div>
                )}
                {isOpen && (
                    <div className="absolute bottom-4 left-4 right-4 pointer-events-none">
                        <div className="flex items-center space-x-2">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center">
                                <User className="h-4 w-4 text-slate-300" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white">{user?.user_metadata?.username || 'User'}</p>
                                <p className="text-xs text-slate-400">{user?.email || 'Sign in to track your score'}</p>
                            </div>
                        </div>
                    </div>
                )}
            </motion.nav>
        </div>
    )
}

const navVariants = {
    open: {
        transition: { staggerChildren: 0.07, delayChildren: 0.2 },
    },
    closed: {
        transition: { staggerChildren: 0.05, staggerDirection: -1 },
    },
}

interface NavigationProps {
    mainMenuItems: MenuItem[]
    adminMenuItem: MenuItem
    platformsItems: MenuItem[]
    pathname: string
    isAdmin: boolean
    isPlatformConnected: (platform: string) => boolean
}

interface MenuItem {
    title: string
    icon: React.ComponentType<{ className?: string }>
    url: string
}

const Navigation = ({ mainMenuItems, adminMenuItem, platformsItems, pathname, isAdmin, isPlatformConnected }: NavigationProps) => (
    <motion.ul className="absolute top-20 left-0 w-72 list-none p-6 m-0" variants={navVariants}>
        {mainMenuItems.map((item, i) => (
            <AnimatedMenuItem 
                key={`main-${item.title}`}
                item={item} 
                i={i} 
                pathname={pathname}
                isActive={pathname === item.url}
            />
        ))}
        
        {isAdmin && (
            <AnimatedMenuItem 
                key="admin"
                item={adminMenuItem} 
                i={mainMenuItems.length} 
                pathname={pathname}
                isActive={pathname === adminMenuItem.url}
                isSpecial
            />
        )}

        <div className="h-px bg-slate-700 my-4 mx-2" />

        {platformsItems.map((item, i) => (
            <AnimatedMenuItem 
                key={`platform-${item.title}`}
                item={item} 
                i={mainMenuItems.length + (isAdmin ? 1 : 0) + i + 1} 
                pathname={pathname}
                isActive={pathname === item.url}
                isConnected={isPlatformConnected(item.title)}
            />
        ))}
    </motion.ul>
)

const itemVariants = {
    open: {
        y: 0,
        opacity: 1,
        transition: {
            y: { stiffness: 1000, velocity: -100 },
        },
    },
    closed: {
        y: 50,
        opacity: 0,
        transition: {
            y: { stiffness: 1000 },
        },
    },
}

const colors = ["#FF008C", "#D309E1", "#9C1AFF", "#7700FF", "#4400FF"]

interface AnimatedMenuItemProps {
    item: MenuItem
    i: number
    pathname: string
    isActive: boolean
    isConnected?: boolean
    isSpecial?: boolean
}

const AnimatedMenuItem = ({ item, i, pathname, isActive, isConnected, isSpecial }: AnimatedMenuItemProps) => {
    const border = `2px solid ${colors[i % colors.length]}`
    
    return (
        <motion.li
            className={cn(
                "flex items-center justify-between p-3 mb-2 cursor-pointer rounded-lg transition-colors",
                isActive ? "bg-slate-700" : "hover:bg-slate-700/50",
                !isConnected && isConnected !== undefined && "opacity-60"
            )}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
        >
            <Link to={item.url} className="flex items-center gap-3 flex-1">
                <div className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center",
                    isSpecial ? "bg-gradient-to-r from-omni-purple/20 to-omni-teal/20" : ""
                )}>
                    <item.icon className={cn(
                        "w-4 h-4", 
                        isConnected && "text-green-400",
                        isActive && "text-white",
                        !isActive && !isConnected && "text-slate-400"
                    )} />
                </div>
                <span className={cn(
                    "text-sm font-medium",
                    isActive && "text-white",
                    !isActive && "text-slate-300"
                )}>{item.title}</span>
            </Link>
            {isConnected !== undefined && (
                isConnected ? (
                    <Check className="w-3 h-3 text-green-400" />
                ) : (
                    <span className="text-xs text-slate-500">Connect</span>
                )
            )}
        </motion.li>
    )
}

const sidebarVariants: Variants = {
    open: (height = 1000) => ({
        clipPath: `circle(${height * 2 + 200}px at 40px 40px)`,
        transition: {
            type: "spring",
            stiffness: 20,
            restDelta: 2,
        },
    }),
    closed: {
        clipPath: "circle(30px at 40px 40px)",
        transition: {
            delay: 0.2,
            type: "spring",
            stiffness: 400,
            damping: 40,
        },
    },
}

interface PathProps {
    d?: string
    variants: Variants
    transition?: { duration: number }
}

const Path = (props: PathProps) => (
    <motion.path
        fill="transparent"
        strokeWidth="3"
        stroke="hsl(0, 0%, 98%)"
        strokeLinecap="round"
        {...props}
    />
)

const MenuToggle = ({ toggle }: { toggle: () => void }) => (
    <button 
        className="absolute top-4 left-4 w-12 h-12 rounded-full bg-slate-800 border border-slate-700 hover:bg-slate-700 transition-colors outline-none cursor-pointer z-10 flex items-center justify-center"
        onClick={toggle}
        aria-label="Toggle navigation menu"
        title="Toggle navigation menu"
    >
        <svg width="23" height="23" viewBox="0 0 23 23">
            <Path
                variants={{
                    closed: { d: "M 2 2.5 L 20 2.5" },
                    open: { d: "M 3 16.5 L 17 2.5" },
                }}
            />
            <Path
                d="M 2 9.423 L 20 9.423"
                variants={{
                    closed: { opacity: 1 },
                    open: { opacity: 0 },
                }}
                transition={{ duration: 0.1 }}
            />
            <Path
                variants={{
                    closed: { d: "M 2 16.346 L 20 16.346" },
                    open: { d: "M 3 2.5 L 17 16.346" },
                }}
            />
        </svg>
    </button>
)
