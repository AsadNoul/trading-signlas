import React, { useState } from "react";
import BottomNavigation from "./BottomNavigation";
import {
  LineChartIcon,
  PlusIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  LockIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

interface Asset {
  id: string;
  name: string;
  symbol: string;
  amount: number;
  price: number;
  value: number;
  change24h: number;
  color: string;
  history: number[];
}

const assets: Asset[] = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    amount: 0.42,
    price: 43567.2,
    value: 18298.22,
    change24h: 2.34,
    color: "#F7931A",
    history: [39000, 41000, 40500, 42000, 41500, 43000, 43567],
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    amount: 3.5,
    price: 2354.1,
    value: 8239.35,
    change24h: 1.56,
    color: "#627EEA",
    history: [2100, 2200, 2150, 2300, 2250, 2320, 2354],
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    amount: 45.2,
    price: 102.32,
    value: 4624.86,
    change24h: 5.67,
    color: "#00FFA3",
    history: [85, 90, 88, 95, 98, 100, 102],
  },
];

const Portfolio = () => {
  const [activeTab, setActiveTab] = useState<"assets" | "performance">(
    "assets",
  );
  const totalValue = assets.reduce((sum, asset) => sum + asset.value, 0);
  const totalChange = assets.reduce(
    (sum, asset) => sum + (asset.value * asset.change24h) / 100,
    0,
  );
  const previousValue = totalValue - totalChange;
  const totalChangePercent = previousValue !== 0 ? (totalChange / previousValue) * 100 : 0;

  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container flex h-16 items-center">
          <h1 className="font-bold text-xl">Portfolio</h1>
        </div>
      </header>

      <main className="container py-4 space-y-6">
        {/* Portfolio Value */}
        <div className="crypto-card">
          <div className="flex justify-between items-start mb-2">
            <span className="text-sm text-muted-foreground">Total Balance</span>
            <div className="flex items-center">
              {totalChangePercent > 0 ? (
                <ArrowUpIcon className="h-3 w-3 text-success mr-1" />
              ) : (
                <ArrowDownIcon className="h-3 w-3 text-destructive mr-1" />
              )}
              <span
                className={cn(
                  "text-xs font-medium",
                  totalChangePercent > 0 ? "text-success" : "text-destructive",
                )}
              >
                {totalChangePercent.toFixed(2)}% (24h)
              </span>
            </div>
          </div>
          <div className="text-3xl font-bold mb-4">
            ${totalValue.toFixed(2)}
          </div>

          {/* Simple Chart Placeholder */}
          <div className="w-full h-32 bg-muted/30 rounded-md mb-4 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <LineChartIcon className="h-12 w-12 text-muted-foreground/50" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-background to-transparent"></div>
          </div>

          <div className="flex justify-between">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-1"
            >
              <PlusIcon className="h-4 w-4" /> Add Asset
            </Button>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className={
                  activeTab === "assets"
                    ? "bg-primary text-primary-foreground"
                    : ""
                }
                onClick={() => setActiveTab("assets")}
              >
                Assets
              </Button>
              <Button
                variant="outline"
                size="sm"
                className={
                  activeTab === "performance"
                    ? "bg-primary text-primary-foreground"
                    : ""
                }
                onClick={() => setActiveTab("performance")}
              >
                Performance
              </Button>
            </div>
          </div>
        </div>

        {/* Assets List */}
        {activeTab === "assets" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Your Assets</h2>
            {assets.map((asset) => (
              <div key={asset.id} className="crypto-card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center mr-3"
                      style={{
                        backgroundColor: `${asset.color}20`,
                        color: asset.color,
                      }}
                    >
                      {asset.symbol.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium">{asset.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {asset.amount} {asset.symbol}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">${asset.value.toFixed(2)}</div>
                    <div className="flex items-center justify-end">
                      {asset.change24h > 0 ? (
                        <ArrowUpIcon className="h-3 w-3 text-success mr-1" />
                      ) : (
                        <ArrowDownIcon className="h-3 w-3 text-destructive mr-1" />
                      )}
                      <span
                        className={cn(
                          "text-xs",
                          asset.change24h > 0
                            ? "text-success"
                            : "text-destructive",
                        )}
                      >
                        {asset.change24h}%
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Performance Tab */}
        {activeTab === "performance" && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Performance</h2>
            <div className="crypto-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-medium">AI Insights</h3>
                <div className="flex items-center text-xs text-primary">
                  <LockIcon className="h-3 w-3 mr-1" />
                  VIP Feature
                </div>
              </div>
              <div className="p-6 bg-muted/30 rounded-md text-center">
                <div className="mb-3">
                  <LockIcon className="h-8 w-8 mx-auto text-muted-foreground" />
                </div>
                <h4 className="font-medium mb-2">Unlock AI-Powered Insights</h4>
                <p className="text-sm text-muted-foreground mb-4">
                  Get personalized portfolio analysis, risk assessment, and
                  investment recommendations.
                </p>
                <Button size="sm">Upgrade to VIP</Button>
              </div>
            </div>

            <div className="crypto-card">
              <h3 className="font-medium mb-3">Portfolio Allocation</h3>
              <div className="flex gap-1 h-4 rounded-full overflow-hidden mb-4">
                {assets.map((asset) => (
                  <div
                    key={asset.id}
                    style={{
                      backgroundColor: asset.color,
                      width: `${(asset.value / totalValue) * 100}%`,
                    }}
                  />
                ))}
              </div>
              <div className="space-y-2">
                {assets.map((asset) => (
                  <div
                    key={asset.id}
                    className="flex items-center justify-between text-sm"
                  >
                    <div className="flex items-center">
                      <div
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: asset.color }}
                      ></div>
                      <span>{asset.name}</span>
                    </div>
                    <span>
                      {((asset.value / totalValue) * 100).toFixed(1)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Portfolio;
