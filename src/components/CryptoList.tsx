import React from "react";
import { ArrowUpIcon, ArrowDownIcon, StarIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface Cryptocurrency {
  id: string;
  rank: number;
  name: string;
  symbol: string;
  price: string;
  change24h: number;
  marketCap: string;
  volume24h: string;
  favorite: boolean;
}

const cryptocurrencies: Cryptocurrency[] = [
  {
    id: "bitcoin",
    rank: 1,
    name: "Bitcoin",
    symbol: "BTC",
    price: "$43,567.20",
    change24h: 2.34,
    marketCap: "$845.2B",
    volume24h: "$28.5B",
    favorite: true,
  },
  {
    id: "ethereum",
    rank: 2,
    name: "Ethereum",
    symbol: "ETH",
    price: "$2,354.10",
    change24h: 1.56,
    marketCap: "$282.7B",
    volume24h: "$15.3B",
    favorite: true,
  },
  {
    id: "binancecoin",
    rank: 3,
    name: "Binance Coin",
    symbol: "BNB",
    price: "$312.45",
    change24h: -0.78,
    marketCap: "$48.2B",
    volume24h: "$1.8B",
    favorite: false,
  },
  {
    id: "solana",
    rank: 4,
    name: "Solana",
    symbol: "SOL",
    price: "$102.32",
    change24h: 5.67,
    marketCap: "$43.1B",
    volume24h: "$2.5B",
    favorite: false,
  },
  {
    id: "cardano",
    rank: 5,
    name: "Cardano",
    symbol: "ADA",
    price: "$0.45",
    change24h: -1.23,
    marketCap: "$15.8B",
    volume24h: "$0.9B",
    favorite: false,
  },
];

const CryptoList = () => {
  return (
    <div className="w-full bg-background p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Top Cryptocurrencies</h2>
        <button className="text-sm text-primary">See All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="text-left text-muted-foreground text-sm border-b">
              <th className="pb-2 font-medium">#</th>
              <th className="pb-2 font-medium">Name</th>
              <th className="pb-2 font-medium text-right">Price</th>
              <th className="pb-2 font-medium text-right">24h %</th>
              <th className="pb-2 font-medium text-right hidden md:table-cell">
                Market Cap
              </th>
              <th className="pb-2 font-medium text-right hidden md:table-cell">
                Volume(24h)
              </th>
              <th className="pb-2 font-medium text-center"></th>
            </tr>
          </thead>
          <tbody>
            {cryptocurrencies.map((crypto) => (
              <tr
                key={crypto.id}
                className="border-b border-border hover:bg-muted/50"
              >
                <td className="py-3 text-sm">{crypto.rank}</td>
                <td className="py-3">
                  <div className="flex items-center">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center mr-2">
                      {crypto.symbol.charAt(0)}
                    </div>
                    <div>
                      <div className="font-medium">{crypto.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {crypto.symbol}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="py-3 text-right font-medium">{crypto.price}</td>
                <td className="py-3 text-right">
                  <div className="flex items-center justify-end">
                    {crypto.change24h > 0 ? (
                      <ArrowUpIcon className="h-3 w-3 text-success mr-1" />
                    ) : (
                      <ArrowDownIcon className="h-3 w-3 text-destructive mr-1" />
                    )}
                    <span
                      className={cn(
                        crypto.change24h > 0
                          ? "text-success"
                          : "text-destructive",
                      )}
                    >
                      {Math.abs(crypto.change24h)}%
                    </span>
                  </div>
                </td>
                <td className="py-3 text-right hidden md:table-cell">
                  {crypto.marketCap}
                </td>
                <td className="py-3 text-right hidden md:table-cell">
                  {crypto.volume24h}
                </td>
                <td className="py-3 text-center">
                  <StarIcon
                    className={cn(
                      "h-4 w-4 cursor-pointer",
                      crypto.favorite
                        ? "fill-warning text-warning"
                        : "text-muted-foreground",
                    )}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CryptoList;
