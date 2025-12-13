import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { BloodGroupIcon } from "@/components/BloodGroupIcon";
import { DonorCard } from "@/components/DonorCard";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { AlertTriangle, Phone, Building2, User, Loader2, CheckCircle2, Clock } from "lucide-react";
import { insertBloodRequestSchema, bloodGroups, type InsertBloodRequest, type BloodGroup, type Donor } from "@shared/schema";

export default function Emergency() {
  const { toast } = useToast();
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<BloodGroup | null>(null);

  const form = useForm<InsertBloodRequest>({
    resolver: zodResolver(insertBloodRequestSchema),
    defaultValues: {
      bloodGroup: undefined,
      unitsNeeded: 1,
      hospitalName: "",
      contactName: "",
      contactPhone: "",
      urgency: "urgent",
      notes: "",
    },
  });

  const { data: nearbyDonors } = useQuery<Donor[]>({
    queryKey: ["/api/donors/search", `bloodGroups=${selectedBloodGroup}&isAvailable=true&isEmergencyOnly=true`],
    enabled: !!selectedBloodGroup,
  });

  const emergencyMutation = useMutation({
    mutationFn: async (data: InsertBloodRequest) => {
      const response = await apiRequest("POST", "/api/requests", { ...data, urgency: "critical" });
      return response.json();
    },
    onSuccess: () => {
      setShowSuccessModal(true);
      form.reset();
      setSelectedBloodGroup(null);
      queryClient.invalidateQueries({ queryKey: ["/api/requests"] });
    },
    onError: (error: Error) => {
      toast({
        title: "Request Failed",
        description: error.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertBloodRequest) => {
    emergencyMutation.mutate(data);
  };

  const watchedBloodGroup = form.watch("bloodGroup") as BloodGroup | undefined;

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-br from-red-600 to-red-700 text-white py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-4 animate-pulse-emergency">
              <AlertTriangle className="h-8 w-8" />
            </div>
            <h1 className="font-heading text-3xl md:text-4xl font-bold mb-2" data-testid="text-emergency-title">
              Emergency Blood Request
            </h1>
            <p className="text-white/80 max-w-md mx-auto">
              Need blood urgently? Submit your request and we'll connect you with nearby donors immediately.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          <Card className="p-6 md:p-8 shadow-2xl border-2 border-red-100 dark:border-red-900/30">
            <div className="flex items-center gap-2 mb-6 pb-4 border-b">
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm text-muted-foreground">
                Average response time: <span className="font-semibold text-foreground">15 minutes</span>
              </span>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="bloodGroup"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-base font-semibold">Required Blood Group</FormLabel>
                      <FormControl>
                        <div className="grid grid-cols-4 gap-3 pt-2">
                          {bloodGroups.map((group) => (
                            <BloodGroupIcon
                              key={group}
                              bloodGroup={group}
                              size="md"
                              selected={watchedBloodGroup === group}
                              onClick={() => {
                                field.onChange(group);
                                setSelectedBloodGroup(group);
                              }}
                            />
                          ))}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="unitsNeeded"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Units Needed</FormLabel>
                        <Select
                          onValueChange={(v) => field.onChange(parseInt(v))}
                          value={String(field.value)}
                        >
                          <FormControl>
                            <SelectTrigger data-testid="select-units">
                              <SelectValue placeholder="Select units" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                              <SelectItem key={n} value={String(n)}>
                                {n} {n === 1 ? "unit" : "units"}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="hospitalName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Building2 className="h-4 w-4" />
                          Hospital Name
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="City General Hospital" {...field} data-testid="input-hospital" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="contactName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <User className="h-4 w-4" />
                          Contact Person
                        </FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" {...field} data-testid="input-contact-name" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="contactPhone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Phone className="h-4 w-4" />
                          Contact Phone
                        </FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="+1 (555) 000-0000" {...field} data-testid="input-contact-phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="notes"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Additional Notes (Optional)</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Any additional information..."
                          className="resize-none"
                          {...field}
                          data-testid="textarea-notes"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  size="lg"
                  className="w-full text-lg py-6 animate-pulse-emergency"
                  disabled={emergencyMutation.isPending}
                  data-testid="button-submit-emergency"
                >
                  {emergencyMutation.isPending ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Sending Request...
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="h-5 w-5 mr-2" />
                      SEND URGENT REQUEST
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </Card>

          {selectedBloodGroup && nearbyDonors && nearbyDonors.length > 0 && (
            <div className="mt-8">
              <h2 className="font-heading text-xl font-semibold mb-4" data-testid="text-nearby-donors-title">
                Nearby Emergency Donors ({nearbyDonors.length})
              </h2>
              <div className="grid md:grid-cols-2 gap-4">
                {nearbyDonors.slice(0, 4).map((donor) => (
                  <DonorCard key={donor.id} donor={donor} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <DialogTitle className="text-center text-xl" data-testid="text-emergency-success-title">
              Request Submitted!
            </DialogTitle>
            <DialogDescription className="text-center">
              Your emergency blood request has been sent. Nearby donors are being notified and will contact you shortly.
            </DialogDescription>
          </DialogHeader>
          <div className="bg-card rounded-lg border p-4 text-center">
            <p className="text-sm text-muted-foreground">Expected response time</p>
            <p className="font-heading text-2xl font-bold text-primary">15-30 minutes</p>
          </div>
          <Button onClick={() => setShowSuccessModal(false)} className="w-full" data-testid="button-close-emergency-success">
            Done
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
