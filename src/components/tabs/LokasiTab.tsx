"use client";

import React from "react";
import LocationCard from "@/components/location/LocationCard";
import LiveSensorData from "@/components/location/LiveSensorData";

const LokasiTab: React.FC = () => {
  // Dummy historical data for other locations
  const historicalData = {
    kepong: { methane: 85, temperature: 30, humidity: 75 },
    batucaves: { methane: 120, temperature: 32, humidity: 80 },
    puchong: { methane: 95, temperature: 29, humidity: 70 },
  };

  return (
    <div className="space-y-6 p-4">
      <h2 className="text-3xl font-bold text-center text-primary">
        Lokasi Pemantauan
      </h2>
      <p className="text-lg text-center text-muted-foreground">
        Data pemantauan metana, suhu, dan kelembapan dari empat lokasi terpilih di Selangor.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 justify-items-center">
        <LocationCard
          locationName="Pusat Pemindahan Sisa Pepejal Kepong"
          methane={historicalData.kepong.methane}
          temperature={historicalData.kepong.temperature}
          humidity={historicalData.kepong.humidity}
        />
        <LiveSensorData locationName="Logi Kumbahan Hospital Sungai Buloh" />
        <LocationCard
          locationName="Tapak Pelupusan Batucaves"
          methane={historicalData.batucaves.methane}
          temperature={historicalData.batucaves.temperature}
          humidity={historicalData.batucaves.humidity}
        />
        <LocationCard
          locationName="Landfill Park Puchong"
          methane={historicalData.puchong.methane}
          temperature={historicalData.puchong.temperature}
          humidity={historicalData.puchong.humidity}
        />
      </div>
      <p className="text-sm text-center text-muted-foreground mt-4">
        *Data langsung untuk Logi Kumbahan Hospital Sungai Buloh adalah simulasi. Untuk integrasi Thingspeak sebenar, konfigurasi API diperlukan.
      </p>
    </div>
  );
};

export default LokasiTab;