"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const InfoTab: React.FC = () => {
  return (
    <div className="space-y-6 p-4">
      <h2 className="text-3xl font-bold text-center text-primary">
        Info Pemantauan Metana
      </h2>
      <p className="text-lg text-center text-muted-foreground">
        Memahami inisiatif pemantauan alam sekitar kami
      </p>

      <Card className="p-6">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-primary">
            Misi Kami
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            Menyediakan data pemantauan alam sekitar masa nyata yang telus kepada orang awam, memastikan kesedaran komuniti dan menggalakkan tanggungjawab alam sekitar merentasi tapak utama di Malaysia. Kami percaya pada kuasa data untuk mendorong perubahan positif.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            <span className="font-semibold">Pasukan Pemantauan Alam Sekitar</span>
          </p>
        </CardContent>
      </Card>

      <Card className="p-6">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-primary">
            Mengapa Pemantauan Metana?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Metana (CH₄) adalah gas rumah hijau yang kuat dan pemantauan tahapnya adalah penting untuk:
          </p>
          <ul className="list-disc list-inside space-y-2 text-muted-foreground leading-relaxed">
            <li>Kesihatan dan keselamatan awam di kawasan berhampiran kemudahan pengurusan sisa</li>
            <li>Mitigasi perubahan iklim melalui pengesanan awal dan intervensi</li>
            <li>Pematuhan alam sekitar dan pengawasan peraturan</li>
            <li>Kesedaran dan penglibatan komuniti dalam isu alam sekitar</li>
          </ul>
        </CardContent>
      </Card>

      <Card className="p-6">
        <CardHeader>
          <CardTitle className="text-2xl font-semibold text-primary">
            Teknologi Kami
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="text-xl font-semibold text-secondary-foreground mb-2">Sensor MQ4</h4>
            <p className="text-muted-foreground leading-relaxed">
              Pengesanan metana sensitiviti tinggi
            </p>
            <img
              src="/placeholder.svg" // Placeholder image
              alt="MQ4 Methane Natural Gas Sensor"
              className="mt-4 w-full max-w-xs mx-auto rounded-md shadow-md"
            />
            <p className="text-sm text-center text-muted-foreground mt-2">
              MQ4 Methane Natural Gas Sensor (Gantikan dengan imej sebenar)
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-secondary-foreground mb-2">Sensor DHT11</h4>
            <p className="text-muted-foreground leading-relaxed">
              Pengesanan Suhu dan Kelembapan keadaan persekitaran yang tepat
            </p>
            <img
              src="/placeholder.svg" // Placeholder image
              alt="DHT11 Temperature and Humidity Sensor"
              className="mt-4 w-full max-w-xs mx-auto rounded-md shadow-md"
            />
            <p className="text-sm text-center text-muted-foreground mt-2">
              DHT11 Temperature and Humidity Sensor (Gantikan dengan imej sebenar)
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold text-secondary-foreground mb-2">Mikropengawal ESP32</h4>
            <p className="text-muted-foreground leading-relaxed">
              ESP32 adalah otak sistem pemantauan kami yang mengawal semua penderia dan penghantaran data.
            </p>
            <h5 className="font-medium mt-3 mb-1 text-secondary-foreground">Kegunaan:</h5>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground leading-relaxed">
              <li>Mengumpul data dari sensor MQ4 dan DHT11</li>
              <li>Memproses dan menganalisis bacaan penderia</li>
              <li>Menghantar data ke pelayan melalui WiFi</li>
              <li>Mengawal komunikasi antara komponen</li>
            </ul>
            <h5 className="font-medium mt-3 mb-1 text-secondary-foreground">Cara Berfungsi:</h5>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground leading-relaxed">
              <li>Dual-core processor untuk pemprosesan selari</li>
              <li>WiFi dan Bluetooth terbina dalam</li>
              <li>Voltan 3.3V dengan pengawal selia dalaman</li>
              <li>GPIO pins untuk sambungan pelbagai penderia</li>
              <li>Penggunaan kuasa rendah untuk operasi 24/7</li>
            </ul>
            <img
              src="/placeholder.svg" // Placeholder image
              alt="ESP32 Microcontroller Board"
              className="mt-4 w-full max-w-xs mx-auto rounded-md shadow-md"
            />
            <p className="text-sm text-center text-muted-foreground mt-2">
              ESP32 Microcontroller Board with labeled components (Gantikan dengan imej sebenar)
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default InfoTab;