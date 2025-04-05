import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  HomeIcon,
  LineChartIcon,
  BellIcon,
  SettingsIcon,
  WalletIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  icon: React.ReactNode;
  path: string;
}

const navItems: NavItem[] = [
  {
    name: "Home",
    icon: <HomeIcon className="h-6 w-6" />,
    path: "/",
  },
  {
    name: "Signals",
    icon: <BellIcon className="h-6 w-6" />,
    path: "/signals",
  },
  {
    name: "Portfolio",
    icon: <WalletIcon className="h-6 w-6" />,
    path: "/portfolio",
  },
  {
    name: "Markets",
    icon: <LineChartIcon className="h-6 w-6" />,
    path: "/markets",
  },
  {
    name: "Settings",
    icon: <SettingsIcon className="h-6 w-6" />,
    path: "/settings",
  },
];

const BottomNavigation = () => {
  const location = useLocation();

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border h-16 flex items-center justify-around px-2 z-50">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;

        return (
          <Link
            key={item.name}
            to={item.path}
            className={cn(
              "nav-item w-full h-full",
              isActive ? "nav-item-active" : "text-muted-foreground",
            )}
          >
            <div className="flex flex-col items-center justify-center h-full">
              {React.cloneElement(item.icon as React.ReactElement, {
                className: cn(
                  "h-6 w-6 mb-1",
                  isActive ? "text-primary" : "text-muted-foreground",
                ),
              })}
              <span className="text-xs">{item.name}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default BottomNavigation;
