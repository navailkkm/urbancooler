"use client";

import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { format } from "date-fns";
import { id } from "date-fns/locale";

interface HeatstrokeData {
  date: string;
  cases: number;
  deaths: number;
}

const Utama: React.FC = () => {
  const [heatstrokeData, setHeatstrokeData] = useState<HeatstrokeData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHeatstrokeData = async () => {
      try {
        // Mock data for demonstration
        const mockData: HeatstrokeData[] = [
          { date: "2023-01-01", cases: 10, deaths: 1 },
          { date: "2023-01-02", cases: 12, deaths: 2 },
          { date: "2023-01-03", cases: 8, deaths: 0 },
          { date: "2023-01-04", cases: 15, deaths: 3 },
          { date: "2023-01-05", cases: 11, deaths: 1 },
          { date: "2023-01-06", cases: 13, deaths: 2 },
          { date: "2023-01-07", cases: 9, deaths: 0 },
          { date: "2023-01-08", cases: 16, deaths: 4 },
          { date: "2023-01-09", cases: 14, deaths: 2 },
          { date: "2023-01-10", cases: 18, deaths: 5 },
        ];
        setHeatstrokeData(mockData);
      } catch (err) {
        setError("Gagal memuatkan data strok haba.");
        console.error("Error fetching heatstroke data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHeatstrokeData();
  }, []);

  return (
    <div className="p-4 md:p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Dashboard Utama
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Card for Heatstroke Cases and Deaths */}
        <Card className="col-span-full">
          <CardHeader>
            <CardTitle>Kes dan Kematian Strok Haba</CardTitle>
            <CardDescription>
              Trend kes dan kematian strok haba dari masa ke masa.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {loading && <p>Memuatkan data...</p>}
            {error && <p className="text-red-500">{error}</p>}
            {!loading && !error && heatstrokeData.length > 0 ? (
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={heatstrokeData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="date"
                      tickFormatter={(tick) =>
                        format(new Date(tick), "dd MMM", { locale: id })
                      }
                    />
                    <YAxis />
                    <Tooltip
                      labelFormatter={(label) =>
                        format(new Date(label), "dd MMMM yyyy", { locale: id })
                      }
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="cases"
                      stroke="#8884d8"
                      activeDot={{ r: 8 }}
                      name="Kes Strok Haba"
                    />
                    <Line
                      type="monotone"
                      dataKey="deaths"
                      stroke="#82ca9d"
                      activeDot={{ r: 8 }}
                      name="Kematian Strok Haba"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              !loading && !error && <p>Tiada data strok haba tersedia.</p>
            )}
          </CardContent>
        </Card>

        {/* Other cards can go here */}
      </div>
    </div>
  );
};

export default Utama;