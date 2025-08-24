import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  Calendar, 
  Users, 
  MapPin, 
  DollarSign, 
  Plus, 
  Edit, 
  Trash2, 
  Eye,
  TrendingUp,
  Clock,
  CheckCircle,
  AlertCircle,
  Settings
} from "lucide-react";

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");

  // Mock data
  const dashboardStats = [
    {
      title: "Total Bookings",
      value: "1,234",
      change: "+12%",
      icon: Calendar,
      color: "text-field-green"
    },
    {
      title: "Active Fields",
      value: "50",
      change: "+2",
      icon: MapPin,
      color: "text-field-accent"
    },
    {
      title: "Total Users",
      value: "10,567",
      change: "+15%",
      icon: Users,
      color: "text-blue-600"
    },
    {
      title: "Revenue",
      value: "$45,678",
      change: "+18%",
      icon: DollarSign,
      color: "text-field-green"
    }
  ];

  const recentBookings = [
    {
      id: "GZ001",
      field: "Elite Football Arena",
      customer: "John Smith",
      date: "2024-08-25",
      time: "18:00-20:00",
      amount: "$160",
      status: "confirmed"
    },
    {
      id: "GZ002",
      field: "Indoor Sports Complex",
      customer: "Sarah Johnson",
      date: "2024-08-26",
      time: "16:00-17:30",
      amount: "$97.50",
      status: "pending"
    },
    {
      id: "GZ003",
      field: "Sunset Football Field",
      customer: "Mike Wilson",
      date: "2024-08-27",
      time: "19:00-21:00",
      amount: "$90",
      status: "confirmed"
    },
    {
      id: "GZ004",
      field: "Championship Field",
      customer: "Alex Brown",
      date: "2024-08-28",
      time: "20:00-22:00",
      amount: "$180",
      status: "completed"
    }
  ];

  const fields = [
    {
      id: 1,
      name: "Elite Football Arena",
      location: "Downtown Stadium",
      price: "$80/hour",
      status: "active",
      bookings: 45,
      rating: 4.9
    },
    {
      id: 2,
      name: "Indoor Sports Complex",
      location: "Sports District",
      price: "$65/hour",
      status: "active",
      bookings: 38,
      rating: 4.8
    },
    {
      id: 3,
      name: "Sunset Football Field",
      location: "Riverside Park",
      price: "$45/hour",
      status: "maintenance",
      bookings: 32,
      rating: 4.7
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-field-green text-field-white">Confirmed</Badge>;
      case "pending":
        return <Badge className="bg-field-accent text-field-white">Pending</Badge>;
      case "completed":
        return <Badge variant="secondary">Completed</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      case "active":
        return <Badge className="bg-field-green text-field-white">Active</Badge>;
      case "maintenance":
        return <Badge className="bg-field-accent text-field-white">Maintenance</Badge>;
      default:
        return <Badge variant="outline">Unknown</Badge>;
    }
  };

  return (
    <div className="min-h-screen py-8 bg-gradient-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-field-dark">Admin Dashboard</h1>
            <p className="text-xl text-muted-foreground">
              Manage fields, bookings, and monitor your business performance
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button variant="field">
              <Plus className="w-4 h-4 mr-2" />
              Add Field
            </Button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, index) => (
            <Card key={index} className="hover:shadow-card-custom transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-field-dark mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-field-green font-medium">
                  {stat.change} from last month
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main Content Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="fields">Fields</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Calendar className="w-5 h-5 mr-2 text-field-green" />
                    Recent Bookings
                  </CardTitle>
                  <CardDescription>Latest field reservations</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentBookings.slice(0, 4).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium text-field-dark">{booking.field}</p>
                          <p className="text-sm text-muted-foreground">
                            {booking.customer} • {booking.date} • {booking.time}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-field-dark">{booking.amount}</p>
                          {getStatusBadge(booking.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    View All Bookings
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-field-green" />
                    Quick Actions
                  </CardTitle>
                  <CardDescription>Common administrative tasks</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="field" className="w-full justify-start">
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Field
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Calendar className="w-4 h-4 mr-2" />
                    Manage Schedules
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="w-4 h-4 mr-2" />
                    View Customer Reports
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <DollarSign className="w-4 h-4 mr-2" />
                    Revenue Analytics
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="w-4 h-4 mr-2" />
                    System Settings
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Today's Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Clock className="w-5 h-5 mr-2 text-field-green" />
                  Today's Activity Summary
                </CardTitle>
                <CardDescription>Overview of today's field activity</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-field-green mb-2">24</div>
                    <p className="text-sm text-muted-foreground">Active Bookings</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-field-accent mb-2">8</div>
                    <p className="text-sm text-muted-foreground">Pending Approvals</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-field-green mb-2">$2,340</div>
                    <p className="text-sm text-muted-foreground">Today's Revenue</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">47</div>
                    <p className="text-sm text-muted-foreground">Fields Occupied</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-field-dark">Booking Management</h2>
              <div className="flex gap-3">
                <Input placeholder="Search bookings..." className="w-64" />
                <Button variant="outline">Filter</Button>
                <Button variant="field">Export</Button>
              </div>
            </div>

            <Card>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Booking ID</TableHead>
                      <TableHead>Field</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentBookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell className="font-medium">{booking.id}</TableCell>
                        <TableCell>{booking.field}</TableCell>
                        <TableCell>{booking.customer}</TableCell>
                        <TableCell>
                          {booking.date}<br />
                          <span className="text-sm text-muted-foreground">{booking.time}</span>
                        </TableCell>
                        <TableCell className="font-semibold">{booking.amount}</TableCell>
                        <TableCell>{getStatusBadge(booking.status)}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button variant="ghost" size="sm">
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Edit className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="sm">
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="fields" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-field-dark">Field Management</h2>
              <div className="flex gap-3">
                <Input placeholder="Search fields..." className="w-64" />
                <Button variant="outline">Filter</Button>
                <Button variant="field">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Field
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {fields.map((field) => (
                <Card key={field.id} className="hover:shadow-card-custom transition-shadow">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-xl text-field-dark">{field.name}</CardTitle>
                        <CardDescription className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          {field.location}
                        </CardDescription>
                      </div>
                      {getStatusBadge(field.status)}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Price:</span>
                        <span className="font-semibold text-field-dark">{field.price}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bookings:</span>
                        <span className="font-semibold text-field-dark">{field.bookings} this month</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Rating:</span>
                        <span className="font-semibold text-field-dark">★ {field.rating}</span>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Eye className="w-4 h-4 mr-1" />
                          View
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-12 h-12 text-muted-foreground" />
              </div>
              <h3 className="text-2xl font-semibold text-field-dark mb-2">Analytics Coming Soon</h3>
              <p className="text-muted-foreground mb-4">
                Detailed analytics and reporting features are under development
              </p>
              <Button variant="outline">
                Request Early Access
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;