"use client";

import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";

interface ThingspeakMonitorProps {
  channelId: string;
  apiKey: string;
}

interface ThingSpeakFeed {
  channel: {
    id: number;
    name: string;
    description: string;
    latitude: string;
    longitude: string;
    field1: string; // Methane
    field2: string; // Temperature
    field3: string; // Humidity
    created_at: string;
    updated_at: string;
    last_entry_id: number;
  };
  feeds: Array<{
    created_at: string;
    entry_id: number;
    field1: string; // Methane
    field2: string; // Temperature
    field3: string; // Humidity
  }>;
}

const fetchThingSpeakData = async (channelId: string, apiKey: string): Promise<ThingSpeakFeed> => {
  const response = await fetch(
    `https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${apiKey}&results=1`,
  );
  if (!response.ok) {
    throw new Error('Gagal mengambil data dari ThingSpeak');
  }
  return response.json();
};

const ThingspeakMonitor: React.FC<ThingspeakMonitorProps> = ({ channelId, apiKey }) => {
  const { data, isLoading, isError, error } = useQuery<ThingSpeakFeed, Error>({
    queryKey: ['thingspeakData', channelId, apiKey],
    queryFn: () => fetchThingSpeakData(channelId, apiKey),
    refetchInterval: 15000, // Refresh setiap 15 saat
    enabled: !!channelId && !!apiKey, // Hanya jalankan query jika channelId dan apiKey ada
  });

  if (!channelId || !apiKey) {
    return (
      <Alert>
        <Terminal className="h-4 w-4" />
        <AlertTitle>Ralat Konfigurasi</AlertTitle>
        <AlertDescription>
          Sila pastikan anda telah menetapkan pembolehubah persekitaran `VITE_THINGSPEAK_CHANNEL_ID` dan `VITE_THINGSPEAK_API_KEY` dalam fail `.env` anda.
        </AlertDescription>
      </Alert>
    );
  }

  if (isLoading) {
    return <div className="text-center text-muted-foreground">Memuatkan data...</div>;
  }

  if (isError) {
    return (
      <Alert variant="destructive">
        <Terminal className="h-4 w-4" />
        <AlertTitle>Ralat</AlertTitle>
        <AlertDescription>
          Gagal memuatkan data dari ThingSpeak: {error?.message || 'Ralat tidak diketahui.'}
        </AlertDescription>
      </Alert>
    );
  }

  const latestFeed = data?.feeds?.[0];
  const channelName = data?.channel?.name || 'Saluran Tidak Diketahui';

  if (!latestFeed) {
    return (
      <Alert>
        <Terminal className="h-4 w-4" />
        <AlertTitle>Tiada Data</AlertTitle>
        <AlertDescription>
          Tiada data terkini tersedia untuk saluran ini.
        </AlertDescription>
      </Alert>
    );
  }

  const methane = parseFloat(latestFeed.field1);
  const temperature = parseFloat(latestFeed.field2);
  const humidity = parseFloat(latestFeed.field3);
  const lastUpdated = new Date(latestFeed.created_at).toLocaleString();

  // Logik untuk menentukan status metana
  let methaneStatus: 'Baik' | 'Sederhana' | 'Tinggi' = 'Baik';
  let methaneVariant: 'default' | 'secondary' | 'destructive' = 'default';
  if (methane > 500) { // Contoh ambang batas, sesuaikan mengikut keperluan
    methaneStatus = 'Tinggi';
    methaneVariant = 'destructive';
  } else if (methane > 200) {
    methaneStatus = 'Sederhana';
    methaneVariant = 'secondary';
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold">{channelName}</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          <div className="flex items-center justify-between">
            <span className="font-medium">Metana (ppm):</span>
            <div className="flex items-center space-x-2">
              <Badge variant={methaneVariant}>{methaneStatus}</Badge>
              <span className="text-lg font-bold">{methane.toFixed(2)}</span>
            </div>
          </div>
          <Progress value={Math.min(methane / 1000 * 100, 100)} className="w-full" /> {/* Skala progress bar */}

          <div className="flex items-center justify-between">
            <span className="font-medium">Suhu (°C):</span>
            <span className="text-lg font-bold">{temperature.toFixed(2)}</span>
          </div>
          <Progress value={Math.min(temperature / 50 * 100, 100)} className="w-full" /> {/* Skala progress bar */}

          <div className="flex items-center justify-between">
            <span className="font-medium">Kelembapan (%):</span>
            <span className="text-lg font-bold">{humidity.toFixed(2)}</span>
          </div>
          <Progress value={Math.min(humidity, 100)} className="w-full" /> {/* Skala progress bar */}

          <p className="text-sm text-muted-foreground mt-4">
            Data terakhir dikemas kini: {lastUpdated}
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ThingspeakMonitor;