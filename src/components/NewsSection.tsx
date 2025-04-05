import React from "react";
import { ExternalLinkIcon } from "lucide-react";

interface NewsItem {
  id: string;
  title: string;
  source: string;
  time: string;
  imageUrl: string;
  url: string;
}

const newsItems: NewsItem[] = [
  {
    id: "news1",
    title: "Bitcoin Surges Past $43K as Market Sentiment Improves",
    source: "CryptoNews",
    time: "2h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&q=80",
    url: "#",
  },
  {
    id: "news2",
    title: "Ethereum 2.0 Upgrade: What You Need to Know About the Merge",
    source: "BlockchainTimes",
    time: "5h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=400&q=80",
    url: "#",
  },
  {
    id: "news3",
    title: "Regulatory Clarity: New Framework for Crypto Assets Announced",
    source: "CoinDesk",
    time: "8h ago",
    imageUrl:
      "https://images.unsplash.com/photo-1639762681057-408e52192e55?w=400&q=80",
    url: "#",
  },
];

const NewsSection = () => {
  return (
    <div className="w-full bg-background p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">Latest News</h2>
        <button className="text-sm text-primary">View All</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {newsItems.map((item) => (
          <div key={item.id} className="crypto-card flex flex-col h-full">
            <div className="relative h-40 mb-3 rounded-md overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
            <h3 className="font-medium mb-2 line-clamp-2">{item.title}</h3>
            <div className="flex justify-between items-center mt-auto text-sm text-muted-foreground">
              <span>{item.source}</span>
              <span>{item.time}</span>
            </div>
            <a
              href={item.url}
              className="mt-3 text-primary text-sm flex items-center hover:underline"
            >
              Read More <ExternalLinkIcon className="ml-1 h-3 w-3" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsSection;
