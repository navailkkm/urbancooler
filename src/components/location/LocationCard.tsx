"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Thermometer, Droplets, Cloud } from "lucide-react";

interface LocationCardProps {
  locationName: string;
  methane: number | string;
  temperature: number | string;
  humidity: number | string;
  isLive?: boolean;
}

const LocationCard: React.FC<LocationCardProps> = ({
  locationName,
  methane,
  temperature,
  humidity,
  isLive = false,
}) => {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium">
          {locationName} {isLive && <span className="text-green-500 text-sm">(Langsung)</span>}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 gap-4">
          <div className="flex items-center space-x-2">
            <Cloud className="h-5 w-5 text-muted-foreground" />
            <div className="text-sm font-medium">Metana: {methane} ppm</div>
          </div>
          <div className="flex items-center space-x-2">
            <Thermometer className="h-5 w-5 text-muted-foreground" />
            <div className="text-sm font-medium">Suhu: {temperature} °C</div>
          </div>
          <div className="flex items-center space-x-2">
            <Droplets className="h-5 w-5 text-muted-foreground" />
            <div className="text-sm font-medium">Kelembapan: {humidity} %</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LocationCard;