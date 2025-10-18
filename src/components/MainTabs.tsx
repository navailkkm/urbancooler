"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Utama from "@/pages/Utama";
import Lokasi from "@/pages/Lokasi";
import Info from "@/pages/Info";
import MaklumBalas from "@/pages/MaklumBalas";

const MainTabs = () => {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-primary text-center mb-6">Dari Metana Ke Strok Haba</h1>
      <p className="text-center text-lg text-muted-foreground mb-8">
        Jejaki tahap metana, suhu, dan kelembapan dari alat pengesan persekitaran merentasi empat lokasi di Selangor. Memperkasa komuniti melalui data alam sekitar yang telus.
      </p>
      <Tabs defaultValue="utama" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-secondary shadow-md rounded-lg p-1"> {/* Added shadow and rounded-lg */}
          <TabsTrigger value="utama" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm rounded-md transition-colors">Utama</TabsTrigger>
          <TabsTrigger value="lokasi" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm rounded-md transition-colors">Lokasi</TabsTrigger>
          <TabsTrigger value="info" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm rounded-md transition-colors">Info</TabsTrigger>
          <TabsTrigger value="maklum-balas" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-sm rounded-md transition-colors">Maklum Balas</TabsTrigger>
        </TabsList>
        <TabsContent value="utama" className="mt-4">
          <Utama />
        </TabsContent>
        <TabsContent value="lokasi" className="mt-4">
          <Lokasi />
        </TabsContent>
        <TabsContent value="info" className="mt-4">
          <Info />
        </TabsContent>
        <TabsContent value="maklum-balas" className="mt-4">
          <MaklumBalas />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MainTabs;