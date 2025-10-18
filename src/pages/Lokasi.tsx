"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import ThingspeakMonitor from "@/components/ThingspeakMonitor";

const Lokasi = () => {
  const thingspeakChannelId = import.meta.env.VITE_THINGSPEAK_CHANNEL_ID;
  const thingspeakApiKey = import.meta.env.VITE_THINGSPEAK_API_KEY;

  return (
    <div className="space-y-8 p-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Pemantauan Lokasi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            Halaman ini memaparkan data pemantauan persekitaran secara langsung dari lokasi yang ditetapkan. Data termasuk tahap metana, suhu, dan kelembapan.
          </p>
          <p>
            Maklumat ini penting untuk memahami keadaan persekitaran semasa dan potensi risiko strok haba.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Data Langsung Thingspeak</CardTitle>
        </CardHeader>
        <CardContent>
          <ThingspeakMonitor channelId={thingspeakChannelId} apiKey={thingspeakApiKey} />
        </CardContent>
      </Card>
    </div>
  );
};

export default Lokasi;