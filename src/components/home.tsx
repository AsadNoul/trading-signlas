import React from "react";
import { Link } from "react-router-dom";
import MarketOverview from "./MarketOverview";
import CryptoList from "./CryptoList";
import NewsSection from "./NewsSection";
import BottomNavigation from "./BottomNavigation";

function Home() {
  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container flex h-16 items-center">
          <div className="flex items-center space-x-2">
            <div className="bg-primary rounded-full h-8 w-8 flex items-center justify-center text-primary-foreground font-bold">
              X
            </div>
            <span className="font-bold text-xl">Crypto X</span>
          </div>
          <div className="ml-auto flex items-center space-x-4">
            <Link to="/login" className="text-sm font-medium text-primary">
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-primary text-primary-foreground rounded-full px-4 py-2 text-sm font-medium"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </header>

      <main className="container py-4 space-y-6">
        <MarketOverview />
        <CryptoList />
        <NewsSection />
      </main>

      <BottomNavigation />
    </div>
  );
}

export default Home;
