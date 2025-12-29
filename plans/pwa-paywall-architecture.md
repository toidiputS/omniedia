# PWA + Paywall Architecture Design

## System Architecture Overview

```mermaid
graph TB
    subgraph "Client Layer"
        PWA[PWA Application]
        SW[Service Worker]
        IDB[IndexedDB]
        CACHE[Cache API]
    end

    subgraph "Authentication Layer"
        PAYWALL[Paywall Gateway]
        TOKEN[Token Manager]
        AUTH[Auth Context]
    end

    subgraph "Data Layer"
        SYNC[Sync Manager]
        API[API Gateway]
        SUPABASE[Supabase Data]
    end

    subgraph "PWA Infrastructure"
        MANIFEST[Web App Manifest]
        INSTALL[Install Prompt]
        UPDATE[Update Manager]
    end

    PWA --> SW
    PWA --> IDB
    PWA --> CACHE
    PWA --> AUTH
    AUTH --> TOKEN
    TOKEN --> PAYWALL
    PWA --> SYNC
    SYNC --> API
    API --> SUPABASE
    PWA --> MANIFEST
    PWA --> INSTALL
    SW --> UPDATE
```

## Core Architecture Components

### 1. Paywall Integration Layer

#### PaywallService

```typescript
interface PaywallConfig {
  apiEndpoint: string;
  clientId: string;
  redirectUri: string;
  scopes: string[];
}

interface PaywallUser {
  id: string;
  email: string;
  name: string;
  subscriptionTier: "free" | "premium" | "enterprise";
  subscriptionStatus: "active" | "expired" | "cancelled" | "trial";
  expiresAt: Date;
  metadata: Record<string, any>;
}

interface PaywallService {
  // Authentication
  authenticate(): Promise<string>; // Returns authorization URL
  handleCallback(code: string): Promise<PaywallUser>;
  refreshToken(): Promise<PaywallUser>;
  signOut(): Promise<void>;

  // Access Control
  validateAccess(): Promise<boolean>;
  checkSubscription(): Promise<SubscriptionStatus>;
  hasFeature(feature: string): boolean;

  // User Management
  getCurrentUser(): PaywallUser | null;
  updateProfile(data: Partial<PaywallUser>): Promise<void>;
}
```

#### TokenManager

```typescript
interface AccessToken {
  token: string;
  expiresAt: Date;
  refreshToken: string;
  userId: string;
  permissions: string[];
}

class TokenManager {
  private storage: SecureStorage;

  async storeToken(token: AccessToken): Promise<void>;
  async getToken(): Promise<AccessToken | null>;
  async refreshToken(): Promise<AccessToken | null>;
  async revokeToken(): Promise<void>;
  async isTokenValid(): Promise<boolean>;
}
```

### 2. Authentication Context

#### PaywallAuthContext

```typescript
interface PaywallAuthContextType {
  // User state
  user: PaywallUser | null;
  loading: boolean;
  error: string | null;

  // Authentication
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;

  // Access control
  hasAccess: boolean;
  subscriptionTier: string;
  canAccessFeature: (feature: string) => boolean;

  // Subscription management
  subscriptionStatus: SubscriptionStatus;
  renewSubscription: () => Promise<void>;
}

class PaywallAuthProvider implements PaywallAuthContextType {
  // Implementation with React Context
}
```

#### ProtectedRoute Component

```typescript
interface ProtectedRouteProps {
  children: React.ReactNode;
  requiredTier?: "free" | "premium" | "enterprise";
  requiredFeatures?: string[];
  fallback?: React.ComponentType;
}

function ProtectedRoute({
  children,
  requiredTier = "free",
  requiredFeatures = [],
  fallback: FallbackComponent,
}: ProtectedRouteProps) {
  const { user, hasAccess, loading, signIn } = usePaywallAuth();

  if (loading) return <LoadingSpinner />;

  if (!user) {
    return <RedirectToPaywall />;
  }

  if (!hasAccess) {
    return <FallbackComponent />;
  }

  return <>{children}</>;
}
```

### 3. PWA Infrastructure

#### Service Worker Architecture

```typescript
// service-worker.ts
interface CacheStrategy {
  name: string;
  pattern: RegExp;
  strategy: "cache-first" | "network-first" | "stale-while-revalidate";
  maxAge?: number;
  maxEntries?: number;
}

interface OfflineOperation {
  id: string;
  type: "CREATE" | "UPDATE" | "DELETE";
  endpoint: string;
  data: any;
  timestamp: Date;
  retries: number;
}

class PWAServiceWorker {
  private cacheManager: CacheManager;
  private syncManager: SyncManager;

  // Cache strategies
  private cacheStrategies: CacheStrategy[] = [
    {
      name: "static-assets",
      pattern: /\.(js|css|woff2?|png|jpg|jpeg|svg)$/,
      strategy: "cache-first",
      maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      maxEntries: 100,
    },
    {
      name: "api-data",
      pattern: /\/api\/analytics/,
      strategy: "network-first",
      maxAge: 5 * 60 * 1000, // 5 minutes
      maxEntries: 50,
    },
    {
      name: "user-data",
      pattern: /\/api\/user/,
      strategy: "stale-while-revalidate",
      maxAge: 10 * 60 * 1000, // 10 minutes
      maxEntries: 30,
    },
  ];

  // Background sync
  async queueOfflineOperation(operation: OfflineOperation): Promise<void>;
  async processSyncQueue(): Promise<void>;
  async handleBackgroundSync(event: SyncEvent): Promise<void>;
}
```

#### Web App Manifest

```json
{
  "name": "Omni Social Pulse",
  "short_name": "OmniPulse",
  "description": "Universal social media analytics with gamification",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#7c3aed",
  "orientation": "portrait-primary",
  "scope": "/",
  "lang": "en-US",
  "categories": ["productivity", "social", "analytics"],
  "icons": [
    {
      "src": "/icons/icon-72x72.png",
      "sizes": "72x72",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-96x96.png",
      "sizes": "96x96",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-128x128.png",
      "sizes": "128x128",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-144x144.png",
      "sizes": "144x144",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-152x152.png",
      "sizes": "152x152",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-384x384.png",
      "sizes": "384x384",
      "type": "image/png",
      "purpose": "maskable any"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable any"
    }
  ],
  "shortcuts": [
    {
      "name": "Dashboard",
      "short_name": "Dashboard",
      "description": "View your analytics dashboard",
      "url": "/",
      "icons": [{ "src": "/icons/dashboard.png", "sizes": "96x96" }]
    },
    {
      "name": "Leaderboard",
      "short_name": "Leaderboard",
      "description": "Check your ranking",
      "url": "/leaderboard",
      "icons": [{ "src": "/icons/leaderboard.png", "sizes": "96x96" }]
    }
  ],
  "screenshots": [
    {
      "src": "/screenshots/desktop-home.png",
      "sizes": "1280x720",
      "type": "image/png",
      "form_factor": "wide"
    },
    {
      "src": "/screenshots/mobile-home.png",
      "sizes": "375x812",
      "type": "image/png",
      "form_factor": "narrow"
    }
  ],
  "prefer_related_applications": false
}
```

### 4. Data Storage Strategy

#### IndexedDB Schema

```typescript
interface DatabaseSchema {
  // User data
  users: {
    keyPath: "id";
    data: {
      id: string;
      email: string;
      name: string;
      preferences: UserPreferences;
      subscriptionTier: string;
      lastSync: Date;
    };
  };

  // Analytics data
  analytics: {
    keyPath: "id";
    data: {
      id: string;
      userId: string;
      platform: string;
      metrics: PlatformMetrics;
      timestamp: Date;
      synced: boolean;
    };
  };

  // Gamification data
  gamification: {
    keyPath: "id";
    data: {
      id: string;
      userId: string;
      xp: number;
      rank: string;
      badges: Badge[];
      achievements: Achievement[];
      lastUpdated: Date;
    };
  };

  // Sync queue
  syncQueue: {
    keyPath: "id";
    data: {
      id: string;
      operation: "CREATE" | "UPDATE" | "DELETE";
      endpoint: string;
      data: any;
      timestamp: Date;
      retries: number;
      error?: string;
    };
  };

  // Offline cache
  offlineCache: {
    keyPath: "key";
    data: {
      key: string;
      data: any;
      expiresAt: Date;
      accessCount: number;
    };
  };
}

class OfflineStorage {
  private db: IDBDatabase;

  // User data
  async storeUser(user: PaywallUser): Promise<void>;
  async getUser(): Promise<PaywallUser | null>;

  // Analytics data
  async storeAnalytics(data: PlatformAnalytics[]): Promise<void>;
  async getAnalytics(platform?: string): Promise<PlatformAnalytics[]>;

  // Gamification data
  async storeGamification(data: GamificationData): Promise<void>;
  async getGamification(): Promise<GamificationData | null>;

  // Sync operations
  async queueOperation(operation: OfflineOperation): Promise<void>;
  async getSyncQueue(): Promise<OfflineOperation[]>;
  async removeFromQueue(id: string): Promise<void>;

  // Cache management
  async cacheData(key: string, data: any, ttl: number): Promise<void>;
  async getCachedData(key: string): Promise<any>;
  async cleanupExpired(): Promise<void>;
}
```

#### Cache Management

```typescript
interface CacheConfig {
  name: string;
  maxSize: number;
  maxAge: number;
  strategy: "LRU" | "LFU" | "TTL";
}

class CacheManager {
  private caches: Map<string, Cache> = new Map();

  async createCache(name: string, config: CacheConfig): Promise<Cache>;
  async get<T>(cacheName: string, key: string): Promise<T | null>;
  async set<T>(cacheName: string, key: string, value: T): Promise<void>;
  async delete(cacheName: string, key: string): Promise<void>;
  async clear(cacheName: string): Promise<void>;
  async cleanup(): Promise<void>;
}
```

### 5. Synchronization Strategy

#### SyncManager

```typescript
interface ConflictResolution {
  strategy: "local-wins" | "server-wins" | "manual-merge";
  timestamp: Date;
  userId: string;
}

interface SyncOperation {
  id: string;
  type: "PUSH" | "PULL" | "BIDIRECTIONAL";
  endpoint: string;
  data: any;
  timestamp: Date;
  conflicts?: ConflictResolution[];
}

class SyncManager {
  private storage: OfflineStorage;
  private network: NetworkManager;

  // Push changes to server
  async pushChanges(): Promise<SyncResult>;

  // Pull changes from server
  async pullChanges(): Promise<SyncResult>;

  // Resolve conflicts
  async resolveConflicts(conflicts: DataConflict[]): Promise<void>;

  // Background sync
  async scheduleSync(): Promise<void>;
  async handleBackgroundSync(): Promise<void>;

  // Network status handling
  async onNetwork恢复(): Promise<void>;
  onNetworkLost(): void;
}
```

### 6. Installation and Updates

#### InstallPrompt

```typescript
interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: "accepted" | "dismissed";
    platform: string;
  }>;
  prompt(): Promise<void>;
}

class InstallManager {
  private deferredPrompt: BeforeInstallPromptEvent | null = null;

  // Handle install prompt
  setupInstallPrompt(): void;
  async showInstallPrompt(): Promise<boolean>;

  // Check if app is installed
  isInstalled(): boolean;
  isStandalone(): boolean;

  // App update management
  async checkForUpdates(): Promise<UpdateInfo>;
  async applyUpdate(): Promise<void>;
}
```

## Data Flow Architecture

### Authentication Flow

```mermaid
sequenceDiagram
    participant U as User
    participant PWA as PWA App
    participant SW as Service Worker
    participant PW as Paywall
    participant DB as IndexedDB
    participant API as API Gateway

    U->>PWA: Access protected route
    PWA->>SW: Check cached auth
    SW->>DB: Get stored token
    alt Token valid
        DB-->>SW: Return valid token
        SW-->>PWA: Authenticated
        PWA->>API: Request with token
        API->>PW: Validate token
        PW-->>API: Token valid
        API-->>PWA: Return data
    else Token invalid/expired
        DB-->>SW: Token expired
        SW-->>PWA: Redirect to paywall
        PWA->>PW: Initiate auth flow
        PW->>PWA: Return auth URL
        PWA->>U: Redirect to paywall
        U->>PW: Complete payment/auth
        PW->>PWA: Return access token
        PWA->>DB: Store token securely
        PWA->>API: Continue with valid token
    end
```

### Data Synchronization Flow

```mermaid
sequenceDiagram
    participant PWA as PWA App
    participant SW as Service Worker
    participant IDB as IndexedDB
    participant SYNC as Sync Manager
    participant API as API Gateway

    PWA->>IDB: Store data locally
    IDB->>SYNC: Queue for sync
    SYNC->>SW: Register background sync

    alt Network available
        SW->>SYNC: Trigger background sync
        SYNC->>IDB: Get queued operations
        loop Process queue
            SYNC->>API: Send operation
            API-->>SYNC: Success/Failure
        end
        SYNC->>IDB: Update sync status
        SYNC->>PWA: Notify completion
    else Network unavailable
        SW->>SYNC: Queue for later
    end
```

## Security Architecture

### Token Security

```typescript
class SecureTokenStorage {
  private encryptionKey: CryptoKey;

  async storeEncrypted(token: AccessToken): Promise<void> {
    const encrypted = await this.encrypt(JSON.stringify(token));
    await localStorage.setItem("access_token", encrypted);
  }

  async retrieveDecrypted(): Promise<AccessToken | null> {
    const encrypted = await localStorage.getItem("access_token");
    if (!encrypted) return null;

    const decrypted = await this.decrypt(encrypted);
    return JSON.parse(decrypted);
  }

  private async encrypt(data: string): Promise<string> {
    // Use Web Crypto API for encryption
    const encoder = new TextEncoder();
    const encodedData = encoder.encode(data);

    const encryptedData = await crypto.subtle.encrypt(
      { name: "AES-GCM" },
      this.encryptionKey,
      encodedData
    );

    return this.arrayBufferToBase64(encryptedData);
  }
}
```

### API Security

```typescript
class SecureAPIClient {
  private tokenManager: TokenManager;

  async request<T>(config: RequestConfig): Promise<T> {
    // Add security headers
    const headers = {
      ...config.headers,
      "X-Client-Version": this.getAppVersion(),
      "X-Platform": this.getPlatform(),
      Authorization: `Bearer ${await this.tokenManager.getToken()}`,
    };

    // Encrypt sensitive data
    if (config.data && config.encrypt) {
      config.data = await this.encryptData(config.data);
    }

    const response = await fetch(config.url, {
      ...config,
      headers,
    });

    // Handle response security
    if (!response.ok) {
      await this.handleSecurityError(response);
    }

    return response.json();
  }
}
```

## Performance Optimization

### Caching Strategy

```typescript
interface CacheStrategy {
  static: "cache-first"; // Static assets
  api: "network-first"; // API responses
  user: "stale-while-revalidate"; // User data
  analytics: "cache-first"; // Analytics with periodic refresh
}

class PerformanceOptimizer {
  // Resource optimization
  async preloadCriticalResources(): Promise<void>;
  async optimizeImages(): Promise<void>;
  async compressAssets(): Promise<void>;

  // Memory management
  async cleanupMemory(): Promise<void>;
  async optimizeDatabase(): Promise<void>;

  // Network optimization
  async batchRequests(): Promise<void>;
  async compressResponses(): Promise<void>;
}
```

This architecture provides a comprehensive foundation for transforming the React app into a PWA with paywall integration while maintaining security, performance, and user experience.
