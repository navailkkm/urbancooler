"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Utama from "@/pages/Utama";
import Lokasi from "@/pages/Lokasi";
import Info from "@/pages/Info";
import MaklumBalas from "@/pages/MaklumBalas";

const MainTabs = () => {
  return (
    <div className="container mx-auto p-4">
      <header className="text-center py-8 bg-gradient-to-r from-primary to-blue-700/70 text-white rounded-lg shadow-md mb-10">
        <h1 className="text-4xl font-semibold">Dari Metana Ke Strok Haba</h1>
        <p className="mt-2 text-xl">Jejaki tahap metana, suhu, dan kelembapan dari alat pengesanan persekitaran di Selangor.</p>
      </header>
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