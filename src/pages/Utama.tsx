"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const heatstrokeData = [
  { year: '2019', cases: 50 },
  { year: '2020', cases: 65 },
  { year: '2021', cases: 80 },
  { year: '2022', cases: 110 },
  { year: '2023', cases: 150 },
  { year: '2024', cases: 180 }, // Data contoh
];

const Utama = () => {
  return (
    <div className="space-y-8 p-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Strok Haba dan Metana</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            Strok haba adalah keadaan perubatan serius yang berlaku apabila badan terlalu panas akibat pendedahan berpanjangan kepada suhu tinggi atau aktiviti fizikal yang berat dalam cuaca panas. Ia boleh menyebabkan kerosakan organ dan kematian jika tidak dirawat segera.
          </p>
          <p>
            Metana (CH₄) adalah gas rumah hijau yang kuat, kira-kira 25 kali lebih berkesan memerangkap haba berbanding karbon dioksida dalam tempoh 100 tahun. Sumber utama metana termasuk aktiviti pertanian, tapak pelupusan sampah, dan industri bahan api fosil. Peningkatan tahap metana menyumbang kepada pemanasan global dan boleh memburukkan lagi kejadian strok haba.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Kes Strok Haba Tahunan di Malaysia</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={heatstrokeData}
                margin={{
                  top: 5,
                  right: 30,
                  left: 20,
                  bottom: 5,
                }}
              >
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                <XAxis dataKey="year" className="text-sm" />
                <YAxis className="text-sm" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '0.5rem' }} />
                <Legend />
                <Line type="monotone" dataKey="cases" stroke="hsl(var(--primary))" activeDot={{ r: 8 }} name="Jumlah Kes" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-muted-foreground mt-4">
            Graf ini menunjukkan trend kes strok haba yang dilaporkan di Malaysia setiap tahun (data contoh).
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Utama;