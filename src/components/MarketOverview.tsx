import React from "react";
import { ArrowUpIcon, ArrowDownIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface MarketStat {
  name: string;
  value: string;
  change: number;
  changePercent: string;
}

const marketStats: MarketStat[] = [
  {
    name: "Market Cap",
    value: "$1.24T",
    change: 2.4,
    changePercent: "+2.4%",
  },
  {
    name: "24h Volume",
    value: "$48.8B",
    change: -1.2,
    changePercent: "-1.2%",
  },
  {
    name: "BTC Dominance",
    value: "52.3%",
    change: 0.5,
    changePercent: "+0.5%",
  },
  {
    name: "ETH Gas",
    value: "25 Gwei",
    change: -5.3,
    changePercent: "-5.3%",
  },
];

const MarketOverview = () => {
  return (
    <div className="w-full bg-background p-4">
      <h2 className="text-xl font-semibold mb-4">Market Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {marketStats.map((stat, index) => (
          <div key={index} className="stat-card">
            <span className="stat-label">{stat.name}</span>
            <span className="stat-value">{stat.value}</span>
            <div className="flex items-center mt-1">
              {stat.change > 0 ? (
                <ArrowUpIcon className="h-3 w-3 text-success mr-1" />
              ) : (
                <ArrowDownIcon className="h-3 w-3 text-destructive mr-1" />
              )}
              <span
                className={cn(
                  "text-xs font-medium",
                  stat.change > 0 ? "text-success" : "text-destructive",
                )}
              >
                {stat.changePercent}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketOverview;
