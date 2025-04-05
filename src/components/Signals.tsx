import React, { useState } from "react";
import BottomNavigation from "./BottomNavigation";
import {
  ArrowUpIcon,
  ArrowDownIcon,
  FilterIcon,
  LockIcon,
  StarIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  AlertTriangleIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "./ui/button";

type SignalCategory = "all" | "spot" | "futures" | "trending" | "alerts";
type SignalTimeframe = "all" | "short" | "medium" | "long";

interface Signal {
  id: string;
  title: string;
  asset: string;
  symbol: string;
  type: "buy" | "sell";
  price: string;
  target: string;
  stopLoss: string;
  timeframe: SignalTimeframe;
  category: Exclude<SignalCategory, "all">;
  date: string;
  isPremium: boolean;
}

const signals: Signal[] = [
  {
    id: "signal1",
    title: "BTC Breakout Opportunity",
    asset: "Bitcoin",
    symbol: "BTC/USDT",
    type: "buy",
    price: "$43,500",
    target: "$47,800",
    stopLoss: "$41,200",
    timeframe: "medium",
    category: "spot",
    date: "2h ago",
    isPremium: false,
  },
  {
    id: "signal2",
    title: "ETH Resistance Test",
    asset: "Ethereum",
    symbol: "ETH/USDT",
    type: "sell",
    price: "$2,350",
    target: "$2,100",
    stopLoss: "$2,450",
    timeframe: "short",
    category: "futures",
    date: "5h ago",
    isPremium: true,
  },
  {
    id: "signal3",
    title: "SOL Uptrend Continuation",
    asset: "Solana",
    symbol: "SOL/USDT",
    type: "buy",
    price: "$102.30",
    target: "$120.00",
    stopLoss: "$95.00",
    timeframe: "medium",
    category: "spot",
    date: "1d ago",
    isPremium: false,
  },
  {
    id: "signal4",
    title: "AVAX Breakout Alert",
    asset: "Avalanche",
    symbol: "AVAX/USDT",
    type: "buy",
    price: "$28.40",
    target: "$34.50",
    stopLoss: "$26.20",
    timeframe: "long",
    category: "alerts",
    date: "Just now",
    isPremium: true,
  },
  {
    id: "signal5",
    title: "MATIC Trend Reversal",
    asset: "Polygon",
    symbol: "MATIC/USDT",
    type: "buy",
    price: "$0.85",
    target: "$1.05",
    stopLoss: "$0.78",
    timeframe: "medium",
    category: "trending",
    date: "3h ago",
    isPremium: false,
  },
];

const Signals = () => {
  const [categoryFilter, setCategoryFilter] = useState<SignalCategory>("all");
  const [timeframeFilter, setTimeframeFilter] =
    useState<SignalTimeframe>("all");

  const filteredSignals = signals.filter((signal) => {
    if (categoryFilter !== "all" && signal.category !== categoryFilter)
      return false;
    if (timeframeFilter !== "all" && signal.timeframe !== timeframeFilter)
      return false;
    return true;
  });

  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container flex h-16 items-center">
          <h1 className="font-bold text-xl">Signals</h1>
        </div>
      </header>

      <main className="container py-4 space-y-6">
        {/* Filters */}
        <div className="crypto-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-medium">Filters</h2>
            <FilterIcon className="h-4 w-4 text-muted-foreground" />
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Category</label>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: "all", label: "All" },
                  { value: "spot", label: "Spot" },
                  { value: "futures", label: "Futures" },
                  { value: "trending", label: "Trending" },
                  { value: "alerts", label: "Alerts" },
                ].map((category) => (
                  <Button
                    key={category.value}
                    variant={
                      categoryFilter === category.value ? "default" : "outline"
                    }
                    size="sm"
                    onClick={() =>
                      setCategoryFilter(category.value as SignalCategory)
                    }
                  >
                    {category.label}
                  </Button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Timeframe
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { value: "all", label: "All" },
                  { value: "short", label: "Short-term" },
                  { value: "medium", label: "Medium-term" },
                  { value: "long", label: "Long-term" },
                ].map((timeframe) => (
                  <Button
                    key={timeframe.value}
                    variant={
                      timeframeFilter === timeframe.value
                        ? "default"
                        : "outline"
                    }
                    size="sm"
                    onClick={() =>
                      setTimeframeFilter(timeframe.value as SignalTimeframe)
                    }
                  >
                    {timeframe.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* VIP Banner */}
        <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex items-center justify-between">
          <div>
            <h3 className="font-medium text-primary mb-1">Upgrade to VIP</h3>
            <p className="text-sm text-muted-foreground">
              Get access to premium signals and advanced features
            </p>
          </div>
          <Button size="sm">Upgrade</Button>
        </div>

        {/* Signals List */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Trading Signals</h2>

          {filteredSignals.length === 0 ? (
            <div className="crypto-card text-center py-8">
              <AlertTriangleIcon className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
              <p className="text-muted-foreground">
                No signals match your filters
              </p>
            </div>
          ) : (
            filteredSignals.map((signal) => (
              <div key={signal.id} className="crypto-card">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center">
                    <div
                      className={cn(
                        "w-10 h-10 rounded-full flex items-center justify-center mr-3",
                        signal.type === "buy"
                          ? "bg-success/20 text-success"
                          : "bg-destructive/20 text-destructive",
                      )}
                    >
                      {signal.type === "buy" ? (
                        <TrendingUpIcon className="h-5 w-5" />
                      ) : (
                        <TrendingDownIcon className="h-5 w-5" />
                      )}
                    </div>
                    <div>
                      <div className="font-medium flex items-center">
                        {signal.title}
                        {signal.isPremium && (
                          <LockIcon className="h-3 w-3 ml-2 text-primary" />
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {signal.symbol} • {signal.date}
                      </div>
                    </div>
                  </div>
                  <StarIcon className="h-4 w-4 text-muted-foreground cursor-pointer hover:text-warning" />
                </div>

                {signal.isPremium ? (
                  <div className="bg-muted/30 rounded-md p-4 text-center">
                    <LockIcon className="h-5 w-5 mx-auto mb-2 text-primary" />
                    <p className="text-sm mb-2">This is a premium signal</p>
                    <Button size="sm" variant="outline">
                      Upgrade to View
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 text-sm">
                    <div className="p-2 rounded-md bg-muted/30">
                      <div className="text-muted-foreground text-xs mb-1">
                        Entry Price
                      </div>
                      <div className="font-medium">{signal.price}</div>
                    </div>
                    <div className="p-2 rounded-md bg-muted/30">
                      <div className="text-muted-foreground text-xs mb-1">
                        Target
                      </div>
                      <div className="font-medium text-success">
                        {signal.target}
                      </div>
                    </div>
                    <div className="p-2 rounded-md bg-muted/30">
                      <div className="text-muted-foreground text-xs mb-1">
                        Stop Loss
                      </div>
                      <div className="font-medium text-destructive">
                        {signal.stopLoss}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Signals;
