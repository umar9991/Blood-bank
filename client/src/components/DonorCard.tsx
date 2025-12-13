import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BloodGroupIcon } from "./BloodGroupIcon";
import { Phone, MapPin, Clock, Eye, EyeOff } from "lucide-react";
import type { Donor, BloodGroup } from "@shared/schema";

interface DonorCardProps {
  donor: Donor;
  onRequestBlood?: (donor: Donor) => void;
}

function formatDaysAgo(dateString: string | null): string {
  if (!dateString) return "No record";
  const date = new Date(dateString);
  const now = new Date();
  const diffTime = Math.abs(now.getTime() - date.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  return `${diffDays} days ago`;
}

function maskDonorId(id: string): string {
  if (id.length <= 4) return id;
  return `${id.slice(0, 2)}${"*".repeat(id.length - 4)}${id.slice(-2)}`;
}

function maskPhone(phone: string): string {
  if (phone.length <= 4) return phone;
  return `${"*".repeat(phone.length - 4)}${phone.slice(-4)}`;
}

export function DonorCard({ donor, onRequestBlood }: DonorCardProps) {
  const [showPhone, setShowPhone] = useState(false);

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow" data-testid={`card-donor-${donor.id}`}>
      <div className="flex flex-col items-center text-center">
        <BloodGroupIcon
          bloodGroup={donor.bloodGroup as BloodGroup}
          size="lg"
        />

        <div className="mt-4 space-y-2 w-full">
          <div className="flex items-center justify-center gap-2">
            <Badge variant="outline" className="font-mono" data-testid={`text-donor-id-${donor.id}`}>
              {maskDonorId(donor.donorId)}
            </Badge>
            <Badge
              variant={donor.isAvailable ? "default" : "secondary"}
              data-testid={`badge-availability-${donor.id}`}
            >
              {donor.isAvailable ? "Available" : "Unavailable"}
            </Badge>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 flex-shrink-0" />
            <span data-testid={`text-donor-city-${donor.id}`}>{donor.city}</span>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <Clock className="h-4 w-4 flex-shrink-0" />
            <span data-testid={`text-last-donation-${donor.id}`}>
              Last donated: {formatDaysAgo(donor.lastDonationDate)}
            </span>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm">
            <Phone className="h-4 w-4 flex-shrink-0 text-muted-foreground" />
            <span className="font-mono" data-testid={`text-donor-phone-${donor.id}`}>
              {showPhone ? donor.phone : maskPhone(donor.phone)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={() => setShowPhone(!showPhone)}
              data-testid={`button-toggle-phone-${donor.id}`}
            >
              {showPhone ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
            </Button>
          </div>
        </div>

        <div className="mt-4 w-full flex gap-2">
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => setShowPhone(true)}
            data-testid={`button-contact-${donor.id}`}
          >
            <Phone className="h-4 w-4 mr-2" />
            Contact
          </Button>
          <Button
            className="flex-1"
            onClick={() => onRequestBlood?.(donor)}
            disabled={!donor.isAvailable}
            data-testid={`button-request-blood-${donor.id}`}
          >
            Request Blood
          </Button>
        </div>
      </div>
    </Card>
  );
}

export function DonorCardSkeleton() {
  return (
    <Card className="p-6">
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-muted animate-pulse" />
        <div className="mt-4 space-y-3 w-full">
          <div className="flex justify-center gap-2">
            <div className="h-5 w-20 bg-muted rounded animate-pulse" />
            <div className="h-5 w-16 bg-muted rounded animate-pulse" />
          </div>
          <div className="h-4 w-24 mx-auto bg-muted rounded animate-pulse" />
          <div className="h-4 w-32 mx-auto bg-muted rounded animate-pulse" />
          <div className="h-4 w-28 mx-auto bg-muted rounded animate-pulse" />
        </div>
        <div className="mt-4 w-full flex gap-2">
          <div className="flex-1 h-9 bg-muted rounded animate-pulse" />
          <div className="flex-1 h-9 bg-muted rounded animate-pulse" />
        </div>
      </div>
    </Card>
  );
}
