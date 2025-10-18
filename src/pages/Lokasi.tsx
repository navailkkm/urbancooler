"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

interface SensorData {
  methane: number;
  temperature: number;
  humidity: number;
  timestamp: string;
}

// Data contoh untuk lokasi dengan data sejarah
const historicalData: { [key: string]: SensorData } = {
  "Pusat Pemindahan Sisa Pepejal Kepong": {
    methane: 250,
    temperature: 30.1,
    humidity: 78.5,
    timestamp: new Date().toLocaleString(), // Dikemaskini pada hari ini
  },
  "Tapak Pelupusan Batucaves": {
    methane: 480,
    temperature: 32.5,
    humidity: 85.2,
    timestamp: new Date().toLocaleString(), // Dikemaskini pada hari ini
  },
  "Landfill Park Puchong": {
    methane: 310,
    temperature: 29.8,
    humidity: 75.1,
    timestamp: new Date().toLocaleString(), // Dikemaskini pada hari ini
  },
};

const ThingspeakMonitor = ({ channelId, apiKey }: { channelId: string; apiKey: string }) => {
  const [liveData, setLiveData] = useState<SensorData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchThingspeakData = async () => {
      if (!channelId || !apiKey) {
        setError("Sila sediakan THINGSPEAK_CHANNEL_ID dan THINGSPEAK_API_KEY dalam fail .env anda.");
        setLoading(false);
        return;
      }

      try {
        // Thingspeak API untuk mendapatkan data terkini
        const response = await fetch(
          `https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${apiKey}&results=1`
        );
        if (!response.ok) {
          throw new Error(`Ralat HTTP: ${response.status}`);
        }
        const data = await response.json();
        if (data.feeds && data.feeds.length > 0) {
          const latestFeed = data.feeds[0];
          setLiveData({
            methane: parseFloat(latestFeed.field1), // Anggap field1 adalah metana
            temperature: parseFloat(latestFeed.field2), // Anggap field2 adalah suhu
            humidity: parseFloat(latestFeed.field3), // Anggap field3 adalah kelembapan
            timestamp: new Date(latestFeed.created_at).toLocaleString(),
          });
        } else {
          setError("Tiada data ditemui dari Thingspeak.");
        }
      } catch (err: any) {
        setError(`Gagal mengambil data Thingspeak: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchThingspeakData();
    const interval = setInterval(fetchThingspeakData, 60000); // Muat semula setiap 1 minit
    return () => clearInterval(interval);
  }, [channelId, apiKey]);

  if (loading) {
    return <p className="text-center text-muted-foreground">Memuatkan data langsung...</p>;
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <Terminal className="h-4 w-4" />
        <AlertTitle>Ralat!</AlertTitle>
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    );
  }

  if (!liveData) {
    return <p className="text-center text-muted-foreground">Tiada data langsung tersedia.</p>;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="bg-green-50 border-green-200">
        <CardHeader>
          <CardTitle className="text-green-700">Metana</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-green-800">{liveData.methane} ppm</p>
        </CardContent>
      </Card>
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-700">Suhu</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-blue-800">{liveData.temperature}°C</p>
        </CardContent>
      </Card>
      <Card className="bg-purple-50 border-purple-200">
        <CardHeader>
          <CardTitle className="text-purple-700">Kelembapan</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-purple-800">{liveData.humidity}%</p>
        </CardContent>
      </Card>
      <p className="col-span-full text-sm text-muted-foreground mt-2">
        Dikemaskini pada: {liveData.timestamp}
      </p>
    </div>
  );
};

const Lokasi = () => {
  const thingspeakChannelId = import.meta.env.VITE_THINGSPEAK_CHANNEL_ID || "";
  const thingspeakApiKey = import.meta.env.VITE_THINGSPEAK_API_KEY || "";

  return (
    <div className="space-y-8 p-4">
      <h2 className="text-2xl font-bold text-primary">Pemantauan Data Lokasi</h2>
      <p className="text-muted-foreground">
        Berikut adalah data pemantauan metana, suhu, dan kelembapan dari empat lokasi terpilih di Selangor.
      </p>

      <Card>
        <CardHeader>
          <CardTitle>Logi Kumbahan Hospital Sungai Buloh</CardTitle>
          <CardDescription>Data Langsung dari Thingspeak</CardDescription>
        </CardHeader>
        <CardContent>
          <ThingspeakMonitor channelId={thingspeakChannelId} apiKey={thingspeakApiKey} />
          <p className="text-sm text-muted-foreground mt-4">
            Untuk melihat data langsung, sila pastikan anda telah menetapkan pembolehubah persekitaran `VITE_THINGSPEAK_CHANNEL_ID` dan `VITE_THINGSPEAK_API_KEY` dalam fail `.env` anda.
          </p>
        </CardContent>
      </Card>

      {Object.entries(historicalData).map(([locationName, data]) => (
        <Card key={locationName}>
          <CardHeader>
            <CardTitle>{locationName}</CardTitle>
            <CardDescription>Data Sejarah (Dikemaskini pada: {data.timestamp})</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gray-50 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-700">Metana</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-800">{data.methane} ppm</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-50 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-700">Suhu</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-800">{data.temperature}°C</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-50 border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-700">Kelembapan</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold text-gray-800">{data.humidity}%</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Lokasi;