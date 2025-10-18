"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const MaklumBalasTab: React.FC = () => {
  const handleFeedbackClick = () => {
    window.open("https://www.doe.gov.my/epenyertaan-aduan/", "_blank");
  };

  return (
    <div className="space-y-6 p-4 flex flex-col items-center justify-center min-h-[calc(100vh-200px)]">
      <Card className="w-full max-w-md text-center p-6">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-primary">
            Maklum Balas
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            Kami mengalu-alukan maklum balas anda. Sila klik butang di bawah untuk menghantar aduan atau pertanyaan anda kepada Jabatan Alam Sekitar.
          </p>
          <Button onClick={handleFeedbackClick} className="w-full">
            Hantar Maklum Balas
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default MaklumBalasTab;