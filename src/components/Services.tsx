import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";

const services = [
  {
    icon: "⚡",
    title: "Electrician Services",
    description: "Professional electrical work, wiring, and repairs for homes and offices",
    price: "Starting from PKR 1,500",
    link: "/services/electrician"
  },
  {
    icon: "🌞",
    title: "Solar Panel Installation",
    description: "Complete solar energy solutions with expert installation and maintenance",
    price: "Starting from PKR 50,000",
    link: "/services/solar"
  },
  {
    icon: "❄️",
    title: "AC Installation & Repair",
    description: "Air conditioning setup, maintenance, and repair services",
    price: "Starting from PKR 2,500",
    link: "/services/ac"
  },
  {
    icon: "💻",
    title: "IT Support",
    description: "Computer repair, networking, and technical support for businesses",
    price: "Starting from PKR 2,000",
    link: "/services/it-support"
  },
  {
    icon: "📞",
    title: "Call Center Setup",
    description: "Complete call center infrastructure and telecommunication solutions",
    price: "Starting from PKR 25,000",
    link: "/services/call-center"
  },
  {
    icon: "🎨",
    title: "Painting Services",
    description: "Interior and exterior painting with premium quality materials",
    price: "Starting from PKR 200/sq ft",
    link: "/services/painting"
  },
  {
    icon: "🔨",
    title: "Carpentry Work",
    description: "Custom furniture, repairs, and woodwork by skilled carpenters",
    price: "Starting from PKR 1,800",
    link: "/services/carpentry"
  },
  {
    icon: "🚿",
    title: "Plumbing Services",
    description: "Pipe repairs, installation, and complete plumbing solutions",
    price: "Starting from PKR 1,200",
    link: "/services/plumbing"
  }
];

const Services = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-taskwaly-light-blue">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional services delivered by verified experts across Pakistan. 
            Quality guaranteed, prices transparent.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 border-0 shadow-card">
              <CardContent className="p-6 text-center">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="text-sm font-medium text-taskwaly-green mb-4">
                  {service.price}
                </div>
                <Link to={service.link || "#"}>
                  <Button variant="cta" size="sm" className="w-full">
                    Book Now
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center">
          <Button variant="hero" size="lg" className="px-8">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;