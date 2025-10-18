"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

const MaklumBalas = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4 min-h-[400px]">
      <Card className="w-full max-w-md text-center shadow-lg"> {/* Added shadow-lg */}
        <CardHeader>
          <CardTitle className="text-2xl font-semibold">Hantar Maklum Balas atau Aduan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground">
            Jika anda mempunyai sebarang maklum balas, pertanyaan, atau ingin membuat aduan berkaitan isu alam sekitar, sila gunakan pautan di bawah untuk melawat laman web rasmi Jabatan Alam Sekitar (JAS).
          </p>
          <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg shadow-md transition-all"> {/* Updated button styling */}
            <a
              href="https://www.doe.gov.my/epenyertaan-aduan/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center"
            >
              <ExternalLink className="mr-2 h-4 w-4" />
              Laman Aduan JAS
            </a>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default MaklumBalas;