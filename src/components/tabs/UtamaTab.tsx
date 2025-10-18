"use client";

import React from "react";
import HeatstrokeChart from "@/components/charts/HeatstrokeChart";
import { Card, CardContent } from "@/components/ui/card";

const UtamaTab: React.FC = () => {
  return (
    <div className="space-y-6 p-4">
      <h2 className="text-3xl font-bold text-center text-primary">
        Dari Metana Ke Strok Haba
      </h2>
      <p className="text-lg text-center text-muted-foreground">
        Jejaki tahap metana, suhu, dan kelembapan dari alat pengesan persekitaran merentasi empat lokasi di Selangor. Memperkasa komuniti melalui data alam sekitar yang telus.
      </p>

      <Card className="p-6">
        <CardContent className="space-y-4">
          <h3 className="text-2xl font-semibold text-primary">
            Strok Haba: Ancaman Kesihatan Awam
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Strok haba adalah keadaan perubatan serius yang berlaku apabila badan terlalu panas akibat pendedahan berpanjangan kepada suhu tinggi atau aktiviti fizikal yang berat dalam cuaca panas. Ia boleh menyebabkan kerosakan organ kekal atau kematian jika tidak dirawat segera. Di Malaysia, dengan iklim tropika, kes strok haba semakin meningkat, terutamanya semasa gelombang haba.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Peningkatan suhu global, sebahagian besarnya disebabkan oleh gas rumah hijau seperti metana, menyumbang kepada kekerapan dan keamatan gelombang haba. Memantau suhu dan kelembapan adalah penting untuk memberi amaran awal kepada komuniti tentang risiko strok haba.
          </p>
        </CardContent>
      </Card>

      <Card className="p-6">
        <CardContent className="space-y-4">
          <h3 className="text-2xl font-semibold text-primary">
            Metana (CH₄): Punca Utama Gas Rumah Hijau
          </h3>
          <p className="text-muted-foreground leading-relaxed">
            Metana adalah gas rumah hijau yang kuat, dengan potensi pemanasan global yang jauh lebih tinggi daripada karbon dioksida dalam jangka masa pendek. Ia dilepaskan dari pelbagai sumber, termasuk tapak pelupusan sampah, loji kumbahan, dan aktiviti pertanian.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Pemantauan tahap metana adalah penting untuk memahami dan mengurangkan kesannya terhadap perubahan iklim. Dengan mengesan dan menguruskan pelepasan metana, kita dapat menyumbang kepada usaha global untuk memerangi pemanasan global dan melindungi kesihatan awam.
          </p>
        </CardContent>
      </Card>

      <HeatstrokeChart />
    </div>
  );
};

export default UtamaTab;