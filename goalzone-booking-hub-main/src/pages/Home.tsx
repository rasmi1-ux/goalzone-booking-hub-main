import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users, Clock, Star, ArrowRight, CheckCircle, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import heroField from "@/assets/hero-field.jpg";
import field1 from "@/assets/field-1.jpg";
import field2 from "@/assets/field-2.jpg";
import field3 from "@/assets/field-3.jpg";

const Home = () => {
  const features = [
    {
      icon: Calendar,
      title: "Easy Booking",
      description: "Book your favorite field in just a few clicks"
    },
    {
      icon: MapPin,
      title: "Premium Locations",
      description: "Fields in the best locations across the city"
    },
    {
      icon: Users,
      title: "Group Friendly",
      description: "Perfect for teams, friends, and tournaments"
    },
    {
      icon: Shield,
      title: "Secure Payments",
      description: "Safe and secure online payment system"
    }
  ];

  const fields = [
    {
      id: 1,
      name: "Elite Football Arena",
      location: "Downtown Stadium",
      price: "$80/hour",
      rating: 4.9,
      image: field1,
      features: ["Artificial Turf", "Floodlights", "Changing Rooms"]
    },
    {
      id: 2,
      name: "Indoor Sports Complex",
      location: "Sports District",
      price: "$65/hour",
      rating: 4.8,
      image: field2,
      features: ["Climate Controlled", "Professional Lighting", "Equipment Available"]
    },
    {
      id: 3,
      name: "Sunset Football Field",
      location: "Riverside Park",
      price: "$45/hour",
      rating: 4.7,
      image: field3,
      features: ["Natural Grass", "Scenic Views", "Parking Available"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroField})` }}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        
        <div className="relative z-10 text-center text-field-white max-w-4xl mx-auto px-4">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Book Your Perfect
            <span className="block text-field-accent">Football Field</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-field-white/90 max-w-2xl mx-auto">
            Discover premium football fields across the city. Easy booking, instant confirmation, and the best playing experience.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/fields">
                <MapPin className="w-5 h-5 mr-2" />
                Browse Fields
              </Link>
            </Button>
            <Button variant="accent" size="lg" asChild>
              <Link to="/bookings">
                <Calendar className="w-5 h-5 mr-2" />
                Book Now
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-field-dark mb-4">
              Why Choose GoalZone?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              We make football field booking simple, fast, and reliable for players and teams.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-card-custom transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-field rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-field-white" />
                  </div>
                  <CardTitle className="text-xl text-field-dark">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Fields */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-field-dark mb-4">
                Featured Fields
              </h2>
              <p className="text-xl text-muted-foreground">
                Discover our most popular and highly-rated football fields
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/fields">
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fields.map((field) => (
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
                      {field.price}
                    </Badge>
                  </div>
                </div>
                
                <CardHeader>
                  <CardTitle className="text-xl text-field-dark">{field.name}</CardTitle>
                  <CardDescription className="flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-field-green" />
                    {field.location}
                  </CardDescription>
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
                  
                  <Button variant="field" className="w-full">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-field">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-field-white">
            <h2 className="text-4xl font-bold mb-12">Trusted by Thousands</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">50+</div>
                <div className="text-xl text-field-white/80">Premium Fields</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">10k+</div>
                <div className="text-xl text-field-white/80">Happy Players</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">25k+</div>
                <div className="text-xl text-field-white/80">Bookings Made</div>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">4.9★</div>
                <div className="text-xl text-field-white/80">Average Rating</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-field-dark mb-6">
            Ready to Play?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of players who trust GoalZone for their football field bookings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/fields">
                <Zap className="w-5 h-5 mr-2" />
                Start Booking
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/about">
                Learn More
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;