import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BloodGroupIcon } from "@/components/BloodGroupIcon";
import { useToast } from "@/hooks/use-toast";
import { queryClient } from "@/lib/queryClient";
import { Users, Activity, AlertTriangle, TrendingUp, Trash2, Search, Download, RefreshCw, LogOut, Lock } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";
import type { Donor, BloodRequest, DashboardStats, BloodGroup } from "@shared/schema";

const COLORS = ["#DC2626", "#EF4444", "#F87171", "#FCA5A5", "#991B1B", "#7F1D1D", "#B91C1C", "#450A0A"];

function getAuthToken(): string | null {
  return localStorage.getItem("adminToken");
}

function setAuthToken(token: string): void {
  localStorage.setItem("adminToken", token);
}

function removeAuthToken(): void {
  localStorage.removeItem("adminToken");
}

async function authApiRequest(method: string, url: string, body?: object): Promise<Response> {
  const token = getAuthToken();
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  return res;
}

function LoginForm({ onSuccess }: { onSuccess: () => void }) {
  const { toast } = useToast();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Authentication failed");
      }

      const data = await res.json();
      setAuthToken(data.token);
      toast({ title: "Login successful" });
      onSuccess();
    } catch (error) {
      toast({
        title: "Login failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md p-8">
        <div className="text-center mb-8">
          <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
            <Lock className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-heading text-2xl font-bold" data-testid="text-login-title">
            Admin Login
          </h1>
          <p className="text-muted-foreground text-sm mt-2">
            Sign in to access the dashboard
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username">Username</Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter your username"
              required
              data-testid="input-username"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              data-testid="input-password"
            />
          </div>

          <Button type="submit" className="w-full" disabled={isLoading} data-testid="button-login">
            {isLoading ? "Please wait..." : "Sign In"}
          </Button>
        </form>
      </Card>
    </div>
  );
}

function AdminDashboard({ onLogout }: { onLogout: () => void }) {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [donorToDelete, setDonorToDelete] = useState<Donor | null>(null);

  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/admin/stats"],
    queryFn: async () => {
      const res = await authApiRequest("GET", "/api/admin/stats");
      if (!res.ok) {
        if (res.status === 401) onLogout();
        throw new Error("Failed to fetch stats");
      }
      return res.json();
    },
  });

  const { data: donors, isLoading: donorsLoading } = useQuery<Donor[]>({
    queryKey: ["/api/donors"],
  });

  const { data: requests, isLoading: requestsLoading } = useQuery<BloodRequest[]>({
    queryKey: ["/api/requests"],
  });

  const deleteMutation = useMutation({
    mutationFn: async (donorId: number) => {
      const res = await authApiRequest("DELETE", `/api/donors/${donorId}`);
      if (!res.ok) {
        if (res.status === 401) onLogout();
        throw new Error("Failed to delete donor");
      }
    },
    onSuccess: () => {
      toast({ title: "Donor deleted successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/donors"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      setDeleteDialogOpen(false);
      setDonorToDelete(null);
    },
    onError: (error: Error) => {
      toast({ title: "Failed to delete donor", description: error.message, variant: "destructive" });
    },
  });

  const updateRequestMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number; status: string }) => {
      const res = await authApiRequest("PATCH", `/api/requests/${id}`, { status });
      if (!res.ok) {
        if (res.status === 401) onLogout();
        throw new Error("Failed to update request");
      }
    },
    onSuccess: () => {
      toast({ title: "Request updated successfully" });
      queryClient.invalidateQueries({ queryKey: ["/api/requests"] });
      queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
    },
    onError: (error: Error) => {
      toast({ title: "Failed to update request", description: error.message, variant: "destructive" });
    },
  });

  const filteredDonors = donors?.filter(
    (donor) =>
      donor.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.donorId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      donor.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pieChartData = stats?.bloodGroupStats?.map((stat) => ({
    name: stat.bloodGroup,
    value: stat.count,
  })) || [];

  const barChartData = stats?.bloodGroupStats?.map((stat) => ({
    bloodGroup: stat.bloodGroup,
    total: stat.count,
    available: stat.available,
  })) || [];

  const statCards = [
    { label: "Total Donors", value: stats?.totalDonors ?? 0, icon: Users, color: "text-blue-600" },
    { label: "Active Donors", value: stats?.activeDonors ?? 0, icon: TrendingUp, color: "text-green-600" },
    { label: "Pending Requests", value: stats?.pendingRequests ?? 0, icon: Activity, color: "text-amber-600" },
    { label: "Emergency Cases", value: stats?.emergencyRequests ?? 0, icon: AlertTriangle, color: "text-red-600" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="bg-card border-b py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground" data-testid="text-admin-title">
                Admin Dashboard
              </h1>
              <p className="text-muted-foreground text-sm">Manage donors, requests, and view analytics</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => queryClient.invalidateQueries()} data-testid="button-refresh">
                <RefreshCw className="h-4 w-4 mr-1" />
                Refresh
              </Button>
              <Button variant="outline" size="sm" data-testid="button-export">
                <Download className="h-4 w-4 mr-1" />
                Export
              </Button>
              <Button variant="outline" size="sm" onClick={onLogout} data-testid="button-logout">
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {statCards.map((stat, index) => (
            <Card key={stat.label} className="p-4" data-testid={`card-stat-${index}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold" data-testid={`text-stat-value-${index}`}>
                    {statsLoading ? "-" : stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          <Card className="p-6" data-testid="card-pie-chart">
            <h3 className="font-heading font-semibold mb-4">Blood Group Distribution</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {pieChartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>

          <Card className="p-6" data-testid="card-bar-chart">
            <h3 className="font-heading font-semibold mb-4">Donors by Blood Group</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barChartData}>
                  <XAxis dataKey="bloodGroup" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="total" name="Total" fill="#DC2626" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="available" name="Available" fill="#059669" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        <Tabs defaultValue="donors" className="space-y-6">
          <TabsList data-testid="tabs-admin">
            <TabsTrigger value="donors" data-testid="tab-donors">Donors</TabsTrigger>
            <TabsTrigger value="requests" data-testid="tab-requests">Requests</TabsTrigger>
          </TabsList>

          <TabsContent value="donors">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
                <h3 className="font-heading font-semibold text-lg">Registered Donors</h3>
                <div className="relative w-64">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search donors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                    data-testid="input-search-donors"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <Table data-testid="table-donors">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Donor ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Blood Group</TableHead>
                      <TableHead>City</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {donorsLoading ? (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          Loading donors...
                        </TableCell>
                      </TableRow>
                    ) : filteredDonors && filteredDonors.length > 0 ? (
                      filteredDonors.map((donor) => (
                        <TableRow key={donor.id} data-testid={`row-donor-${donor.id}`}>
                          <TableCell className="font-mono text-sm">{donor.donorId}</TableCell>
                          <TableCell>{donor.fullName}</TableCell>
                          <TableCell>
                            <BloodGroupIcon bloodGroup={donor.bloodGroup as BloodGroup} size="sm" />
                          </TableCell>
                          <TableCell>{donor.city}</TableCell>
                          <TableCell>
                            <Badge variant={donor.isAvailable ? "default" : "secondary"}>
                              {donor.isAvailable ? "Available" : "Unavailable"}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => {
                                setDonorToDelete(donor);
                                setDeleteDialogOpen(true);
                              }}
                              data-testid={`button-delete-donor-${donor.id}`}
                            >
                              <Trash2 className="h-4 w-4 text-destructive" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                          No donors found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="requests">
            <Card className="p-6">
              <h3 className="font-heading font-semibold text-lg mb-6">Blood Requests</h3>

              <div className="overflow-x-auto">
                <Table data-testid="table-requests">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Request ID</TableHead>
                      <TableHead>Blood Group</TableHead>
                      <TableHead>Units</TableHead>
                      <TableHead>Hospital</TableHead>
                      <TableHead>Urgency</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {requestsLoading ? (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                          Loading requests...
                        </TableCell>
                      </TableRow>
                    ) : requests && requests.length > 0 ? (
                      requests.map((request) => (
                        <TableRow key={request.id} data-testid={`row-request-${request.id}`}>
                          <TableCell className="font-mono text-sm">{request.requestId}</TableCell>
                          <TableCell>
                            <BloodGroupIcon bloodGroup={request.bloodGroup as BloodGroup} size="sm" />
                          </TableCell>
                          <TableCell>{request.unitsNeeded}</TableCell>
                          <TableCell>{request.hospitalName}</TableCell>
                          <TableCell>
                            <Badge
                              variant={request.urgency === "critical" ? "destructive" : request.urgency === "urgent" ? "default" : "secondary"}
                            >
                              {request.urgency}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge variant={request.status === "fulfilled" ? "default" : request.status === "pending" ? "secondary" : "outline"}>
                              {request.status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Select
                              value={request.status}
                              onValueChange={(value) => updateRequestMutation.mutate({ id: request.id, status: value })}
                            >
                              <SelectTrigger className="w-[120px]" data-testid={`select-status-${request.id}`}>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="pending">Pending</SelectItem>
                                <SelectItem value="in_progress">In Progress</SelectItem>
                                <SelectItem value="fulfilled">Fulfilled</SelectItem>
                                <SelectItem value="cancelled">Cancelled</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      ))
                    ) : (
                      <TableRow>
                        <TableCell colSpan={7} className="text-center py-8 text-muted-foreground">
                          No requests found
                        </TableCell>
                      </TableRow>
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Donor</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete donor {donorToDelete?.donorId}? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)} data-testid="button-cancel-delete">
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => donorToDelete && deleteMutation.mutate(donorToDelete.id)}
              disabled={deleteMutation.isPending}
              data-testid="button-confirm-delete"
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();
      if (!token) {
        setIsCheckingAuth(false);
        return;
      }

      try {
        const res = await authApiRequest("GET", "/api/admin/verify");
        if (res.ok) {
          setIsAuthenticated(true);
        } else {
          removeAuthToken();
        }
      } catch {
        removeAuthToken();
      }
      setIsCheckingAuth(false);
    };

    checkAuth();
  }, []);

  const handleLogout = () => {
    removeAuthToken();
    setIsAuthenticated(false);
    queryClient.clear();
  };

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginForm onSuccess={() => setIsAuthenticated(true)} />;
  }

  return <AdminDashboard onLogout={handleLogout} />;
}
