"use client";

import MainTabs from "@/components/MainTabs";
import { AppFooter } from "@/components/AppFooter"; // Mengimport AppFooter baharu

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col text-foreground"> {/* Remove bg-background here as it's now on body */}
      <div className="flex-grow">
        <MainTabs />
      </div>
      <AppFooter /> {/* Menggunakan AppFooter baharu */}
    </div>
  );
};

export default Index;