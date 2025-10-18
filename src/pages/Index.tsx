"use client";

import React from "react";
import { MadeWithDyad } from "@/components/made-with-dyad";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import UtamaTab from "@/components/tabs/UtamaTab";
import LokasiTab from "@/components/tabs/LokasiTab";
import InfoTab from "@/components/tabs/InfoTab";
import MaklumBalasTab from "@/components/tabs/MaklumBalasTab";

const Index: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col items-center bg-background text-foreground p-4">
      <div className="w-full max-w-4xl">
        <Tabs defaultValue="utama" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="utama">Utama</TabsTrigger>
            <TabsTrigger value="lokasi">Lokasi</TabsTrigger>
            <TabsTrigger value="info">Info</TabsTrigger>
            <TabsTrigger value="maklum-balas">Maklum Balas</TabsTrigger>
          </TabsList>
          <TabsContent value="utama">
            <UtamaTab />
          </TabsContent>
          <TabsContent value="lokasi">
            <LokasiTab />
          </TabsContent>
          <TabsContent value="info">
            <InfoTab />
          </TabsContent>
          <TabsContent value="maklum-balas">
            <MaklumBalasTab />
          </TabsContent>
        </Tabs>
      </div>
      <MadeWithDyad />
    </div>
  );
};

export default Index;