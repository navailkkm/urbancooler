"use client";

import React, { useState, useEffect } from "react";
import LocationCard from "./LocationCard";

interface LiveSensorDataProps {
  locationName: string;
}

const LiveSensorData: React.FC<LiveSensorDataProps> = ({ locationName }) => {
  const [methane, setMethane] = useState<number>(() =>
    Math.floor(Math.random() * (100 - 50 + 1)) + 50,
  );
  const [temperature, setTemperature] = useState<number>(() =>
    Math.floor(Math.random() * (35 - 25 + 1)) + 25,
  );
  const [humidity, setHumidity] = useState<number>(() =>
    Math.floor(Math.random() * (90 - 60 + 1)) + 60,
  );

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate data changes
      setMethane((prev) => Math.max(50, Math.min(100, prev + Math.floor(Math.random() * 11) - 5)));
      setTemperature((prev) => Math.max(25, Math.min(35, prev + Math.floor(Math.random() * 3) - 1)));
      setHumidity((prev) => Math.max(60, Math.min(90, prev + Math.floor(Math.random() * 5) - 2)));
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // In a real application, you would fetch data from Thingspeak API here.
  // Example:
  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await fetch('YOUR_THINGSPEAK_API_URL');
  //       const data = await response.json();
  //       setMethane(data.field1);
  //       setTemperature(data.field2);
  //       setHumidity(data.field3);
  //     } catch (error) {
  //       console.error('Error fetching data from Thingspeak:', error);
  //     }
  //   };
  //   fetchData();
  //   const interval = setInterval(fetchData, 15000); // Fetch every 15 seconds
  //   return () => clearInterval(interval);
  // }, []);

  return (
    <LocationCard
      locationName={locationName}
      methane={methane}
      temperature={temperature}
      humidity={humidity}
      isLive={true}
    />
  );
};

export default LiveSensorData;