import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Filter, RotateCcw, AlertTriangle } from "lucide-react";
import { bloodGroups, cities, type BloodGroup, type DonorSearchFilters } from "@shared/schema";

interface SearchFiltersProps {
  filters: DonorSearchFilters;
  onFiltersChange: (filters: DonorSearchFilters) => void;
  onApply: () => void;
  onReset: () => void;
}

export function SearchFilters({ filters, onFiltersChange, onApply, onReset }: SearchFiltersProps) {
  const handleBloodGroupToggle = (group: BloodGroup) => {
    const currentGroups = filters.bloodGroups || [];
    const newGroups = currentGroups.includes(group)
      ? currentGroups.filter((g) => g !== group)
      : [...currentGroups, group];
    onFiltersChange({ ...filters, bloodGroups: newGroups });
  };

  return (
    <Card className="p-6" data-testid="card-search-filters">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-primary" />
          <h2 className="font-heading font-semibold text-lg">Filters</h2>
        </div>
        <Button variant="ghost" size="sm" onClick={onReset} data-testid="button-reset-filters">
          <RotateCcw className="h-4 w-4 mr-1" />
          Reset
        </Button>
      </div>

      <Accordion type="multiple" defaultValue={["blood-group", "city", "availability"]} className="space-y-2">
        <AccordionItem value="blood-group" className="border-none">
          <AccordionTrigger className="py-3 font-medium" data-testid="accordion-blood-group">
            Blood Group
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <div className="grid grid-cols-2 gap-2">
              {bloodGroups.map((group) => (
                <div key={group} className="flex items-center space-x-2">
                  <Checkbox
                    id={`blood-${group}`}
                    checked={filters.bloodGroups?.includes(group)}
                    onCheckedChange={() => handleBloodGroupToggle(group)}
                    data-testid={`checkbox-blood-${group.replace("+", "pos").replace("-", "neg")}`}
                  />
                  <Label
                    htmlFor={`blood-${group}`}
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                  >
                    {group}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="city" className="border-none">
          <AccordionTrigger className="py-3 font-medium" data-testid="accordion-city">
            City
          </AccordionTrigger>
          <AccordionContent className="pt-2">
            <Select
              value={filters.city || "all"}
              onValueChange={(value) =>
                onFiltersChange({ ...filters, city: value === "all" ? undefined : value })
              }
            >
              <SelectTrigger data-testid="select-city">
                <SelectValue placeholder="Select city" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cities</SelectItem>
                {cities.map((city) => (
                  <SelectItem key={city} value={city}>
                    {city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="availability" className="border-none">
          <AccordionTrigger className="py-3 font-medium" data-testid="accordion-availability">
            Availability
          </AccordionTrigger>
          <AccordionContent className="pt-2 space-y-4">
            <div className="flex items-center justify-between">
              <Label htmlFor="available-only" className="text-sm cursor-pointer">
                Available donors only
              </Label>
              <Switch
                id="available-only"
                checked={filters.isAvailable ?? true}
                onCheckedChange={(checked) =>
                  onFiltersChange({ ...filters, isAvailable: checked })
                }
                data-testid="switch-available-only"
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="emergency-only" className="text-sm cursor-pointer flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-primary" />
                Emergency donors
              </Label>
              <Switch
                id="emergency-only"
                checked={filters.isEmergencyOnly ?? false}
                onCheckedChange={(checked) =>
                  onFiltersChange({ ...filters, isEmergencyOnly: checked })
                }
                data-testid="switch-emergency-only"
              />
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <Button className="w-full mt-6" onClick={onApply} data-testid="button-apply-filters">
        Apply Filters
      </Button>
    </Card>
  );
}
