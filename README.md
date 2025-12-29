# Omniedia - Social Media Analytics & Gamification Platform

A comprehensive social media analytics platform that combines powerful performance tracking with engaging gamification elements to help content creators optimize their online presence.

## Features

- **Multi-Platform Analytics**: Connect and track performance across Instagram, TikTok, YouTube, Twitter, Facebook, LinkedIn, Pinterest, and Twitch
- **Gamification System**: Earn badges, climb leaderboards, and unlock achievements based on your social media performance
- **Real-time Dashboards**: Monitor follower growth, engagement rates, and content performance with beautiful visualizations
- **Progress Tracking**: Set goals and track your journey toward social media milestones
- **Rank System**: Climb through different ranks as you improve your social media presence

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Framework**: shadcn/ui with Radix UI components
- **Styling**: Tailwind CSS with custom animations
- **Charts**: Recharts for data visualization
- **Backend**: Supabase for authentication and data storage
- **State Management**: React Query for server state

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1.Clone the repository:

```bash
git clone https://github.com/toidiputs/omniedia.git
cd omniedia
```

2.Install dependencies:

```bash
npm install
```

3.Set up environment variables:

```bash
cp .env.example .env
# Add your Supabase credentials to .env
```

4.Start the development server:

```bash
npm run dev
```

5.Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (shadcn/ui)
│   ├── auth/           # Authentication components
│   ├── dashboard/      # Dashboard specific components
│   ├── gamification/   # Gamification components
│   └── layout/         # Layout components
├── contexts/           # React contexts
├── hooks/              # Custom React hooks
├── pages/              # Page components
├── styles/             # Custom CSS files
└── lib/                # Utility functions

## Key Components

### Analytics Dashboard

- Real-time performance metrics
- Multi-platform data aggregation
- Interactive charts and graphs
- Goal progress tracking

### Gamification System

- Achievement badges with different rarity levels
- XP-based progression system
- Daily challenges and milestones
- Leaderboard rankings

### Platform Integration

- OAuth authentication for major social platforms
- API integration for data fetching
- Automated performance metrics calculation

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support and questions, please open an issue on GitHub or contact the maintainers.

---

Built with ❤️ for the social media creator community
