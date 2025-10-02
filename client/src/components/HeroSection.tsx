import { useEffect } from 'react';
import StatsCounter from './StatsCounter';
import useScrollAnimation from '@/hooks/useScrollAnimation';

export default function HeroSection() {
  const { animateRef } = useScrollAnimation();

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
      {/* Background */}
      <div className="absolute inset-0 bg-primary">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-transparent opacity-90"></div>
        {/* Geometric Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(30deg, var(--accent) 12%, transparent 12.5%, transparent 87%, var(--accent) 87.5%, var(--accent)), 
                            linear-gradient(150deg, var(--accent) 12%, transparent 12.5%, transparent 87%, var(--accent) 87.5%, var(--accent))`,
            backgroundSize: '80px 140px'
          }}
        ></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div ref={animateRef} className="fade-in-up delay-200">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
            Transforming Global Financial<br/>
            <span className="text-accent">Decisions Through Expert</span><br/>
            Research & Analytics
          </h1>
        </div>
        
        <div className="fade-in-up delay-400">
          <p className="text-xl sm:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Strategic knowledge partner delivering measurable outcomes for Investment Banks, Private Equity firms, and Corporate leaders across <span className="text-accent font-semibold">15+ time zones</span>
          </p>
        </div>

        <div className="fade-in-up delay-600 flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={scrollToServices}
            className="btn-primary bg-accent text-primary px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center justify-center"
            data-testid="explore-services-button"
          >
            Explore Our Services
            <i className="fas fa-arrow-right ml-2"></i>
          </button>
          <button
            onClick={scrollToContact}
            className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-primary transition-all duration-300 inline-flex items-center justify-center"
            data-testid="schedule-consultation-button"
          >
            Schedule Consultation
            <i className="fas fa-calendar ml-2"></i>
          </button>
        </div>

        {/* Key Metrics Dashboard */}
        <div className="fade-in-up delay-800 grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          <StatsCounter
            target={15}
            suffix="+"
            label="Time Zones Served"
            className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-6 border border-accent border-opacity-30 hover-lift"
          />
          <StatsCounter
            target={100}
            suffix="%"
            label="Client Retention Rate"
            className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-6 border border-accent border-opacity-30 hover-lift"
          />
          <StatsCounter
            target={50}
            suffix="+"
            label="Successful Projects"
            className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-6 border border-accent border-opacity-30 hover-lift"
          />
          <StatsCounter
            target={24}
            suffix="hr"
            label="Turnaround Capability"
            className="bg-white bg-opacity-10 backdrop-blur-md rounded-xl p-6 border border-accent border-opacity-30 hover-lift"
          />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button onClick={scrollToServices} className="text-accent text-3xl" data-testid="scroll-indicator">
          <i className="fas fa-chevron-down"></i>
        </button>
      </div>
    </section>
  );
}
