"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

interface SearchBarProps {
  onSearch: (bloodGroup: string) => void;
  selectedBloodGroup: string | null;
}

export default function SearchBar({ onSearch, selectedBloodGroup }: SearchBarProps) {
  return (
    <div className="mb-8 rounded-lg border bg-card p-4 shadow-sm">
      <h2 className="mb-4 text-center text-xl font-semibold text-primary">
        Search for a Blood Group
      </h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-8">
        {bloodGroups.map((group) => (
          <Button
            key={group}
            variant={selectedBloodGroup === group ? "default" : "outline"}
            className={cn(
              "text-lg font-bold",
              selectedBloodGroup === group 
                ? "bg-accent text-accent-foreground hover:bg-accent/90" 
                : "border-primary/50 text-primary hover:bg-primary/10"
            )}
            onClick={() => onSearch(group)}
          >
            {group}
          </Button>
        ))}
      </div>
    </div>
  );
}
