import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: ""
  });
  
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted!",
      description: "We'll contact you within 2 hours to discuss your service needs.",
    });
    setFormData({ name: "", phone: "", email: "", service: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section className="py-20 bg-gradient-to-b from-background to-taskwaly-light-blue">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Get a Free Quote
            </h2>
            <p className="text-xl text-muted-foreground">
              Tell us about your project and we'll connect you with the right professional
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <Card className="shadow-card border-0">
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">Request a Service</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name *
                        </label>
                        <Input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Phone Number *
                        </label>
                        <Input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+92 XXX XXXXXXX"
                          required
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email Address
                      </label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Service Required *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border border-input rounded-md focus:ring-2 focus:ring-ring focus:border-transparent"
                      >
                        <option value="">Select a service</option>
                        <option value="electrical">Electrician Services</option>
                        <option value="solar">Solar Panel Installation</option>
                        <option value="ac">AC Installation & Repair</option>
                        <option value="it">IT Support</option>
                        <option value="callcenter">Call Center Setup</option>
                        <option value="painting">Painting Services</option>
                        <option value="carpentry">Carpentry Work</option>
                        <option value="plumbing">Plumbing Services</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Project Details
                      </label>
                      <Textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Describe your project requirements, location, and preferred timing..."
                        rows={4}
                      />
                    </div>
                    
                    <Button type="submit" variant="hero" size="lg" className="w-full">
                      Submit Request
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            
            <div className="space-y-6">
              <Card className="shadow-card border-0">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-4">Contact Information</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">📞</span>
                      <div>
                        <p className="font-medium text-foreground">Call Us</p>
                        <p className="text-muted-foreground">+92 300 1234567</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">✉️</span>
                      <div>
                        <p className="font-medium text-foreground">Email</p>
                        <p className="text-muted-foreground">info@taskwaly.com</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">📍</span>
                      <div>
                        <p className="font-medium text-foreground">Coverage</p>
                        <p className="text-muted-foreground">All major cities in Pakistan</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <span className="text-2xl mr-3">⏰</span>
                      <div>
                        <p className="font-medium text-foreground">Hours</p>
                        <p className="text-muted-foreground">24/7 Available</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="shadow-card border-0 bg-gradient-to-r from-taskwaly-blue to-taskwaly-green text-white">
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-semibold mb-3">Need Immediate Help?</h3>
                  <p className="mb-4 text-sm opacity-90">
                    For urgent services, call us directly or chat on WhatsApp
                  </p>
                  <Button variant="outline" size="sm" className="w-full border-white text-white hover:bg-white hover:text-taskwaly-blue">
                    Emergency Services
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;