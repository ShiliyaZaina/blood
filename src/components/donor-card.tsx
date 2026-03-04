import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import type { Donor } from "@/lib/types";
import { MapPin, Phone, Droplet, CalendarDays } from "lucide-react";
import { cn } from "@/lib/utils";
import { format } from "date-fns";

interface DonorCardProps {
  donor: Donor;
}

export default function DonorCard({ donor }: DonorCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-bold text-primary">{donor.name}</CardTitle>
          <div className="flex items-center space-x-2">
            <div
              className={cn(
                "h-3 w-3 rounded-full",
                donor.isAvailable ? "bg-green-500 animate-pulse-green" : "bg-red-500"
              )}
              title={donor.isAvailable ? "Available Now" : "Currently Unavailable"}
            />
            <span className="text-sm font-medium text-muted-foreground">
              {donor.isAvailable ? "Available" : "Unavailable"}
            </span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex items-center text-sm text-muted-foreground">
          <MapPin className="mr-2 h-4 w-4 flex-shrink-0" />
          <span>{donor.location}</span>
        </div>
        <div className="flex items-center text-sm font-semibold text-accent">
          <Droplet className="mr-2 h-4 w-4 flex-shrink-0" />
          <span>Blood Group: {donor.bloodGroup}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground">
          <CalendarDays className="mr-2 h-4 w-4 flex-shrink-0" />
          <span>Last Donated: {format(new Date(donor.lastDonationDate), "dd MMM yyyy")}</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full bg-primary hover:bg-primary/90" disabled={!donor.isAvailable}>
          <a href={`tel:${donor.contact}`}>
            <Phone className="mr-2 h-4 w-4" />
            Contact Now
          </a>
        </Button>
      </CardFooter>
    </Card>
  );
}
