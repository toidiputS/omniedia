import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/components/ui/sonner";
import { useConnections } from "@/hooks/useConnections";
import { useSettings } from "@/hooks/useSettings";
import { useNavigate } from "react-router-dom";

export default function Settings() {
  const { toast } = useToast();
  const { connections, connectPlatform, disconnectPlatform } = useConnections();
  const { settings, updateSetting, saveSettings, isLoading } = useSettings();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [profileForm, setProfileForm] = useState({
    displayName: settings.displayName,
    username: settings.username,
    bio: settings.bio,
    website: settings.website,
    location: settings.location,
  });
  const [accountForm, setAccountForm] = useState({
    email: settings.email,
  });

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Update all profile settings
      updateSetting('displayName', profileForm.displayName);
      updateSetting('username', profileForm.username);
      updateSetting('bio', profileForm.bio);
      updateSetting('website', profileForm.website);
      updateSetting('location', profileForm.location);
      
      const success = saveSettings();
      if (success) {
        toast("Profile updated successfully");
      } else {
        toast("Failed to save profile");
      }
    } catch (error) {
      toast("Error updating profile");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNotifications = async () => {
    const success = saveSettings();
    if (success) {
      toast("Notification preferences saved successfully");
    } else {
      toast("Failed to save notification preferences");
    }
  };

  const handleSavePrivacy = async () => {
    const success = saveSettings();
    if (success) {
      toast("Privacy settings saved successfully");
    } else {
      toast("Failed to save privacy settings");
    }
  };

  const handleSaveAppearance = async () => {
    const success = saveSettings();
    if (success) {
      toast("Appearance settings saved successfully");
    } else {
      toast("Failed to save appearance settings");
    }
  };

  const handleSaveAccount = async () => {
    try {
      updateSetting('email', accountForm.email);
      const success = saveSettings();
      if (success) {
        toast("Account settings saved successfully");
      } else {
        toast("Failed to save account settings");
      }
    } catch (error) {
      toast("Error saving account settings");
    }
  };

  const handlePlatformAction = (platform: string, isConnected: boolean) => {
    if (isConnected) {
      disconnectPlatform(platform);
      toast(`${platform} disconnected successfully`);
    } else {
      navigate(`/connect/${platform.toLowerCase()}`);
    }
  };

  const handleThemeChange = (value: 'light' | 'dark' | 'system') => {
    updateSetting('theme', value);
  };

  const handlePrivacyVisibilityChange = (value: 'public' | 'followers' | 'private') => {
    updateSetting('profileVisibility', value);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center h-64">Loading settings...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-4">
        <TabsList className="grid grid-cols-3 md:grid-cols-6 md:w-fit">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="connections">Connections</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>

        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details and how others see you</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProfile} className="space-y-6">
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <Label htmlFor="name">Display Name</Label>
                    <Input
                      id="name"
                      value={profileForm.displayName}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, displayName: e.target.value }))}
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="username">Username</Label>
                    <div className="flex">
                      <span className="bg-muted flex items-center px-3 rounded-l-md border border-r-0">@</span>
                      <Input
                        id="username"
                        value={profileForm.username}
                        onChange={(e) => setProfileForm(prev => ({ ...prev, username: e.target.value }))}
                        className="rounded-l-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, bio: e.target.value }))}
                      rows={3}
                      maxLength={160}
                    />
                    <p className="text-xs text-muted-foreground">
                      Brief description for your profile. Max 160 characters. ({profileForm.bio.length}/160)
                    </p>
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="website">Website</Label>
                    <Input
                      id="website"
                      type="url"
                      value={profileForm.website}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, website: e.target.value }))}
                      placeholder="https://yourwebsite.com"
                    />
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={profileForm.location}
                      onChange={(e) => setProfileForm(prev => ({ ...prev, location: e.target.value }))}
                      placeholder="City, Country"
                    />
                  </div>
                </div>

                <div className="flex gap-4">
                  <Button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save Changes"}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setProfileForm({
                      displayName: settings.displayName,
                      username: settings.username,
                      bio: settings.bio,
                      website: settings.website,
                      location: settings.location,
                    })}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose what updates you want to receive</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Score Updates</p>
                    <p className="text-sm text-muted-foreground">
                      Get notified when your Global Score changes significantly
                    </p>
                  </div>
                  <Switch
                    checked={settings.scoreUpdates}
                    onCheckedChange={(checked) => updateSetting('scoreUpdates', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Rank Changes</p>
                    <p className="text-sm text-muted-foreground">
                      Receive alerts when your leaderboard position changes
                    </p>
                  </div>
                  <Switch
                    checked={settings.rankChanges}
                    onCheckedChange={(checked) => updateSetting('rankChanges', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">New Badges</p>
                    <p className="text-sm text-muted-foreground">
                      Get notified when you earn a new achievement
                    </p>
                  </div>
                  <Switch
                    checked={settings.newBadges}
                    onCheckedChange={(checked) => updateSetting('newBadges', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Platform Updates</p>
                    <p className="text-sm text-muted-foreground">
                      Receive notifications about your connected accounts
                    </p>
                  </div>
                  <Switch
                    checked={settings.platformUpdates}
                    onCheckedChange={(checked) => updateSetting('platformUpdates', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Email Digest</p>
                    <p className="text-sm text-muted-foreground">
                      Receive a weekly summary of your performance
                    </p>
                  </div>
                  <Switch
                    checked={settings.emailDigest}
                    onCheckedChange={(checked) => updateSetting('emailDigest', checked)}
                  />
                </div>
              </div>

              <div className="pt-4 border-t">
                <h3 className="font-medium mb-2">Notification Channels</h3>
                <div className="grid gap-4">
                  <div className="flex items-center justify-between">
                    <span>Email Notifications</span>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => updateSetting('emailNotifications', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Push Notifications</span>
                    <Switch
                      checked={settings.pushNotifications}
                      onCheckedChange={(checked) => updateSetting('pushNotifications', checked)}
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>SMS Notifications</span>
                    <Switch
                      checked={settings.smsNotifications}
                      onCheckedChange={(checked) => updateSetting('smsNotifications', checked)}
                    />
                  </div>
                </div>
              </div>

              <Button onClick={handleSaveNotifications}>Save Preferences</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="connections">
          <Card>
            <CardHeader>
              <CardTitle>Platform Connections</CardTitle>
              <CardDescription>Connect your social media accounts to track your performance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {connections.map(platform => (
                <div key={platform.name} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h3 className="font-medium">{platform.name}</h3>
                    {platform.connected && (
                      <div className="text-sm text-muted-foreground">
                        {platform.account} · {platform.followers} followers
                      </div>
                    )}
                  </div>
                  <Button
                    variant={platform.connected ? "outline" : "default"}
                    onClick={() => handlePlatformAction(platform.name, platform.connected)}
                  >
                    {platform.connected ? "Disconnect" : "Connect"}
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy">
          <Card>
            <CardHeader>
              <CardTitle>Privacy Settings</CardTitle>
              <CardDescription>Control what information is visible to others</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Profile Visibility</p>
                    <p className="text-sm text-muted-foreground">Who can see your full profile</p>
                  </div>
                  <Select value={settings.profileVisibility} onValueChange={handlePrivacyVisibilityChange}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="followers">Followers Only</SelectItem>
                      <SelectItem value="private">Private</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show on Leaderboard</p>
                    <p className="text-sm text-muted-foreground">Make your ranking visible to others</p>
                  </div>
                  <Switch
                    checked={settings.showOnLeaderboard}
                    onCheckedChange={(checked) => updateSetting('showOnLeaderboard', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show Connected Accounts</p>
                    <p className="text-sm text-muted-foreground">Display which platforms you've connected</p>
                  </div>
                  <Switch
                    checked={settings.showConnectedAccounts}
                    onCheckedChange={(checked) => updateSetting('showConnectedAccounts', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show Engagement Stats</p>
                    <p className="text-sm text-muted-foreground">Display your engagement metrics publicly</p>
                  </div>
                  <Switch
                    checked={settings.showEngagementStats}
                    onCheckedChange={(checked) => updateSetting('showEngagementStats', checked)}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Show Global Score</p>
                    <p className="text-sm text-muted-foreground">Allow others to see your Global Social Score</p>
                  </div>
                  <Switch
                    checked={settings.showGlobalScore}
                    onCheckedChange={(checked) => updateSetting('showGlobalScore', checked)}
                  />
                </div>
              </div>

              <Button onClick={handleSavePrivacy}>Save Privacy Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="appearance">
          <Card>
            <CardHeader>
              <CardTitle>Appearance</CardTitle>
              <CardDescription>Customize how Omniedia looks for you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Theme Preference</p>
                    <p className="text-sm text-muted-foreground">Choose between light and dark mode</p>
                  </div>
                  <Select value={settings.theme} onValueChange={handleThemeChange}>
                    <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select theme" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">Light</SelectItem>
                      <SelectItem value="dark">Dark</SelectItem>
                      <SelectItem value="system">System</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Layout Mode</p>
                    <p className="text-sm text-muted-foreground">Choose your preferred layout density</p>
                  </div>
                  <Select value={settings.layoutMode} onValueChange={(value: 'compact' | 'normal' | 'detailed') => updateSetting('layoutMode', value)}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Select layout" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="compact">Compact</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="detailed">Detailed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Layout Preview</p>
                    <p className="text-sm text-muted-foreground">
                      {settings.layoutMode === 'compact' && 'Condensed layout for efficient browsing'}
                      {settings.layoutMode === 'normal' && 'Balanced layout for comfortable viewing'}
                      {settings.layoutMode === 'detailed' && 'Spacious layout with enhanced readability'}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                    <span className="text-muted-foreground capitalize">{settings.layoutMode}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Animations</p>
                    <p className="text-sm text-muted-foreground">Enable UI motion and animations</p>
                  </div>
                  <Switch
                    checked={settings.animations}
                    onCheckedChange={(checked) => updateSetting('animations', checked)}
                  />
                </div>
              </div>

              <Button onClick={handleSaveAppearance}>Save Appearance Settings</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
              <CardDescription>Update your login and security settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    value={accountForm.email}
                    onChange={(e) => setAccountForm(prev => ({ ...prev, email: e.target.value }))}
                  />
                </div>

                <Button onClick={handleSaveAccount} disabled={loading}>
                  {loading ? "Saving..." : "Save Email"}
                </Button>

                <div>
                  <Button variant="outline">Change Password</Button>
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <h3 className="font-medium">Two-Factor Authentication</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-muted-foreground">
                      Add an extra layer of security to your account
                    </p>
                    <Button variant="outline">
                      {settings.twoFactorEnabled ? "Disable 2FA" : "Enable 2FA"}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t">
                  <h3 className="font-medium">Subscription</h3>
                  <p className="text-sm text-muted-foreground">
                    Current Plan: <span className="font-medium capitalize">{settings.subscriptionPlan}</span>
                  </p>
                  {settings.subscriptionPlan === 'free' && (
                    <Button>Upgrade to Pro</Button>
                  )}
                </div>
              </div>

              <div className="pt-6 border-t">
                <div className="space-y-2">
                  <h3 className="text-destructive font-medium">Danger Zone</h3>
                  <p className="text-sm text-muted-foreground">Permanent actions that cannot be undone</p>
                  <div className="flex gap-4">
                    <Button variant="outline">Export Data</Button>
                    <Button variant="destructive">Delete Account</Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
