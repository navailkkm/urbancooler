"use client";

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import ThingspeakMonitor from "@/components/ThingspeakMonitor";

const Lokasi = () => {
  const thingspeakChannelId = import.meta.env.VITE_THINGSPEAK_CHANNEL_ID;
  const thingspeakApiKey = import.meta.env.VITE_THINGSPEAK_API_KEY;

  return (
    <div className="container mx-auto p-6">
      <Card className="w-full max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-primary">Pemantauan Data Persekitaran</CardTitle>
          <CardDescription>
            Lihat data metana, suhu, dan kelembapan secara langsung dari alat pengesanan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ThingspeakMonitor channelId={thingspeakChannelId} apiKey={thingspeakApiKey} />
        </CardContent>
      </Card>
    </div>
  );
};

export default Lokasi;