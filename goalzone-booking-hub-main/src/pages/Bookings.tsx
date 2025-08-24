import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Calendar, Clock, MapPin, Users, CreditCard, CheckCircle, X, Edit } from "lucide-react";
import field1 from "@/assets/field-1.jpg";
import field2 from "@/assets/field-2.jpg";
import field3 from "@/assets/field-3.jpg";

const Bookings = () => {
  const [activeTab, setActiveTab] = useState("upcoming");

  const upcomingBookings = [
    {
      id: 1,
      fieldName: "Elite Football Arena",
      location: "Downtown Stadium",
      date: "2024-08-25",
      time: "18:00 - 20:00",
      duration: "2 hours",
      price: "$160",
      players: 12,
      status: "confirmed",
      image: field1,
      bookingRef: "GZ001",
    },
    {
      id: 2,
      fieldName: "Indoor Sports Complex",
      location: "Sports District",
      date: "2024-08-28",
      time: "16:00 - 17:30",
      duration: "1.5 hours",
      price: "$97.50",
      players: 8,
      status: "confirmed",
      image: field2,
      bookingRef: "GZ002",
    }
  ];

  const pastBookings = [
    {
      id: 3,
      fieldName: "Sunset Football Field",
      location: "Riverside Park",
      date: "2024-08-20",
      time: "19:00 - 21:00",
      duration: "2 hours",
      price: "$90",
      players: 10,
      status: "completed",
      image: field3,
      bookingRef: "GZ003",
      rating: 4.8,
    },
    {
      id: 4,
      fieldName: "Championship Field",
      location: "Downtown Stadium",
      date: "2024-08-15",
      time: "20:00 - 22:00",
      duration: "2 hours",
      price: "$180",
      players: 14,
      status: "completed",
      image: field1,
      bookingRef: "GZ004",
      rating: 4.9,
    }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "confirmed":
        return <Badge className="bg-field-green text-field-white">Confirmed</Badge>;
      case "completed":
        return <Badge variant="secondary">Completed</Badge>;
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>;
      default:
        return <Badge variant="outline">Pending</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-field-dark mb-4">
            My Bookings
          </h1>
          <p className="text-xl text-muted-foreground">
            Manage your football field reservations and booking history
          </p>
        </div>

        {/* Booking Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold text-field-green">
                {upcomingBookings.length}
              </CardTitle>
              <CardDescription>Upcoming Bookings</CardDescription>
            </CardHeader>
          </Card>
          <Card className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold text-field-dark">
                {pastBookings.length}
              </CardTitle>
              <CardDescription>Completed Games</CardDescription>
            </CardHeader>
          </Card>
          <Card className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold text-field-accent">
                $527.50
              </CardTitle>
              <CardDescription>Total Spent</CardDescription>
            </CardHeader>
          </Card>
          <Card className="text-center">
            <CardHeader className="pb-2">
              <CardTitle className="text-2xl font-bold text-field-green">
                4.85★
              </CardTitle>
              <CardDescription>Average Rating</CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Bookings Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="upcoming" className="text-lg">
              Upcoming Bookings ({upcomingBookings.length})
            </TabsTrigger>
            <TabsTrigger value="history" className="text-lg">
              Booking History ({pastBookings.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="upcoming" className="space-y-6">
            {upcomingBookings.length === 0 ? (
              <Card className="text-center py-12">
                <CardContent>
                  <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold text-field-dark mb-2">No upcoming bookings</h3>
                  <p className="text-muted-foreground mb-4">
                    Ready to book your next game?
                  </p>
                  <Button variant="hero">
                    Browse Fields
                  </Button>
                </CardContent>
              </Card>
            ) : (
              upcomingBookings.map((booking) => (
                <Card key={booking.id} className="overflow-hidden hover:shadow-card-custom transition-shadow">
                  <div className="flex flex-col lg:flex-row">
                    <div className="lg:w-1/3">
                      <img 
                        src={booking.image} 
                        alt={booking.fieldName}
                        className="w-full h-48 lg:h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold text-field-dark mb-2">
                            {booking.fieldName}
                          </h3>
                          <div className="flex items-center text-muted-foreground mb-2">
                            <MapPin className="w-4 h-4 mr-2" />
                            {booking.location}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Booking Reference: {booking.bookingRef}
                          </div>
                        </div>
                        {getStatusBadge(booking.status)}
                      </div>

                      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                        <div className="flex items-center">
                          <Calendar className="w-5 h-5 text-field-green mr-2" />
                          <div>
                            <div className="font-semibold text-field-dark">
                              {formatDate(booking.date)}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center">
                          <Clock className="w-5 h-5 text-field-green mr-2" />
                          <div>
                            <div className="font-semibold text-field-dark">
                              {booking.time}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {booking.duration}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center">
                          <Users className="w-5 h-5 text-field-green mr-2" />
                          <div>
                            <div className="font-semibold text-field-dark">
                              {booking.players} Players
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex items-center">
                          <CreditCard className="w-5 h-5 text-field-green mr-2" />
                          <div>
                            <div className="font-semibold text-field-dark">
                              {booking.price}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              Paid
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Modify
                        </Button>
                        <Button variant="outline" size="sm">
                          <X className="w-4 h-4 mr-2" />
                          Cancel
                        </Button>
                        <Button variant="field" size="sm">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            {pastBookings.map((booking) => (
              <Card key={booking.id} className="overflow-hidden hover:shadow-card-custom transition-shadow">
                <div className="flex flex-col lg:flex-row">
                  <div className="lg:w-1/3">
                    <img 
                      src={booking.image} 
                      alt={booking.fieldName}
                      className="w-full h-48 lg:h-full object-cover"
                    />
                  </div>
                  
                  <div className="flex-1 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-field-dark mb-2">
                          {booking.fieldName}
                        </h3>
                        <div className="flex items-center text-muted-foreground mb-2">
                          <MapPin className="w-4 h-4 mr-2" />
                          {booking.location}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Booking Reference: {booking.bookingRef}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        {getStatusBadge(booking.status)}
                        {booking.rating && (
                          <Badge className="bg-field-accent text-field-white">
                            ★ {booking.rating}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                      <div className="flex items-center">
                        <Calendar className="w-5 h-5 text-field-green mr-2" />
                        <div>
                          <div className="font-semibold text-field-dark">
                            {formatDate(booking.date)}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Clock className="w-5 h-5 text-field-green mr-2" />
                        <div>
                          <div className="font-semibold text-field-dark">
                            {booking.time}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {booking.duration}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <Users className="w-5 h-5 text-field-green mr-2" />
                        <div>
                          <div className="font-semibold text-field-dark">
                            {booking.players} Players
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <CreditCard className="w-5 h-5 text-field-green mr-2" />
                        <div>
                          <div className="font-semibold text-field-dark">
                            {booking.price}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button variant="field" size="sm">
                        Book Again
                      </Button>
                      <Button variant="outline" size="sm">
                        Leave Review
                      </Button>
                      <Button variant="outline" size="sm">
                        Download Receipt
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>

        {/* Quick Actions */}
        <Card className="mt-12 bg-gradient-card">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-field-dark">Ready for Your Next Game?</CardTitle>
            <CardDescription className="text-lg">
              Book your favorite field or discover new venues
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                <Calendar className="w-5 h-5 mr-2" />
                Book New Field
              </Button>
              <Button variant="outline" size="lg">
                Browse All Fields
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Bookings;