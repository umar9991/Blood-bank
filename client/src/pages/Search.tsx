import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { DonorCard, DonorCardSkeleton } from "@/components/DonorCard";
import { SearchFilters } from "@/components/SearchFilters";
import { Search as SearchIcon, Filter, Users, AlertCircle } from "lucide-react";
import type { Donor, DonorSearchFilters } from "@shared/schema";

export default function Search() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<DonorSearchFilters>({
    bloodGroups: [],
    city: undefined,
    isAvailable: true,
    isEmergencyOnly: false,
  });
  const [appliedFilters, setAppliedFilters] = useState<DonorSearchFilters>(filters);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const queryParams = new URLSearchParams();
  if (appliedFilters.bloodGroups?.length) {
    queryParams.set("bloodGroups", appliedFilters.bloodGroups.join(","));
  }
  if (appliedFilters.city) {
    queryParams.set("city", appliedFilters.city);
  }
  if (appliedFilters.isAvailable !== undefined) {
    queryParams.set("isAvailable", String(appliedFilters.isAvailable));
  }
  if (appliedFilters.isEmergencyOnly) {
    queryParams.set("isEmergencyOnly", "true");
  }
  if (searchQuery) {
    queryParams.set("search", searchQuery);
  }

  const { data: donors, isLoading, error } = useQuery<Donor[]>({
    queryKey: ["/api/donors/search", queryParams.toString()],
  });

  const handleApplyFilters = () => {
    setAppliedFilters(filters);
    setIsFilterSheetOpen(false);
  };

  const handleResetFilters = () => {
    const defaultFilters: DonorSearchFilters = {
      bloodGroups: [],
      city: undefined,
      isAvailable: true,
      isEmergencyOnly: false,
    };
    setFilters(defaultFilters);
    setAppliedFilters(defaultFilters);
  };

  const activeFilterCount = [
    (appliedFilters.bloodGroups?.length ?? 0) > 0,
    !!appliedFilters.city,
    appliedFilters.isEmergencyOnly,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-6">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2" data-testid="text-search-title">
              Find Blood Donors
            </h1>
            <p className="text-muted-foreground">
              Search for available donors by blood group, location, and availability
            </p>
          </div>

          <div className="max-w-2xl mx-auto flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search by name or city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
            <Sheet open={isFilterSheetOpen} onOpenChange={setIsFilterSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="gap-2 lg:hidden" data-testid="button-mobile-filters">
                  <Filter className="h-4 w-4" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {activeFilterCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[360px]">
                <SheetHeader>
                  <SheetTitle>Search Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <SearchFilters
                    filters={filters}
                    onFiltersChange={setFilters}
                    onApply={handleApplyFilters}
                    onReset={handleResetFilters}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-[280px] flex-shrink-0">
            <div className="sticky top-24">
              <SearchFilters
                filters={filters}
                onFiltersChange={setFilters}
                onApply={handleApplyFilters}
                onReset={handleResetFilters}
              />
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-muted-foreground" />
                <span className="text-muted-foreground" data-testid="text-results-count">
                  {isLoading ? "Loading..." : `${donors?.length ?? 0} donors found`}
                </span>
              </div>
            </div>

            {isLoading ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6" data-testid="grid-donors-loading">
                {Array.from({ length: 6 }).map((_, i) => (
                  <DonorCardSkeleton key={i} />
                ))}
              </div>
            ) : error ? (
              <Card className="p-8 text-center" data-testid="card-error">
                <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-lg mb-2">Error Loading Donors</h3>
                <p className="text-muted-foreground">
                  Something went wrong. Please try again later.
                </p>
              </Card>
            ) : donors && donors.length > 0 ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6" data-testid="grid-donors">
                {donors.map((donor) => (
                  <DonorCard key={donor.id} donor={donor} />
                ))}
              </div>
            ) : (
              <Card className="p-8 text-center" data-testid="card-no-results">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-heading font-semibold text-lg mb-2">No Donors Found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search filters or check back later.
                </p>
                <Button variant="outline" onClick={handleResetFilters} data-testid="button-clear-filters">
                  Clear All Filters
                </Button>
              </Card>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
