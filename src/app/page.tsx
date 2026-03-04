"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/navbar";
import HeroSection from "@/components/hero-section";
import SearchBar from "@/components/search-bar";
import ResultsSection from "@/components/results-section";
import Footer from "@/components/footer";
import { bloodBanks as allBloodBanks } from "@/lib/data/blood-banks";
import { donors as allDonors } from "@/lib/data/donors";
import type { BloodBank, Donor } from "@/lib/types";

export default function Home() {
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string | null>(null);

  const handleSearch = (bloodGroup: string) => {
    setSelectedBloodGroup(bloodGroup);
  };

  const filteredData = useMemo(() => {
    if (!selectedBloodGroup) {
      return { bloodBanks: [], donors: [] };
    }

    const filteredBloodBanks = allBloodBanks.filter(
      (bank) => (bank.inventory[selectedBloodGroup as keyof typeof bank.inventory] || 0) > 0
    );

    const filteredDonors = allDonors.filter(
      (donor) => donor.bloodGroup === selectedBloodGroup
    );

    return { bloodBanks: filteredBloodBanks, donors: filteredDonors };
  }, [selectedBloodGroup]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <div className="container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <SearchBar onSearch={handleSearch} selectedBloodGroup={selectedBloodGroup} />
          {selectedBloodGroup && (
            <ResultsSection
              bloodBanks={filteredData.bloodBanks}
              donors={filteredData.donors}
              selectedBloodGroup={selectedBloodGroup}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
