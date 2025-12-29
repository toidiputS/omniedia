# PWA + Paywall Technical Specifications

## 1. Storage Strategy for Offline-First PWA

### IndexedDB Schema Design

#### Database Structure

```typescript
// Database: omniSocialPulse
// Version: 1

interface OmnniSocialPulseDB extends IDBDatabase {
  // User management
  users: {
    keyPath: "id";
    indexes: {
      "by-email": string;
      "by-subscription": string;
    };
  };

  // Analytics data with time-series optimization
  analytics: {
    keyPath: "id";
    indexes: {
      "by-user": string;
      "by-platform": string;
      "by-timestamp": Date;
      "by-user-platform": [string, string];
    };
  };

  // Gamification and progress tracking
  gamification: {
    keyPath: "id";
    indexes: {
      "by-user": string;
      "by-rank": string;
    };
  };

  // Social platform connections
  platformConnections: {
    keyPath: "id";
    indexes: {
      "by-user": string;
      "by-platform": string;
    };
  };

  // Sync queue for offline operations
  syncQueue: {
    keyPath: "id";
    indexes: {
      "by-user": string;
      "by-timestamp": Date;
      "by-retry-count": number;
    };
  };

  // Intelligent caching system
  cache: {
    keyPath: "key";
    indexes: {
      "by-expiry": Date;
      "by-access-count": number;
    };
  };

  // Settings and preferences
  settings: {
    keyPath: "id";
    indexes: {
      "by-user": string;
    };
  };
}
```

#### Data Models

```typescript
// User model
interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  subscriptionTier: "free" | "premium" | "enterprise";
  subscriptionStatus: "active" | "expired" | "cancelled" | "trial";
  subscriptionExpiresAt: Date;
  preferences: UserPreferences;
  createdAt: Date;
  lastSyncAt: Date;
}

// Analytics data model
interface Analytics {
  id: string;
  userId: string;
  platform: SocialPlatform;
  metrics: PlatformMetrics;
  timestamp: Date;
  synced: boolean;
  version: number;
}

interface PlatformMetrics {
  followers: number;
  engagement: number;
  views: number;
  posts: number;
  growth: {
    followers: number;
    engagement: number;
    views: number;
  };
  demographics?: DemographicsData;
  topContent?: TopContent[];
}

// Gamification data
interface Gamification {
  id: string;
  userId: string;
  totalXp: number;
  currentRank: Rank;
  nextRank: Rank;
  progress: number; // 0-100
  badges: Badge[];
  achievements: Achievement[];
  streak: {
    current: number;
    longest: number;
    lastActive: Date;
  };
  challenges: ChallengeProgress[];
  updatedAt: Date;
}

// Sync queue item
interface SyncQueueItem {
  id: string;
  userId: string;
  operation: "CREATE" | "UPDATE" | "DELETE";
  endpoint: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  data: any;
  priority: "low" | "normal" | "high" | "critical";
  timestamp: Date;
  retryCount: number;
  maxRetries: number;
  dependencies?: string[]; // Other sync items that must complete first
  error?: string;
  lastErrorAt?: Date;
}
```

#### Storage Implementation

```typescript
class OfflineStorage {
  private db: IDBDatabase | null = null;
  private dbName = "omniSocialPulse";
  private dbVersion = 1;

  async initialize(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.dbVersion);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        this.createObjectStores(db);
      };
    });
  }

  private createObjectStores(db: IDBDatabase): void {
    // Users store
    const usersStore = db.createObjectStore("users", { keyPath: "id" });
    usersStore.createIndex("by-email", "email", { unique: true });
    usersStore.createIndex("by-subscription", "subscriptionTier", {
      unique: false,
    });

    // Analytics store with compound indexes
    const analyticsStore = db.createObjectStore("analytics", { keyPath: "id" });
    analyticsStore.createIndex("by-user", "userId", { unique: false });
    analyticsStore.createIndex("by-platform", "platform", { unique: false });
    analyticsStore.createIndex("by-timestamp", "timestamp", { unique: false });
    analyticsStore.createIndex("by-user-platform", ["userId", "platform"], {
      unique: false,
    });

    // Gamification store
    const gamificationStore = db.createObjectStore("gamification", {
      keyPath: "id",
    });
    gamificationStore.createIndex("by-user", "userId", { unique: true });
    gamificationStore.createIndex("by-rank", "currentRank", { unique: false });

    // Platform connections
    const connectionsStore = db.createObjectStore("platformConnections", {
      keyPath: "id",
    });
    connectionsStore.createIndex("by-user", "userId", { unique: false });
    connectionsStore.createIndex("by-platform", "platform", { unique: false });

    // Sync queue with priority processing
    const syncStore = db.createObjectStore("syncQueue", { keyPath: "id" });
    syncStore.createIndex("by-user", "userId", { unique: false });
    syncStore.createIndex("by-timestamp", "timestamp", { unique: false });
    syncStore.createIndex("by-retry-count", "retryCount", { unique: false });
    syncStore.createIndex("by-priority", "priority", { unique: false });

    // Cache with LRU eviction
    const cacheStore = db.createObjectStore("cache", { keyPath: "key" });
    cacheStore.createIndex("by-expiry", "expiresAt", { unique: false });
    cacheStore.createIndex("by-access-count", "accessCount", { unique: false });

    // Settings
    const settingsStore = db.createObjectStore("settings", { keyPath: "id" });
    settingsStore.createIndex("by-user", "userId", { unique: false });
  }

  // User operations
  async storeUser(user: User): Promise<void> {
    const transaction = this.db!.transaction(["users"], "readwrite");
    await transaction.objectStore("users").put(user);
  }

  async getUser(userId: string): Promise<User | null> {
    const transaction = this.db!.transaction(["users"], "readonly");
    return transaction.objectStore("users").get(userId);
  }

  // Analytics operations
  async storeAnalytics(analytics: Analytics[]): Promise<void> {
    const transaction = this.db!.transaction(["analytics"], "readwrite");
    const store = transaction.objectStore("analytics");

    for (const item of analytics) {
      await store.put(item);
    }
  }

  async getAnalytics(
    userId: string,
    platform?: string,
    limit?: number
  ): Promise<Analytics[]> {
    const transaction = this.db!.transaction(["analytics"], "readonly");
    const store = transaction.objectStore("analytics");
    const index = platform
      ? store.index("by-user-platform")
      : store.index("by-user");

    const range = platform
      ? IDBKeyRange.only([userId, platform])
      : IDBKeyRange.only(userId);
    const request = index.getAll(range);

    const results = await request;

    // Sort by timestamp and limit results
    return results
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, limit);
  }

  // Sync queue operations
  async queueSync(item: SyncQueueItem): Promise<void> {
    const transaction = this.db!.transaction(["syncQueue"], "readwrite");
    await transaction.objectStore("syncQueue").put(item);
  }

  async getSyncQueue(userId: string): Promise<SyncQueueItem[]> {
    const transaction = this.db!.transaction(["syncQueue"], "readonly");
    const index = transaction.objectStore("syncQueue").index("by-user");
    return index.getAll(userId);
  }

  // Cache operations with intelligent eviction
  async cacheData(key: string, data: any, ttlMinutes: number): Promise<void> {
    const expiresAt = new Date(Date.now() + ttlMinutes * 60 * 1000);
    const cacheItem = {
      key,
      data,
      expiresAt,
      accessCount: 0,
      createdAt: new Date(),
      lastAccessed: new Date(),
    };

    const transaction = this.db!.transaction(["cache"], "readwrite");
    await transaction.objectStore("cache").put(cacheItem);
  }

  async getCachedData<T>(key: string): Promise<T | null> {
    const transaction = this.db!.transaction(["cache"], "readwrite");
    const store = transaction.objectStore("cache");
    const item = await store.get(key);

    if (!item) return null;

    // Check if expired
    if (item.expiresAt < new Date()) {
      await store.delete(key);
      return null;
    }

    // Update access count
    item.accessCount++;
    item.lastAccessed = new Date();
    await store.put(item);

    return item.data;
  }

  // Cleanup operations
  async cleanupExpired(): Promise<void> {
    const transaction = this.db!.transaction(["cache"], "readwrite");
    const store = transaction.objectStore("cache");
    const index = store.index("by-expiry");
    const now = new Date();

    const expired = await index.getAll(IDBKeyRange.upperBound(now));

    for (const item of expired) {
      await store.delete(item.key);
    }
  }

  async cleanupLRU(maxEntries: number = 1000): Promise<void> {
    const transaction = this.db!.transaction(["cache"], "readwrite");
    const store = transaction.objectStore("cache");
    const index = store.index("by-access-count");

    const allItems = await index.getAll();
    if (allItems.length <= maxEntries) return;

    // Sort by access count (least frequently used first)
    allItems.sort((a, b) => a.accessCount - b.accessCount);

    // Remove excess entries
    const toRemove = allItems.slice(0, allItems.length - maxEntries);
    for (const item of toRemove) {
      await store.delete(item.key);
    }
  }
}
```

## 2. Service Worker Strategy

### Service Worker Implementation

```typescript
// service-worker.ts
/// <reference lib="webworker" />

const CACHE_NAME = "omni-pulse-v1";
const STATIC_CACHE = "static-v1";
const DYNAMIC_CACHE = "dynamic-v1";
const API_CACHE = "api-v1";

// Cache strategies
const CACHE_STRATEGIES = {
  STATIC_ASSETS: {
    pattern: /\.(js|css|woff2?|png|jpg|jpeg|svg|webp|avif)$/,
    strategy: "cache-first" as const,
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
    maxEntries: 100,
  },
  API_ANALYTICS: {
    pattern: /\/api\/analytics/,
    strategy: "network-first" as const,
    maxAge: 5 * 60 * 1000, // 5 minutes
    maxEntries: 50,
  },
  API_USER: {
    pattern: /\/api\/user/,
    strategy: "stale-while-revalidate" as const,
    maxAge: 10 * 60 * 1000, // 10 minutes
    maxEntries: 30,
  },
  HTML_FALLBACK: {
    pattern: /\/$/,
    strategy: "network-first" as const,
    maxAge: 0,
    maxEntries: 10,
  },
};

self.addEventListener("install", (event) => {
  console.log("Service Worker installing");

  event.waitUntil(
    (async () => {
      // Cache static assets
      const staticCache = await caches.open(STATIC_CACHE);
      await staticCache.addAll([
        "/",
        "/static/js/bundle.js",
        "/static/css/main.css",
        "/manifest.json",
        "/icons/icon-192x192.png",
        "/icons/icon-512x512.png",
      ]);

      // Skip waiting to activate immediately
      await self.skipWaiting();
    })()
  );
});

self.addEventListener("activate", (event) => {
  console.log("Service Worker activating");

  event.waitUntil(
    (async () => {
      // Clean up old caches
      const cacheNames = await caches.keys();
      const oldCaches = cacheNames.filter(
        (name) => ![STATIC_CACHE, DYNAMIC_CACHE, API_CACHE].includes(name)
      );

      await Promise.all(oldCaches.map((name) => caches.delete(name)));

      // Take control of all clients
      await self.clients.claim();
    })()
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Skip non-GET requests and chrome-extension requests
  if (request.method !== "GET" || url.protocol === "chrome-extension:") {
    return;
  }

  // Handle different types of requests
  if (isStaticAsset(request.url)) {
    event.respondWith(handleStaticAsset(request));
  } else if (isAPIRequest(request.url)) {
    event.respondWith(handleAPIRequest(request));
  } else if (isNavigationRequest(request)) {
    event.respondWith(handleNavigation(request));
  } else {
    event.respondWith(handleOtherRequest(request));
  }
});

self.addEventListener("sync", (event) => {
  if (event.tag === "background-sync") {
    event.waitUntil(handleBackgroundSync());
  }
});

self.addEventListener("push", (event) => {
  const data = event.data?.json() || {};

  const options = {
    body: data.body || "New analytics update available",
    icon: "/icons/icon-192x192.png",
    badge: "/icons/badge-72x72.png",
    data: data.data || {},
    actions: [
      {
        action: "open",
        title: "View Analytics",
      },
      {
        action: "dismiss",
        title: "Later",
      },
    ],
  };

  event.waitUntil(
    self.registration.showNotification(
      data.title || "Omni Social Pulse",
      options
    )
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  if (event.action === "open") {
    event.waitUntil(clients.openWindow("/"));
  }
});

// Cache strategy implementations
async function handleStaticAsset(request: Request): Promise<Response> {
  const cache = await caches.open(STATIC_CACHE);
  const cachedResponse = await cache.match(request);

  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    // Return offline fallback if available
    return (
      caches.match("/offline.html") || new Response("Offline", { status: 503 })
    );
  }
}

async function handleAPIRequest(request: Request): Promise<Response> {
  const cache = await caches.open(API_CACHE);

  try {
    const networkResponse = await fetch(request);

    if (networkResponse.ok) {
      // Cache successful GET requests
      if (request.method === "GET") {
        cache.put(request, networkResponse.clone());
      }
    } else if (networkResponse.status === 401) {
      // Handle unauthorized - clear cache and redirect to auth
      await clearUserCache();
    }

    return networkResponse;
  } catch (error) {
    // Network failed, try cache
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      // Return stale data but mark as such
      const response = cachedResponse.clone();
      response.headers.set("X-Served-From", "cache");
      return response;
    }

    // Return offline response for critical endpoints
    if (isCriticalAPI(request.url)) {
      return new Response(JSON.stringify({ error: "Offline", data: null }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response("Network Error", { status: 503 });
  }
}

async function handleNavigation(request: Request): Promise<Response> {
  try {
    // Always try network first for navigation
    const networkResponse = await fetch(request);

    // Cache successful responses
    if (networkResponse.ok) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
    }

    return networkResponse;
  } catch (error) {
    // Network failed, try cache
    const cache = await caches.open(DYNAMIC_CACHE);
    const cachedResponse = await cache.match(request);

    if (cachedResponse) {
      return cachedResponse;
    }

    // Return offline page
    return (
      caches.match("/offline.html") || new Response("Offline", { status: 503 })
    );
  }
}

// Background sync implementation
async function handleBackgroundSync(): Promise<void> {
  try {
    // Get sync queue from IndexedDB
    const syncQueue = await getSyncQueue();

    for (const item of syncQueue) {
      try {
        await processSyncItem(item);
        await removeSyncItem(item.id);
      } catch (error) {
        console.error("Sync item failed:", error);
        await updateSyncItem(item.id, {
          retryCount: item.retryCount + 1,
          lastErrorAt: new Date(),
          error: error instanceof Error ? error.message : "Unknown error",
        });
      }
    }
  } catch (error) {
    console.error("Background sync failed:", error);
  }
}

// Utility functions
function isStaticAsset(url: string): boolean {
  return CACHE_STRATEGIES.STATIC_ASSETS.pattern.test(url);
}

function isAPIRequest(url: string): boolean {
  return url.includes("/api/") || url.includes("/supabase/");
}

function isNavigationRequest(request: Request): boolean {
  return request.mode === "navigate";
}

function isCriticalAPI(url: string): boolean {
  return url.includes("/api/user") || url.includes("/api/analytics");
}

async function clearUserCache(): Promise<void> {
  const cacheNames = await caches.keys();
  await Promise.all(cacheNames.map((name) => caches.delete(name)));
}
```

## 3. Manifest Configuration

### Web App Manifest (Already covered in architecture document)

#### Enhanced Manifest Features

```json
{
  "name": "Omni Social Pulse",
  "short_name": "OmniPulse",
  "description": "Universal social media analytics with gamification",
  "start_url": "/",
  "scope": "/",
  "display": "standalone",
  "orientation": "portrait-primary",
  "theme_color": "#7c3aed",
  "background_color": "#ffffff",
  "lang": "en-US",
  "dir": "ltr",

  // Enhanced features for better PWA experience
  "iarc_rating_id": "e84b072d-71b3-4d3e-86ae-31a8ce4e53b7",
  "categories": ["productivity", "social", "analytics", "business"],
  "screenshots": [
    {
      "src": "/screenshots/desktop-dashboard.png",
      "sizes": "1920x1080",
      "type": "image/png",
      "form_factor": "wide",
      "label": "Dashboard view on desktop"
    },
    {
      "src": "/screenshots/mobile-dashboard.png",
      "sizes": "390x844",
      "type": "image/png",
      "form_factor": "narrow",
      "label": "Dashboard view on mobile"
    }
  ],

  // Protocol handlers for deep linking
  "protocol_handlers": [
    {
      "protocol": "web+omni",
      "url": "/%s"
    }
  ],

  // Share target for social sharing
  "share_target": {
    "action": "/share",
    "method": "POST",
    "enctype": "multipart/form-data",
    "params": {
      "title": "title",
      "text": "text",
      "url": "url"
    }
  },

  // File handlers for offline file access
  "file_handlers": [
    {
      "action": "/import",
      "accept": {
        "text/csv": [".csv"],
        "application/json": [".json"]
      }
    }
  ],

  // Shortcuts for quick actions
  "shortcuts": [
    {
      "name": "Dashboard",
      "short_name": "Dashboard",
      "description": "View your analytics dashboard",
      "url": "/",
      "icons": [
        {
          "src": "/icons/dashboard-96x96.png",
          "sizes": "96x96"
        }
      ]
    },
    {
      "name": "Leaderboard",
      "short_name": "Leaderboard",
      "description": "Check your ranking",
      "url": "/leaderboard",
      "icons": [
        {
          "src": "/icons/leaderboard-96x96.png",
          "sizes": "96x96"
        }
      ]
    },
    {
      "name": "Connect Platform",
      "short_name": "Connect",
      "description": "Connect a new social platform",
      "url": "/connect",
      "icons": [
        {
          "src": "/icons/connect-96x96.png",
          "sizes": "96x96"
        }
      ]
    }
  ],

  // Display customization
  "display_override": ["window-controls-overlay", "standalone"],
  "edge_side_panel": {
    "preferred_width": 400
  },

  // Launch handler for better PWAs
  "launch_handler": {
    "client_mode": "focus-existing"
  }
}
```

## 4. Paywall Authentication Flow

### Authentication Implementation

```typescript
class PaywallAuthManager {
  private config: PaywallConfig;
  private storage: SecureTokenStorage;
  private paywallAPI: PaywallAPI;

  constructor(config: PaywallConfig) {
    this.config = config;
    this.storage = new SecureTokenStorage();
    this.paywallAPI = new PaywallAPI(config);
  }

  async authenticate(): Promise<PaywallUser> {
    try {
      // Check for existing valid token
      const existingToken = await this.storage.getToken();
      if (existingToken && (await this.isTokenValid(existingToken))) {
        return await this.getUserFromToken(existingToken);
      }

      // Check for authorization code in URL
      const urlParams = new URLSearchParams(window.location.search);
      const authCode = urlParams.get("code");

      if (authCode) {
        return await this.handleAuthCallback(authCode);
      }

      // Redirect to paywall for authentication
      await this.redirectToPaywall();
      throw new Error("Redirected to paywall");
    } catch (error) {
      console.error("Authentication failed:", error);
      throw error;
    }
  }

  async handleAuthCallback(code: string): Promise<PaywallUser> {
    try {
      // Exchange code for access token
      const tokenData = await this.paywallAPI.exchangeCodeForToken(code);

      // Store token securely
      await this.storage.storeToken(tokenData);

      // Fetch user data
      const user = await this.paywallAPI.getUser(tokenData.accessToken);

      // Store user data locally for offline access
      await this.storeUserLocally(user);

      // Clean up URL parameters
      window.history.replaceState({}, document.title, window.location.pathname);

      return user;
    } catch (error) {
      console.error("Auth callback failed:", error);
      throw error;
    }
  }

  async refreshToken(): Promise<PaywallUser> {
    const currentToken = await this.storage.getToken();
    if (!currentToken?.refreshToken) {
      throw new Error("No refresh token available");
    }

    try {
      const newTokenData = await this.paywallAPI.refreshToken(
        currentToken.refreshToken
      );
      await this.storage.storeToken(newTokenData);

      return await this.paywallAPI.getUser(newTokenData.accessToken);
    } catch (error) {
      console.error("Token refresh failed:", error);
      await this.storage.clearTokens();
      throw error;
    }
  }

  async validateAccess(requiredTier?: string): Promise<boolean> {
    const user = await this.getCurrentUser();
    if (!user) return false;

    // Check subscription status
    if (user.subscriptionStatus !== "active") {
      return false;
    }

    // Check tier requirements
    if (
      requiredTier &&
      !this.hasTierAccess(user.subscriptionTier, requiredTier)
    ) {
      return false;
    }

    return true;
  }

  private async isTokenValid(token: AccessToken): Promise<boolean> {
    if (!token.expiresAt || token.expiresAt < new Date()) {
      return false;
    }

    try {
      // Verify token with paywall API
      await this.paywallAPI.validateToken(token.token);
      return true;
    } catch (error) {
      return false;
    }
  }

  private async redirectToPaywall(): Promise<void> {
    const authUrl = this.paywallAPI.getAuthorizationUrl({
      clientId: this.config.clientId,
      redirectUri: this.config.redirectUri,
      scope: this.config.scopes.join(" "),
      state: this.generateState(),
    });

    // Store state for verification
    sessionStorage.setItem("paywall_auth_state", authUrl.state);

    window.location.href = authUrl.url;
  }

  private generateState(): string {
    return btoa(
      JSON.stringify({
        timestamp: Date.now(),
        nonce: Math.random().toString(36).substring(2, 15),
      })
    );
  }

  private async storeUserLocally(user: PaywallUser): Promise<void> {
    const storage = new OfflineStorage();
    await storage.storeUser({
      ...user,
      lastSyncAt: new Date(),
    });
  }
}
```

## 5. Migration Strategy from Supabase Auth

### Migration Plan

```typescript
interface MigrationPlan {
  phase: "preparation" | "migration" | "validation" | "cleanup";
  steps: MigrationStep[];
  rollbackPlan: RollbackPlan;
}

interface MigrationStep {
  id: string;
  description: string;
  estimatedDuration: string;
  dependencies: string[];
  rollbackAction: string;
}

class SupabaseToPaywallMigration {
  private supabase: SupabaseClient;
  private paywall: PaywallAuthManager;
  private storage: OfflineStorage;

  async executeMigration(): Promise<void> {
    console.log("Starting Supabase to Paywall migration");

    // Phase 1: Preparation
    await this.prepareMigration();

    // Phase 2: Data Migration
    await this.migrateUserData();
    await this.migrateAnalytics();
    await this.migrateGamification();

    // Phase 3: Authentication Migration
    await this.migrateAuthentication();

    // Phase 4: Validation
    await this.validateMigration();

    // Phase 5: Cleanup
    await this.cleanup();

    console.log("Migration completed successfully");
  }

  private async prepareMigration(): Promise<void> {
    console.log("Preparing migration...");

    // 1. Export current user data
    const userData = await this.exportUserData();

    // 2. Create backup of Supabase data
    await this.createBackup();

    // 3. Set up paywall integration
    await this.setupPaywallIntegration();

    // 4. Initialize offline storage
    await this.storage.initialize();
  }

  private async migrateUserData(): Promise<void> {
    console.log("Migrating user data...");

    const currentUser = await this.supabase.auth.getUser();
    if (!currentUser.data.user) {
      throw new Error("No authenticated user found");
    }

    // Get user profile data
    const { data: profile } = await this.supabase
      .from("profiles")
      .select("*")
      .eq("id", currentUser.data.user.id)
      .single();

    // Get user role data
    const { data: role } = await this.supabase
      .from("user_roles")
      .select("*")
      .eq("user_id", currentUser.data.user.id)
      .single();

    // Convert to paywall format
    const paywallUser: PaywallUser = {
      id: currentUser.data.user.id,
      email: currentUser.data.user.email!,
      name: profile?.full_name || currentUser.data.user.email!.split("@")[0],
      subscriptionTier: role?.role === "admin" ? "enterprise" : "premium",
      subscriptionStatus: "active",
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
      metadata: {
        originalSupabaseId: currentUser.data.user.id,
        migrationDate: new Date().toISOString(),
        originalRole: role?.role || "user",
      },
    };

    // Store in new system
    await this.storage.storeUser(paywallUser);
  }

  private async migrateAnalytics(): Promise<void> {
    console.log("Migrating analytics data...");

    const currentUser = await this.supabase.auth.getUser();
    if (!currentUser.data.user) return;

    // Get analytics data from Supabase
    const { data: analytics } = await this.supabase
      .from("analytics")
      .select("*")
      .eq("user_id", currentUser.data.user.id)
      .order("created_at", { ascending: false });

    if (analytics && analytics.length > 0) {
      // Convert and store locally
      const convertedAnalytics = analytics.map((item) => ({
        id: item.id,
        userId: currentUser.data.user!.id,
        platform: item.platform,
        metrics: {
          followers: item.followers || 0,
          engagement: item.engagement_rate || 0,
          views: item.views || 0,
          posts: item.posts_count || 0,
          growth: {
            followers: item.followers_growth || 0,
            engagement: item.engagement_growth || 0,
            views: item.views_growth || 0,
          },
        },
        timestamp: new Date(item.created_at),
        synced: false,
        version: 1,
      }));

      await this.storage.storeAnalytics(convertedAnalytics);
    }
  }

  private async migrateGamification(): Promise<void> {
    console.log("Migrating gamification data...");

    const currentUser = await this.supabase.auth.getUser();
    if (!currentUser.data.user) return;

    // Get gamification data
    const { data: gamification } = await this.supabase
      .from("user_progress")
      .select("*")
      .eq("user_id", currentUser.data.user.id)
      .single();

    if (gamification) {
      const convertedGamification: Gamification = {
        id: `gamification-${currentUser.data.user.id}`,
        userId: currentUser.data.user.id,
        totalXp: gamification.total_xp || 0,
        currentRank: this.calculateRank(gamification.total_xp || 0),
        nextRank: this.calculateNextRank(gamification.total_xp || 0),
        progress: gamification.progress_percentage || 0,
        badges: gamification.badges || [],
        achievements: gamification.achievements || [],
        streak: {
          current: gamification.current_streak || 0,
          longest: gamification.longest_streak || 0,
          lastActive: new Date(gamification.last_active || Date.now()),
        },
        challenges: gamification.challenges || [],
        updatedAt: new Date(),
      };

      // Store gamification data
      const transaction = this.storage.db!.transaction(
        ["gamification"],
        "readwrite"
      );
      await transaction.objectStore("gamification").put(convertedGamification);
    }
  }

  private async migrateAuthentication(): Promise<void> {
    console.log("Migrating authentication...");

    // The actual authentication migration happens when user next logs in
    // We'll prepare the system and handle the transition seamlessly

    // 1. Set migration flag
    sessionStorage.setItem("supabase_migration_pending", "true");

    // 2. Prepare paywall auth context
    // This will be handled by the new PaywallAuthProvider
  }

  private async validateMigration(): Promise<void> {
    console.log("Validating migration...");

    // 1. Verify user data integrity
    const migratedUser = await this.storage.getUser();
    if (!migratedUser) {
      throw new Error("User data migration failed");
    }

    // 2. Verify analytics data
    const analytics = await this.storage.getAnalytics(migratedUser.id);
    console.log(`Migrated ${analytics.length} analytics records`);

    // 3. Verify gamification data
    const gamification = await this.storage.getGamification();
    if (gamification) {
      console.log("Gamification data migrated successfully");
    }

    console.log("Migration validation completed");
  }

  private async cleanup(): Promise<void> {
    console.log("Cleaning up...");

    // 1. Remove migration flags
    sessionStorage.removeItem("supabase_migration_pending");

    // 2. Clear old Supabase session
    await this.supabase.auth.signOut();

    // 3. Archive old data (don't delete immediately)
    console.log("Migration cleanup completed");
  }

  private calculateRank(xp: number): Rank {
    // Implement rank calculation logic
    const ranks = [
      { name: "Spectator", minXp: 0, maxXp: 999 },
      { name: "Rookie Analyst", minXp: 1000, maxXp: 4999 },
      // ... other ranks
    ];

    return ranks.find((r) => xp >= r.minXp && xp <= r.maxXp) || ranks[0];
  }

  private calculateNextRank(xp: number): Rank {
    // Implement next rank calculation
    // Similar to calculateRank but returns the next rank
    return { name: "Next Rank", minXp: 0, maxXp: 0 };
  }
}
```

## 6. Offline Data Synchronization Strategy

### Synchronization Implementation

```typescript
interface SyncStrategy {
  conflictResolution:
    | "last-write-wins"
    | "first-write-wins"
    | "manual"
    | "merge";
  batchSize: number;
  retryPolicy: RetryPolicy;
  priority: SyncPriority[];
}

interface SyncOperation {
  id: string;
  type: "push" | "pull" | "bidirectional";
  endpoint: string;
  data: any;
  timestamp: Date;
  retryCount: number;
  dependencies?: string[];
}

class OfflineSyncManager {
  private storage: OfflineStorage;
  private networkManager: NetworkManager;
  private conflictResolver: ConflictResolver;

  constructor() {
    this.storage = new OfflineStorage();
    this.networkManager = new NetworkManager();
    this.conflictResolver = new ConflictResolver();
  }

  async initialize(): Promise<void> {
    await this.storage.initialize();

    // Set up network status listeners
    this.networkManager.onNetwork恢复(() => this.handleNetworkRestored());
    this.networkManager.onNetworkLost(() => this.handleNetworkLost());

    // Schedule periodic sync
    this.schedulePeriodicSync();
  }

  async queueOperation(operation: SyncOperation): Promise<void> {
    const syncItem: SyncQueueItem = {
      id: operation.id,
      userId: await this.getCurrentUserId(),
      operation: operation.type === "push" ? "CREATE" : "GET",
      endpoint: operation.endpoint,
      method: operation.type === "push" ? "POST" : "GET",
      data: operation.data,
      priority: this.determinePriority(operation),
      timestamp: operation.timestamp,
      retryCount: 0,
      maxRetries: 3,
    };

    await this.storage.queueSync(syncItem);

    // Trigger immediate sync if network is available
    if (this.networkManager.isOnline()) {
      this.triggerSync();
    }
  }

  async sync(): Promise<SyncResult> {
    if (!this.networkManager.isOnline()) {
      return { success: false, reason: "offline" };
    }

    try {
      // 1. Push local changes
      const pushResult = await this.pushChanges();

      // 2. Pull remote changes
      const pullResult = await this.pullChanges();

      // 3. Resolve conflicts
      const conflicts = [...pushResult.conflicts, ...pullResult.conflicts];
      if (conflicts.length > 0) {
        await this.resolveConflicts(conflicts);
      }

      return {
        success: true,
        pushed: pushResult.items,
        pulled: pullResult.items,
        conflicts: conflicts.length,
      };
    } catch (error) {
      console.error("Sync failed:", error);
      return { success: false, reason: "error", error: error.message };
    }
  }

  private async pushChanges(): Promise<PushResult> {
    const syncQueue = await this.storage.getSyncQueue(
      await this.getCurrentUserId()
    );
    const conflicts: DataConflict[] = [];
    const pushedItems: string[] = [];

    // Process items in priority order
    const sortedQueue = syncQueue.sort((a, b) => {
      const priorityOrder = { critical: 0, high: 1, normal: 2, low: 3 };
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });

    for (const item of sortedQueue) {
      try {
        // Check for dependencies
        if (item.dependencies && !this.areDependenciesMet(item.dependencies)) {
          continue; // Skip until dependencies are met
        }

        // Attempt to push
        const response = await this.networkManager.request({
          url: item.endpoint,
          method: item.method,
          data: item.data,
          headers: {
            Authorization: await this.getAuthToken(),
          },
        });

        if (response.status === 409) {
          // Conflict detected
          conflicts.push({
            local: item.data,
            remote: response.data,
            timestamp: new Date(),
            resolution: "manual",
          });
        } else if (response.ok) {
          // Success
          await this.storage.removeFromQueue(item.id);
          pushedItems.push(item.id);
        } else {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
      } catch (error) {
        // Update retry count
        await this.updateSyncItem(item.id, {
          retryCount: item.retryCount + 1,
          lastErrorAt: new Date(),
          error: error.message,
        });
      }
    }

    return { conflicts, items: pushedItems };
  }

  private async pullChanges(): Promise<PullResult> {
    const conflicts: DataConflict[] = [];
    const pulledItems: string[] = [];

    // Pull user data
    const userData = await this.networkManager.request({
      url: "/api/user/profile",
      headers: { Authorization: await this.getAuthToken() },
    });

    if (userData.ok) {
      // Check for conflicts with local data
      const localUser = await this.storage.getUser();
      if (localUser && this.hasConflict(localUser, userData.data)) {
        conflicts.push({
          local: localUser,
          remote: userData.data,
          timestamp: new Date(),
          resolution: "merge",
        });
      } else {
        await this.storage.storeUser(userData.data);
        pulledItems.push("user-profile");
      }
    }

    // Pull analytics data
    const analytics = await this.networkManager.request({
      url: "/api/analytics/latest",
      headers: { Authorization: await this.getAuthToken() },
    });

    if (analytics.ok) {
      await this.storage.storeAnalytics(analytics.data);
      pulledItems.push("analytics");
    }

    // Pull gamification data
    const gamification = await this.networkManager.request({
      url: "/api/gamification/progress",
      headers: { Authorization: await this.getAuthToken() },
    });

    if (gamification.ok) {
      await this.storage.storeGamification(gamification.data);
      pulledItems.push("gamification");
    }

    return { conflicts, items: pulledItems };
  }

  private async resolveConflicts(conflicts: DataConflict[]): Promise<void> {
    for (const conflict of conflicts) {
      const resolution = await this.conflictResolver.resolve(conflict);

      switch (resolution.strategy) {
        case "local-wins":
          // Keep local data, update server
          await this.pushConflictResolution(conflict, resolution.data);
          break;

        case "server-wins":
          // Update local with server data
          await this.applyServerData(conflict.remote);
          break;

        case "merge":
          // Merge both datasets
          const merged = await this.mergeData(conflict.local, conflict.remote);
          await this.applyMergedData(merged);
          break;

        case "manual":
          // Queue for manual resolution
          await this.queueManualResolution(conflict);
          break;
      }
    }
  }

  private handleNetworkRestored(): void {
    console.log("Network restored, triggering sync");
    this.triggerSync();
  }

  private handleNetworkLost(): void {
    console.log("Network lost, queuing for later sync");
    // No action needed, sync will be triggered when network returns
  }

  private schedulePeriodicSync(): void {
    // Sync every 5 minutes when online
    setInterval(() => {
      if (this.networkManager.isOnline()) {
        this.sync();
      }
    }, 5 * 60 * 1000);
  }
}
```

This comprehensive technical specification covers all aspects of transforming the React app into a PWA with paywall integration, providing detailed implementation guidance for each component of the system.
