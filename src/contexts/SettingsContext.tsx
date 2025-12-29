import { createContext, useContext, useEffect, useState, ReactNode } from 'react';

interface SettingsState {
  // Appearance
  theme: 'light' | 'dark' | 'system';
  layoutMode: 'compact' | 'normal' | 'detailed';
  animations: boolean;
  
  // Notifications
  scoreUpdates: boolean;
  rankChanges: boolean;
  newBadges: boolean;
  platformUpdates: boolean;
  emailDigest: boolean;
  emailNotifications: boolean;
  pushNotifications: boolean;
  smsNotifications: boolean;
  
  // Privacy
  profileVisibility: 'public' | 'followers' | 'private';
  showOnLeaderboard: boolean;
  showConnectedAccounts: boolean;
  showEngagementStats: boolean;
  showGlobalScore: boolean;
  
  // Profile
  displayName: string;
  username: string;
  bio: string;
  website: string;
  location: string;
  
  // Account
  email: string;
  twoFactorEnabled: boolean;
  subscriptionPlan: 'free' | 'pro';
}

export interface SettingsContextType {
  settings: SettingsState;
  updateSetting: <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => void;
  saveSettings: () => boolean;
  resetSettings: () => void;
  isLoading: boolean;
}

const defaultSettings: SettingsState = {
  // Appearance
  theme: 'system',
  layoutMode: 'normal',
  animations: true,
  
  // Notifications
  scoreUpdates: true,
  rankChanges: true,
  newBadges: true,
  platformUpdates: false,
  emailDigest: true,
  emailNotifications: true,
  pushNotifications: true,
  smsNotifications: false,
  
  // Privacy
  profileVisibility: 'public',
  showOnLeaderboard: true,
  showConnectedAccounts: true,
  showEngagementStats: false,
  showGlobalScore: true,
  
  // Profile
  displayName: 'Jordan Smith',
  username: 'jordansmith',
  bio: 'Digital content creator | Tech enthusiast | Photography lover',
  website: '',
  location: '',
  
  // Account
  email: 'jordan.smith@example.com',
  twoFactorEnabled: false,
  subscriptionPlan: 'free',
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export { SettingsContext };

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SettingsState>(defaultSettings);
  const [isLoading, setIsLoading] = useState(true);

  // Load settings from localStorage on mount
  useEffect(() => {
    try {
      const savedSettings = localStorage.getItem('omniscore-settings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        
        // Migrate old compactMode to new layoutMode
        if (parsed.compactMode !== undefined && parsed.layoutMode === undefined) {
          parsed.layoutMode = parsed.compactMode ? 'compact' : 'normal';
          delete parsed.compactMode; // Remove old property
        }
        
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Apply theme changes to document
  useEffect(() => {
    const applyTheme = () => {
      const root = window.document.documentElement;
      root.classList.remove('light', 'dark');

      if (settings.theme === 'system') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        root.classList.add(systemTheme);
      } else {
        root.classList.add(settings.theme);
      }
    };

    applyTheme();

    // Listen for system theme changes if using system theme
    if (settings.theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', applyTheme);
      return () => mediaQuery.removeEventListener('change', applyTheme);
    }
  }, [settings.theme]);

  // Apply layout mode to document
  useEffect(() => {
    const root = window.document.documentElement;
    // Remove all layout mode classes
    root.classList.remove('compact-mode', 'detailed-mode');
    
    // Add the appropriate layout mode class
    if (settings.layoutMode === 'compact') {
      root.classList.add('compact-mode');
    } else if (settings.layoutMode === 'detailed') {
      root.classList.add('detailed-mode');
    }
    // 'normal' mode doesn't need any special class
  }, [settings.layoutMode]);

  const updateSetting = <K extends keyof SettingsState>(key: K, value: SettingsState[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const saveSettings = (): boolean => {
    try {
      localStorage.setItem('omniscore-settings', JSON.stringify(settings));
      return true;
    } catch (error) {
      console.error('Failed to save settings:', error);
      return false;
    }
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    saveSettings();
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSetting,
        saveSettings,
        resetSettings,
        isLoading,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
