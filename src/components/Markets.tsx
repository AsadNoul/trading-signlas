import React from "react";
import BottomNavigation from "./BottomNavigation";

const Markets = () => {
  return (
    <div className="w-full min-h-screen bg-background pb-20">
      <header className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="container flex h-16 items-center">
          <h1 className="font-bold text-xl">Markets</h1>
        </div>
      </header>

      <main className="container py-4">
        <div className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Coming Soon</h2>
          <p className="text-muted-foreground">
            The Markets feature is under development.
          </p>
        </div>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Markets;
