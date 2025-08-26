import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Quote, MapPin, Calendar } from "lucide-react";

import ahmedHassan from "@/assets/testimonials/ahmed-hassan.jpg";
import fatimaKhan from "@/assets/testimonials/fatima-khan.jpg";
import muhammadAli from "@/assets/testimonials/muhammad-ali.jpg";
import ayeshaMalik from "@/assets/testimonials/ayesha-malik.jpg";
import usmanSheikh from "@/assets/testimonials/usman-sheikh.jpg";
import saraAhmed from "@/assets/testimonials/sara-ahmed.jpg";

const testimonials = [
  {
    name: "Ahmed Hassan",
    location: "Karachi",
    service: "Solar Panel Installation",
    rating: 5,
    date: "November 2024",
    comment: "Excellent service! The solar panel installation was completed professionally and on time. My electricity bills have reduced significantly. The team was knowledgeable about the latest solar technology and provided excellent after-sales support. Highly recommend TaskWaly!",
    photo: ahmedHassan,
    savings: "60% reduction in electricity bills"
  },
  {
    name: "Fatima Khan",
    location: "Lahore", 
    service: "AC Installation",
    rating: 5,
    date: "October 2024",
    comment: "Very professional AC installation service. The technician was skilled and courteous. They completed the installation in just 2 hours and thoroughly tested everything. Great value for money and prompt service delivery. The AC is working perfectly!",
    photo: fatimaKhan,
    savings: "Same day installation"
  },
  {
    name: "Muhammad Ali",
    location: "Islamabad",
    service: "Plumbing Repair",
    rating: 5,
    date: "December 2024",
    comment: "Quick response and excellent plumbing work. Fixed all my bathroom issues in one visit including leak repairs and new fixture installation. TaskWaly's plumbers are truly professional and reliable. They also provided valuable maintenance tips.",
    photo: muhammadAli,
    savings: "Fixed 3 issues in 1 visit"
  },
  {
    name: "Ayesha Malik",
    location: "Faisalabad",
    service: "IT Support",
    rating: 5,
    date: "September 2024",
    comment: "Outstanding IT support for our office. Set up our entire network infrastructure efficiently including WiFi, computers, and security systems. The team was knowledgeable and very helpful. They also provided training to our staff.",
    photo: ayeshaMalik,
    savings: "Complete office setup"
  },
  {
    name: "Usman Sheikh",
    location: "Multan",
    service: "Painting Service",
    rating: 5,
    date: "August 2024",
    comment: "Beautiful painting work for our new home. Attention to detail was impressive and they completed the work within the promised timeframe. Used high-quality paints and the finish looks amazing. Very satisfied with the results!",
    photo: usmanSheikh,
    savings: "2000 sq ft completed"
  },
  {
    name: "Sara Ahmed",
    location: "Peshawar",
    service: "Electrical Work",
    rating: 5,
    date: "July 2024",
    comment: "Professional electrical services with safety as priority. Fixed all our wiring issues and installed new fixtures perfectly. They also upgraded our electrical panel for better safety. Great experience and very reasonable pricing!",
    photo: saraAhmed,
    savings: "Complete rewiring done"
  }
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-taskwaly-light-green to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Don't just take our word for it. See what thousands of satisfied customers 
            across Pakistan have to say about TaskWaly's services.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-card bg-gradient-to-br from-background to-muted/30">
              <CardContent className="p-6">
                {/* Header with Photo and Basic Info */}
                <div className="flex items-start mb-4">
                  <div className="relative mr-4 flex-shrink-0">
                    <img 
                      src={testimonial.photo} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-2 border-taskwaly-orange/20 group-hover:border-taskwaly-orange/50 transition-colors"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-taskwaly-green rounded-full p-1">
                      <Star className="w-3 h-3 text-white fill-current" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-lg">{testimonial.name}</h4>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <MapPin className="w-3 h-3" />
                      {testimonial.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {testimonial.date}
                    </div>
                  </div>
                </div>
                
                {/* Service Badge and Rating */}
                <div className="flex items-center justify-between mb-4">
                  <Badge variant="secondary" className="bg-taskwaly-light-blue text-taskwaly-navy">
                    {testimonial.service}
                  </Badge>
                  <div className="flex items-center gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-current" />
                    ))}
                  </div>
                </div>

                {/* Quote Icon and Comment */}
                <div className="relative mb-4">
                  <Quote className="w-6 h-6 text-taskwaly-orange/40 absolute -top-2 -left-1" />
                  <p className="text-muted-foreground leading-relaxed text-sm pl-6">
                    {testimonial.comment}
                  </p>
                </div>

                {/* Achievement/Savings Highlight */}
                <div className="bg-gradient-to-r from-taskwaly-orange/10 to-taskwaly-green/10 p-3 rounded-lg">
                  <p className="text-xs font-medium text-taskwaly-navy">
                    ✅ {testimonial.savings}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <p className="text-lg text-muted-foreground mb-4">
            Join thousands of satisfied customers
          </p>
          <div className="flex items-center justify-center gap-2 text-2xl">
            <span className="text-taskwaly-green font-bold">4.8/5</span>
            <div className="flex text-yellow-500">
              ⭐⭐⭐⭐⭐
            </div>
            <span className="text-muted-foreground">(12,000+ reviews)</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;