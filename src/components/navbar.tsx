"use client";

import { Droplets, HeartPulse } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import DonorRegistrationModal from "./donor-registration-modal";
import { donors } from "@/lib/data/donors";
import { useMemo } from "react";

export default function Navbar() {
  const availableDonorsCount = useMemo(() => {
    return donors.filter((donor) => donor.isAvailable).length;
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="mr-4 flex">
          <a href="/" className="mr-6 flex items-center space-x-2">
            <HeartPulse className="h-6 w-6 text-accent" />
            <span className="font-bold text-primary">BloodLink Kerala</span>
          </a>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Badge variant="outline" className="hidden sm:flex items-center space-x-2 border-green-500 text-green-600">
            <Droplets className="h-4 w-4" />
            <span>Available Donors: {availableDonorsCount}</span>
          </Badge>
          <DonorRegistrationModal />
        </div>
      </div>
    </header>
  );
}
