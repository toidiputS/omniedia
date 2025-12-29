import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface PlatformConnection {
  name: string;
  connected: boolean;
  account?: string;
  followers?: string;
  engagement?: number;
  lastSync?: Date;
}

interface ConnectionContextType {
  connections: PlatformConnection[];
  connectPlatform: (platform: string, account?: string, followers?: string, engagement?: number) => void;
  disconnectPlatform: (platform: string) => void;
  isPlatformConnected: (platform: string) => boolean;
  getConnectedPlatforms: () => PlatformConnection[];
  updatePlatformMetrics: (platform: string, followers?: string, engagement?: number) => void;
}

const ConnectionContext = createContext<ConnectionContextType | undefined>(undefined);

const initialConnections: PlatformConnection[] = [
  {
    name: 'Instagram',
    connected: true,
    account: '@jordansmith_photos',
    followers: '102.5K',
    engagement: 4.8,
    lastSync: new Date(Date.now() - 10 * 60 * 1000) // 10 minutes ago
  },
  {
    name: 'YouTube',
    connected: true,
    account: 'Jordan Smith Tech',
    followers: '75.3K',
    engagement: 3.2,
    lastSync: new Date(Date.now() - 15 * 60 * 1000) // 15 minutes ago
  },
  {
    name: 'Twitter',
    connected: true,
    account: '@jordansmith',
    followers: '36.7K',
    engagement: 2.1,
    lastSync: new Date(Date.now() - 20 * 60 * 1000) // 20 minutes ago
  },
  {
    name: 'Facebook',
    connected: false
  },
  {
    name: 'LinkedIn',
    connected: false
  },
  {
    name: 'TikTok',
    connected: true,
    account: '@tradersmith_tiktok',
    followers: '87.2K',
    engagement: 6.2,
    lastSync: new Date(Date.now() - 5 * 60 * 1000) // 5 minutes ago
  },
  {
    name: 'Twitch',
    connected: false
  },
  {
    name: 'Pinterest',
    connected: true,
    account: 'Trader Smith Creative',
    followers: '24.8K',
    engagement: 4.1,
    lastSync: new Date(Date.now() - 8 * 60 * 1000) // 8 minutes ago
  }
];

export function ConnectionProvider({ children }: { children: ReactNode }) {
  const [connections, setConnections] = useState<PlatformConnection[]>(initialConnections);

  const connectPlatform = (platform: string, account?: string, followers?: string, engagement?: number) => {
    setConnections(prev => 
      prev.map(conn => 
        conn.name === platform 
          ? {
              ...conn,
              connected: true,
              account: account || conn.account,
              followers: followers || conn.followers,
              engagement: engagement !== undefined ? engagement : conn.engagement,
              lastSync: new Date()
            }
          : conn
      )
    );
  };

  const disconnectPlatform = (platform: string) => {
    setConnections(prev => 
      prev.map(conn => 
        conn.name === platform 
          ? { ...conn, connected: false, lastSync: undefined }
          : conn
      )
    );
  };

  const isPlatformConnected = (platform: string): boolean => {
    const connection = connections.find(conn => conn.name === platform);
    return connection?.connected || false;
  };

  const getConnectedPlatforms = (): PlatformConnection[] => {
    return connections.filter(conn => conn.connected);
  };

  const updatePlatformMetrics = (platform: string, followers?: string, engagement?: number) => {
    setConnections(prev => 
      prev.map(conn => 
        conn.name === platform 
          ? {
              ...conn,
              followers: followers || conn.followers,
              engagement: engagement !== undefined ? engagement : conn.engagement,
              lastSync: new Date()
            }
          : conn
      )
    );
  };

  const value: ConnectionContextType = {
    connections,
    connectPlatform,
    disconnectPlatform,
    isPlatformConnected,
    getConnectedPlatforms,
    updatePlatformMetrics
  };

  return (
    <ConnectionContext.Provider value={value}>
      {children}
    </ConnectionContext.Provider>
  );
}

export { ConnectionContext };
