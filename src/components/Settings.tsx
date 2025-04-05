import React, { useState } from "react";
import BottomNavigation from "./BottomNavigation";
import { Button } from "./ui/button";
import { Switch } from "./ui/switch";
import { Separator } from "./ui/separator";
import {
  UserIcon,
  MoonIcon,
  SunIcon,
  BellIcon,
  CreditCardIcon,
  ShieldIcon,
  HelpCircleIcon,
  LogOutIcon,
  ChevronRightIcon,
  BadgeCheckIcon,
} from "lucide-react";

const Settings = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container flex h-16 items-center">
          <h1 className="font-bold text-xl">Settings</h1>
        </div>
      </header>

      <main className="container py-4 space-y-6">
        {/* Profile Section */}
        <div className="crypto-card">
          <div className="flex items-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mr-4">
              <UserIcon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h2 className="font-bold text-lg">John Doe</h2>
              <p className="text-muted-foreground text-sm">
                john.doe@example.com
              </p>
            </div>
          </div>
          <div className="mt-4">
            <Button variant="outline" className="w-full">
              Edit Profile
            </Button>
          </div>
        </div>

        {/* Membership Section */}
        <div className="crypto-card">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <BadgeCheckIcon className="h-5 w-5 text-primary mr-2" />
              <h2 className="font-medium">Membership</h2>
            </div>
            <span className="text-xs bg-muted px-2 py-1 rounded-full">
              Free Plan
            </span>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-4">
            <h3 className="font-medium text-primary mb-2">Upgrade to VIP</h3>
            <ul className="text-sm space-y-2 mb-4">
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Access to premium trading signals</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>AI-powered portfolio insights</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Advanced market analytics</span>
              </li>
              <li className="flex items-start">
                <span className="mr-2">•</span>
                <span>Priority customer support</span>
              </li>
            </ul>
            <Button className="w-full">Upgrade Now</Button>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Current Plan</span>
            <span>Free</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Renewal Date</span>
            <span>N/A</span>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="crypto-card space-y-4">
          <h2 className="font-medium">Preferences</h2>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              {isDarkMode ? (
                <MoonIcon className="h-5 w-5 mr-3 text-primary" />
              ) : (
                <SunIcon className="h-5 w-5 mr-3 text-primary" />
              )}
              <div>
                <div className="font-medium">Dark Mode</div>
                <div className="text-xs text-muted-foreground">
                  Switch between light and dark themes
                </div>
              </div>
            </div>
            <Switch checked={isDarkMode} onCheckedChange={setIsDarkMode} />
          </div>

          <Separator />

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <BellIcon className="h-5 w-5 mr-3 text-primary" />
              <div>
                <div className="font-medium">Notifications</div>
                <div className="text-xs text-muted-foreground">
                  Receive alerts for signals and market updates
                </div>
              </div>
            </div>
            <Switch
              checked={notificationsEnabled}
              onCheckedChange={setNotificationsEnabled}
            />
          </div>
        </div>

        {/* Other Settings */}
        <div className="crypto-card space-y-3">
          <h2 className="font-medium mb-2">More Settings</h2>

          <div className="flex items-center justify-between py-2 cursor-pointer hover:bg-muted/30 px-2 rounded-md">
            <div className="flex items-center">
              <CreditCardIcon className="h-5 w-5 mr-3 text-primary" />
              <span>Payment Methods</span>
            </div>
            <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="flex items-center justify-between py-2 cursor-pointer hover:bg-muted/30 px-2 rounded-md">
            <div className="flex items-center">
              <ShieldIcon className="h-5 w-5 mr-3 text-primary" />
              <span>Security</span>
            </div>
            <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="flex items-center justify-between py-2 cursor-pointer hover:bg-muted/30 px-2 rounded-md">
            <div className="flex items-center">
              <HelpCircleIcon className="h-5 w-5 mr-3 text-primary" />
              <span>Help & Support</span>
            </div>
            <ChevronRightIcon className="h-4 w-4 text-muted-foreground" />
          </div>
        </div>

        {/* Logout Button */}
        <Button
          variant="outline"
          className="w-full flex items-center justify-center gap-2 text-destructive border-destructive/20 hover:bg-destructive/10"
        >
          <LogOutIcon className="h-4 w-4" />
          Log Out
        </Button>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Settings;
