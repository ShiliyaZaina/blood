"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import BloodBankCard from "./blood-bank-card";
import DonorCard from "./donor-card";
import type { BloodBank, Donor } from "@/lib/types";
import { Frown } from "lucide-react";

interface ResultsSectionProps {
  bloodBanks: BloodBank[];
  donors: Donor[];
  selectedBloodGroup: string;
}

export default function ResultsSection({ bloodBanks, donors, selectedBloodGroup }: ResultsSectionProps) {
  const noResults = bloodBanks.length === 0 && donors.length === 0;

  if (noResults) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
        <Frown className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">No Results Found</h3>
        <p className="mt-2 text-sm text-muted-foreground">
          There are currently no available blood banks or donors for the blood group{" "}
          <span className="font-bold text-accent">{selectedBloodGroup}</span>.
        </p>
      </div>
    );
  }

  return (
    <Tabs defaultValue="blood-banks" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="blood-banks">
          Blood Banks
          <Badge variant="secondary" className="ml-2">
            {bloodBanks.length}
          </Badge>
        </TabsTrigger>
        <TabsTrigger value="donors">
          Donors
          <Badge variant="secondary" className="ml-2">
            {donors.length}
          </Badge>
        </TabsTrigger>
      </TabsList>
      <TabsContent value="blood-banks" className="mt-4">
        {bloodBanks.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {bloodBanks.map((bank) => (
              <BloodBankCard key={bank.id} bank={bank} selectedBloodGroup={selectedBloodGroup} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground p-8">No blood banks found for {selectedBloodGroup}.</p>
        )}
      </TabsContent>
      <TabsContent value="donors" className="mt-4">
        {donors.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {donors.map((donor) => (
              <DonorCard key={donor.id} donor={donor} />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground p-8">No individual donors found for {selectedBloodGroup}.</p>
        )}
      </TabsContent>
    </Tabs>
  );
}
