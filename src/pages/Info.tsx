"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, Cloud, Cpu } from "lucide-react"; // Menggunakan ikon Lucide sebagai ganti gambar placeholder

const Info = () => {
  return (
    <div className="space-y-8 p-4">
      <h2 className="text-2xl font-bold text-primary">Info Pemantauan Metana</h2>
      <p className="text-muted-foreground">Memahami inisiatif pemantauan alam sekitar kami.</p>

      <Card className="shadow-lg"> {/* Added shadow-lg */}
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Misi Kami</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground">
          <p>
            Menyediakan data pemantauan alam sekitar masa nyata yang telus kepada orang awam, memastikan kesedaran komuniti dan menggalakkan tanggungjawab alam sekitar merentasi tapak utama di Malaysia. Kami percaya pada kuasa data untuk mendorong perubahan positif.
          </p>
        </CardContent>
      </Card>

      <Card className="shadow-lg"> {/* Added shadow-lg */}
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Mengapa Pemantauan Metana?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>Metana (CH₄) adalah gas rumah hijau yang kuat dan pemantauan tahapnya adalah penting untuk:</p>
          <ul className="list-disc list-inside space-y-2">
            <li>Kesihatan dan keselamatan awam di kawasan berhampiran kemudahan pengurusan sisa</li>
            <li>Mitigasi perubahan iklim melalui pengesanan awal dan intervensi</li>
            <li>Pematuhan alam sekitar dan pengawasan peraturan</li>
            <li>Kesedaran dan penglibatan komuniti dalam isu alam sekitar</li>
          </ul>
        </CardContent>
      </Card>

      <Card className="shadow-lg"> {/* Added shadow-lg */}
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Teknologi Kami</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start space-x-4">
            <Lightbulb className="h-8 w-8 text-primary mt-1" /> {/* Updated icon color */}
            <div>
              <h3 className="font-medium text-lg">Sensor MQ4</h3>
              <p className="text-muted-foreground">Pengesanan metana sensitiviti tinggi</p>
              <p className="text-sm text-gray-500 mt-1">MQ4 Methane Natural Gas Sensor</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Cloud className="h-8 w-8 text-accent mt-1" /> {/* Updated icon color */}
            <div>
              <h3 className="font-medium text-lg">Sensor DHT11</h3>
              <p className="text-muted-foreground">Pengesanan Suhu dan Kelembapan keadaan persekitaran yang tepat</p>
              <p className="text-sm text-gray-500 mt-1">DHT11 Temperature and Humidity Sensor</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <Cpu className="h-8 w-8 text-secondary-foreground mt-1" /> {/* Updated icon color */}
            <div>
              <h3 className="font-medium text-lg">Mikropengawal ESP32</h3>
              <p className="text-muted-foreground">
                ESP32 adalah otak sistem pemantauan kami yang mengawal semua penderia dan penghantaran data.
              </p>
              <div className="mt-2 space-y-1 text-sm text-gray-500">
                <p><span className="font-medium">Kegunaan:</span></p>
                <ul className="list-disc list-inside ml-4">
                  <li>Mengumpul data dari sensor MQ4 dan DHT11</li>
                  <li>Memproses dan menganalisis bacaan penderia</li>
                  <li>Menghantar data ke pelayan melalui WiFi</li>
                  <li>Mengawal komunikasi antara komponen</li>
                </ul>
                <p><span className="font-medium">Cara Berfungsi:</span></p>
                <ul className="list-disc list-inside ml-4">
                  <li>Dual-core processor untuk pemprosesan selari</li>
                  <li>WiFi dan Bluetooth terbina dalam</li>
                  <li>Voltan 3.3V dengan pengawal selia dalaman</li>
                  <li>GPIO pins untuk sambungan pelbagai penderia</li>
                  <li>Penggunaan kuasa rendah untuk operasi 24/7</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Info;