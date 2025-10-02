import HeroSection from '@/components/HeroSection';
import ContactForm from '@/components/ContactForm';
import ServiceCard from '@/components/ServiceCard';

export default function HomePage() {
  const serviceCategories = [
    {
      icon: <i className="fas fa-chart-bar text-primary text-xl"></i>,
      title: 'Research & Analytics Excellence',
      description: 'Comprehensive market intelligence, competitive benchmarking, and data-driven insights to power strategic decisions',
      services: [
        'Market Research & Industry Analysis',
        'Competitive Intelligence & Benchmarking', 
        'Business Intelligence & Data Synthesis',
        'Financial Research & Modeling',
        'M&A Analytics & Deal Support'
      ]
    },
    {
      icon: <i className="fas fa-briefcase text-primary text-xl"></i>,
      title: 'Investment Banking Support',
      description: 'End-to-end transaction support from origination to post-merger integration with sophisticated financial modeling',
      services: [
        'Financial Modeling & Valuation',
        'Deal Origination Support',
        'Transaction Advisory',
        'Investment Banking Documentation',
        'Due Diligence Support'
      ]
    },
    {
      icon: <i className="fas fa-lightbulb text-primary text-xl"></i>,
      title: 'Strategic Business Intelligence',
      description: 'Forward-looking market intelligence and strategic planning support for corporate transformation and growth',
      services: [
        'Strategic Consulting & Planning',
        'Market Intelligence & Forecasting',
        'Investment Thesis Validation',
        'Industry Research Reports',
        'Customizable M&A Tracking Solutions'
      ]
    }
  ];

  return (
    <div>
      <HeroSection />
      
      {/* Global Reach Section */}
      <section className="py-20 bg-muted" data-testid="global-reach-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4">
              Global Reach, <span className="text-accent">Local Expertise</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Serving clients across Asia, North America, and GCC with institutional-grade insights and 24/7 support
            </p>
          </div>

          {/* Regional Highlights */}
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 hover-lift" data-testid="region-asia-pacific">
              <div className="w-14 h-14 bg-accent bg-opacity-20 rounded-xl flex items-center justify-center mb-4">
                <i className="fas fa-globe-asia text-accent text-2xl"></i>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-3">Asia Pacific</h3>
              <p className="text-muted-foreground mb-4">Headquartered in New Delhi with deep regional expertise across APAC markets</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Local market intelligence</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Cultural understanding</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Cost-effective delivery</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 hover-lift" data-testid="region-north-america">
              <div className="w-14 h-14 bg-accent bg-opacity-20 rounded-xl flex items-center justify-center mb-4">
                <i className="fas fa-chart-pie text-accent text-2xl"></i>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-3">North America</h3>
              <p className="text-muted-foreground mb-4">Supporting top-tier investment banks and PE firms with 24-hour coverage</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Wall Street expertise</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Regulatory compliance</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Real-time collaboration</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 hover-lift" data-testid="region-gcc">
              <div className="w-14 h-14 bg-accent bg-opacity-20 rounded-xl flex items-center justify-center mb-4">
                <i className="fas fa-landmark text-accent text-2xl"></i>
              </div>
              <h3 className="text-xl font-serif font-bold text-primary mb-3">GCC Region</h3>
              <p className="text-muted-foreground mb-4">Strategic insights for Middle Eastern financial institutions and sovereign funds</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Regional sector expertise</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Sharia compliance knowledge</span>
                </li>
                <li className="flex items-start">
                  <i className="fas fa-check text-accent mt-1 mr-2"></i>
                  <span>Cross-border deal support</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="py-20 bg-white" data-testid="services-overview-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4 relative inline-block">
              Comprehensive Service Portfolio
              <div className="absolute left-0 -bottom-4 w-16 h-1 bg-accent"></div>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mt-8">
              17 specialized services across 4 core pillars, delivering institutional-grade insights with measurable impact
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {serviceCategories.map((category, index) => (
              <div key={index} className="bg-white rounded-xl p-8 border border-border hover-lift" data-testid={`service-category-${index}`}>
                <div className="service-icon w-16 h-16 bg-primary bg-opacity-10 rounded-lg flex items-center justify-center mb-6">
                  {category.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-primary mb-4">{category.title}</h3>
                <p className="text-muted-foreground mb-6">{category.description}</p>
                <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                  {category.services.map((service, serviceIndex) => (
                    <li key={serviceIndex} className="flex items-start">
                      <i className="fas fa-check text-accent mr-2 flex-shrink-0 mt-0.5"></i>
                      <span>{service}</span>
                    </li>
                  ))}
                </ul>
                <a href="/services" className="text-accent font-semibold hover:underline flex items-center">
                  Learn More
                  <i className="fas fa-arrow-right ml-2"></i>
                </a>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a 
              href="/services" 
              className="btn-primary bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center"
              data-testid="view-all-services-button"
            >
              View All 17 Services
              <i className="fas fa-arrow-right ml-2"></i>
            </a>
          </div>
        </div>
      </section>

      <ContactForm />
    </div>
  );
}
