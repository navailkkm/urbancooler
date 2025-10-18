"use client";

import MainTabs from "@/components/MainTabs";
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <div className="flex-grow">
        <MainTabs />
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;