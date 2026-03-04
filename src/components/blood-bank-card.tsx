import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { BloodBank } from "@/lib/types";
import { MapPin, Phone, Droplet } from "lucide-react";

interface BloodBankCardProps {
  bank: BloodBank;
  selectedBloodGroup: string;
}

export default function BloodBankCard({ bank, selectedBloodGroup }: BloodBankCardProps) {
  const unitsAvailable = bank.inventory[selectedBloodGroup as keyof typeof bank.inventory] || 0;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-primary">{bank.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex items-center text-sm text-muted-foreground">
          <MapPin className="mr-2 h-4 w-4 flex-shrink-0" />
          <span>{bank.location}</span>
        </div>
        <div className="flex items-center text-sm font-semibold text-accent">
          <Droplet className="mr-2 h-4 w-4 flex-shrink-0" />
          <span>
            {unitsAvailable} {unitsAvailable === 1 ? 'Unit' : 'Units'} of {selectedBloodGroup} available
          </span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full bg-primary hover:bg-primary/90">
          <a href={`tel:${bank.contact}`}>
            <Phone className="mr-2 h-4 w-4" />
            Contact Now
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
