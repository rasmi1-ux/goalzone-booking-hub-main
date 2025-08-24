import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users, Clock, Shield, Star, Target, Zap, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Quality First",
      description: "We partner only with premium football fields that meet our high standards for playing surface, facilities, and maintenance."
    },
    {
      icon: Zap,
      title: "Instant Booking",
      description: "Book your field in seconds with our streamlined booking system. No waiting, no hassle, just football."
    },
    {
      icon: Heart,
      title: "Community Focused",
      description: "We believe football brings people together. Our platform helps build stronger football communities."
    },
    {
      icon: Shield,
      title: "Trusted & Secure",
      description: "Your bookings and payments are protected with industry-leading security measures."
    }
  ];

  const stats = [
    { number: "50+", label: "Premium Fields" },
    { number: "10,000+", label: "Happy Players" },
    { number: "25,000+", label: "Successful Bookings" },
    { number: "4.9★", label: "Average Rating" }
  ];

  const team = [
    {
      name: "Alex Johnson",
      role: "Founder & CEO",
      description: "Former professional footballer with 10+ years of experience in sports management.",
      achievements: ["UEFA Pro License", "Sports Management MBA", "5x Championship Winner"]
    },
    {
      name: "Sarah Martinez",
      role: "Head of Operations",
      description: "Operations expert with extensive experience in venue management and customer service.",
      achievements: ["Operations Excellence Award", "Customer Service Expert", "10+ Years Experience"]
    },
    {
      name: "Mike Chen",
      role: "Technology Director",
      description: "Tech innovator focused on creating seamless booking experiences for sports enthusiasts.",
      achievements: ["Tech Innovation Award", "Full-Stack Expert", "AI & Automation Specialist"]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-field-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About GoalZone
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-field-white/90">
            We're passionate about making football accessible to everyone. Our mission is to connect players with the best fields in the city.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="accent" size="lg" asChild>
              <Link to="/fields">
                <MapPin className="w-5 h-5 mr-2" />
                Explore Fields
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="bg-field-white/10 text-field-white border-field-white hover:bg-field-white/20">
              <Users className="w-5 h-5 mr-2" />
              Join Community
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-field-green mb-2">
                  {stat.number}
                </div>
                <div className="text-lg text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-field-dark mb-6">Our Story</h2>
          </div>
          
          <div className="prose prose-lg mx-auto text-center">
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              GoalZone was born from a simple frustration: finding and booking quality football fields was unnecessarily complicated. As passionate football players ourselves, we experienced the hassle of calling multiple venues, dealing with unclear availability, and struggling with outdated booking systems.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed mb-6">
              In 2023, we decided to solve this problem once and for all. We built GoalZone to be the easiest, most reliable way to find and book football fields. Today, we're proud to serve thousands of players across the city, from casual weekend warriors to competitive teams.
            </p>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Our vision is simple: every footballer should have access to quality playing facilities, and booking should be as easy as ordering food online. We're not just a booking platform – we're building the future of recreational football.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-field-dark mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              These principles guide everything we do at GoalZone
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="hover:shadow-card-custom transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-16 h-16 bg-gradient-field rounded-full flex items-center justify-center mb-4">
                    <value.icon className="w-8 h-8 text-field-white" />
                  </div>
                  <CardTitle className="text-xl text-field-dark">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">
                    {value.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gradient-card">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-field-dark mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Passionate football enthusiasts and industry experts working to revolutionize field booking
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-card-custom transition-all duration-300 hover:-translate-y-1">
                <CardHeader>
                  <div className="w-24 h-24 bg-gradient-field rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-field-white" />
                  </div>
                  <CardTitle className="text-xl text-field-dark">{member.name}</CardTitle>
                  <CardDescription className="text-field-green font-semibold">
                    {member.role}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{member.description}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {member.achievements.map((achievement, idx) => (
                      <Badge key={idx} variant="outline" className="text-xs">
                        <Star className="w-3 h-3 mr-1 text-field-green" />
                        {achievement}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-gradient-field text-field-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-6">Our Mission</h2>
          <p className="text-xl md:text-2xl mb-8 text-field-white/90 leading-relaxed">
            To make quality football facilities accessible to everyone by providing the easiest, most reliable booking platform that connects players with premium fields across the city.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-field-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-field-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Accessibility</h3>
              <p className="text-field-white/80">Making premium fields available to all players</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-field-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-field-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Simplicity</h3>
              <p className="text-field-white/80">Streamlined booking in just a few clicks</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-field-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-field-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community</h3>
              <p className="text-field-white/80">Building stronger football communities</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-field-dark mb-6">
            Ready to Join GoalZone?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Experience the future of football field booking today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg" asChild>
              <Link to="/fields">
                Start Booking
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/contact">
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;