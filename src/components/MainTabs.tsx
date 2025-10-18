"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Utama from "@/pages/Utama";
import Lokasi from "@/pages/Lokasi";
import Info from "@/pages/Info";
import MaklumBalas from "@/pages/MaklumBalas";

const MainTabs = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6 text-primary">Dari Metana Ke Strok Haba</h1>
      <p className="text-center text-lg text-muted-foreground mb-8">
        Jejaki tahap metana, suhu, dan kelembapan dari alat pengesan persekitaran merentasi empat lokasi di Selangor. Memperkasa komuniti melalui data alam sekitar yang telus.
      </p>
      <Tabs defaultValue="utama" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="utama">Utama</TabsTrigger>
          <TabsTrigger value="lokasi">Lokasi</TabsTrigger>
          <TabsTrigger value="info">Info</TabsTrigger>
          <TabsTrigger value="maklum-balas">Maklum Balas</TabsTrigger>
        </TabsList>
        <TabsContent value="utama">
          <Utama />
        </TabsContent>
        <TabsContent value="lokasi">
          <Lokasi />
        </TabsContent>
        <TabsContent value="info">
          <Info />
        </TabsContent>
        <TabsContent value="maklum-balas">
          <MaklumBalas />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MainTabs;