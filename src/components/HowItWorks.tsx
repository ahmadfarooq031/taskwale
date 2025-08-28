const steps = [
  {
    step: "1",
    title: "Choose Your Service",
    description: "Browse our wide range of professional services and select what you need",
    icon: "🔍"
  },
  {
    step: "2", 
    title: "Book Instantly",
    description: "Pick your preferred date and time, and book with verified professionals",
    icon: "📅"
  },
  {
    step: "3",
    title: "Get It Done",
    description: "Our expert arrives on time, completes the work professionally",
    icon: "✅"
  },
  {
    step: "4",
    title: "Pay Securely",
    description: "Pay after service completion with multiple secure payment options",
    icon: "💳"
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Getting professional services has never been this easy. 
            Follow these simple steps to get your work done.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center group">
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto bg-gradient-to-r from-taskwaly-blue to-taskwaly-green rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg group-hover:scale-110 transition-transform duration-300">
                  {step.step}
                </div>
                <div className="absolute -top-2 -right-2 text-3xl group-hover:animate-bounce">
                  {step.icon}
                </div>
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {step.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full">
                  <div className="flex items-center justify-center">
                    <div className="w-16 h-px bg-gradient-to-r from-taskwaly-blue to-taskwaly-green"></div>
                    <div className="text-taskwaly-blue text-lg ml-2">→</div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;