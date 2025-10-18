"use client";

import MainTabs from "@/components/MainTabs";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { ModeToggle } from "@/components/mode-toggle"; // Import ModeToggle

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <div className="flex-grow">
        <div className="absolute top-4 right-4 z-10"> {/* Position the toggle button */}
          <ModeToggle />
        </div>
        <MainTabs />
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;