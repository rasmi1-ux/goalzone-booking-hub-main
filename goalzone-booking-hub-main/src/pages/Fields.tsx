import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar, MapPin, Star, CheckCircle, Filter, Search } from "lucide-react";
import field1 from "@/assets/field-1.jpg";
import field2 from "@/assets/field-2.jpg";
import field3 from "@/assets/field-3.jpg";

const Fields = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");

  const fields = [
    {
      id: 1,
      name: "Elite Football Arena",
      location: "Downtown Stadium",
      price: 80,
      priceDisplay: "$80/hour",
      rating: 4.9,
      image: field1,
      features: ["Artificial Turf", "Floodlights", "Changing Rooms", "Parking"],
      description: "Professional-grade artificial turf field with state-of-the-art lighting system.",
      availability: "Available Today"
    },
    {
      id: 2,
      name: "Indoor Sports Complex",
      location: "Sports District",
      price: 65,
      priceDisplay: "$65/hour",
      rating: 4.8,
      image: field2,
      features: ["Climate Controlled", "Professional Lighting", "Equipment Available", "Sound System"],
      description: "Climate-controlled indoor facility perfect for year-round play.",
      availability: "Available Now"
    },
    {
      id: 3,
      name: "Sunset Football Field",
      location: "Riverside Park",
      price: 45,
      priceDisplay: "$45/hour",
      rating: 4.7,
      image: field3,
      features: ["Natural Grass", "Scenic Views", "Parking Available", "Refreshments"],
      description: "Beautiful outdoor field with natural grass and stunning riverside views.",
      availability: "Available Tomorrow"
    },
    {
      id: 4,
      name: "Championship Field",
      location: "Downtown Stadium",
      price: 90,
      priceDisplay: "$90/hour",
      rating: 4.9,
      image: field1,
      features: ["Professional Grade", "VIP Facilities", "Live Streaming", "Medical Support"],
      description: "Championship-level field used for professional matches and tournaments.",
      availability: "Available Today"
    },
    {
      id: 5,
      name: "Community Center Field",
      location: "Riverside Park",
      price: 35,
      priceDisplay: "$35/hour",
      rating: 4.5,
      image: field3,
      features: ["Community Access", "Basic Facilities", "Affordable Rates", "Group Discounts"],
      description: "Affordable community field perfect for casual games and practice sessions.",
      availability: "Available Now"
    },
    {
      id: 6,
      name: "Premium Indoor Arena",
      location: "Sports District",
      price: 75,
      priceDisplay: "$75/hour",
      rating: 4.8,
      image: field2,
      features: ["Premium Turf", "Advanced Lighting", "Locker Rooms", "Spectator Area"],
      description: "Premium indoor arena with top-quality facilities and modern amenities.",
      availability: "Available Today"
    }
  ];

  const locations = ["All Locations", "Downtown Stadium", "Sports District", "Riverside Park"];
  const priceRanges = ["All Prices", "Under $50", "$50-$70", "Over $70"];

  const filteredFields = fields.filter(field => {
    const matchesSearch = field.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         field.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = selectedLocation === "" || selectedLocation === "All Locations" || 
                          field.location === selectedLocation;
    const matchesPrice = selectedPrice === "" || selectedPrice === "All Prices" ||
                        (selectedPrice === "Under $50" && field.price < 50) ||
                        (selectedPrice === "$50-$70" && field.price >= 50 && field.price <= 70) ||
                        (selectedPrice === "Over $70" && field.price > 70);
    
    return matchesSearch && matchesLocation && matchesPrice;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-field-dark mb-4">
            Browse Football Fields
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find the perfect field for your game. Filter by location, price, and amenities.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card rounded-lg shadow-card-custom p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-end">
            <div className="flex-1">
              <label className="block text-sm font-medium text-field-dark mb-2">Search Fields</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <div className="w-full lg:w-48">
              <label className="block text-sm font-medium text-field-dark mb-2">Location</label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="w-full lg:w-48">
              <label className="block text-sm font-medium text-field-dark mb-2">Price Range</label>
              <Select value={selectedPrice} onValueChange={setSelectedPrice}>
                <SelectTrigger>
                  <SelectValue placeholder="Select price range" />
                </SelectTrigger>
                <SelectContent>
                  {priceRanges.map((range) => (
                    <SelectItem key={range} value={range}>
                      {range}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <Button variant="field" className="w-full lg:w-auto">
              <Filter className="w-4 h-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Showing {filteredFields.length} of {fields.length} fields
          </p>
        </div>

        {/* Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredFields.map((field) => (
            <Card key={field.id} className="overflow-hidden hover:shadow-field transition-all duration-300 hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={field.image} 
                  alt={field.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-field-green text-field-white">
                    <Star className="w-3 h-3 mr-1" />
                    {field.rating}
                  </Badge>
                </div>
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="bg-field-white/90 text-field-dark font-semibold">
                    {field.priceDisplay}
                  </Badge>
                </div>
                <div className="absolute bottom-4 left-4">
                  <Badge className="bg-field-accent text-field-white">
                    {field.availability}
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl text-field-dark">{field.name}</CardTitle>
                <CardDescription className="flex items-center">
                  <MapPin className="w-4 h-4 mr-2 text-field-green" />
                  {field.location}
                </CardDescription>
                <p className="text-sm text-muted-foreground">{field.description}</p>
              </CardHeader>
              
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {field.features.map((feature, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      <CheckCircle className="w-3 h-3 mr-1 text-field-green" />
                      {feature}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-2">
                  <Button variant="field" className="flex-1">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Now
                  </Button>
                  <Button variant="outline" size="default">
                    View Details
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredFields.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-2xl font-semibold text-field-dark mb-2">No fields found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search criteria or filters
            </p>
            <Button variant="outline" onClick={() => {
              setSearchTerm("");
              setSelectedLocation("");
              setSelectedPrice("");
            }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Fields;