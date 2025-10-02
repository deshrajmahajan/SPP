export default function CaseStudiesPage() {
  const caseStudies = [
    {
      category: 'Investment Banking',
      categoryColor: 'blue',
      title: 'Cross-Border M&A Transaction Support',
      dealValue: '$150M',
      challenge: 'Leading investment bank needed comprehensive market analysis and valuation support for a cross-border acquisition in the GCC telecom sector within 72 hours.',
      solution: 'Deployed specialized team for market sizing, competitive analysis, and financial modeling. Delivered comprehensive valuation report with sensitivity analysis.',
      metrics: [
        { label: 'Delivery Time', value: '48hrs' },
        { label: 'Cost Savings', value: '15%' },
        { label: 'Accuracy', value: '100%' }
      ],
      testimonial: '"Exceptional turnaround time and quality. The team\'s insights were instrumental in closing this complex deal."',
      author: 'John Davis, Managing Director'
    },
    {
      category: 'Private Equity',
      categoryColor: 'purple',
      title: 'Portfolio Company Value Creation',
      dealValue: '3x ROI',
      challenge: 'Mid-market PE firm required operational due diligence and value creation plan for AgTech portfolio company expansion into Asian markets.',
      solution: 'Conducted comprehensive market assessment, identified strategic partnerships, and developed 18-month operational roadmap with KPI framework.',
      metrics: [
        { label: 'Revenue Growth', value: '40%' },
        { label: 'New Markets', value: '5' },
        { label: 'Value Added', value: '$25M' }
      ],
      testimonial: '"Their deep sector knowledge and actionable insights transformed our portfolio company\'s trajectory."',
      author: 'Sarah Park, Partner'
    },
    {
      category: 'Corporate Strategy',
      categoryColor: 'green',
      title: 'Market Entry Strategy for AgTech',
      dealValue: '$200M',
      challenge: 'Fortune 500 company evaluating entry into digital agriculture market across Asia Pacific needed comprehensive market analysis.',
      solution: 'Comprehensive market sizing, competitive analysis, and partnership opportunity identification across 8 markets with detailed regulatory framework analysis.',
      metrics: [
        { label: 'Market Opportunity', value: '$200M' },
        { label: 'Markets Analyzed', value: '8' },
        { label: 'Success Rate', value: '95%' }
      ],
      testimonial: '"Outstanding depth of analysis combined with practical recommendations that accelerated our decision-making."',
      author: 'VP Strategy, Multinational Corporation'
    }
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-800',
      purple: 'bg-purple-100 text-purple-800',
      green: 'bg-green-100 text-green-800'
    };
    return colorMap[color as keyof typeof colorMap] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="pt-20" data-testid="case-studies-page">
      {/* Hero Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-6">
            Success Stories & <span className="text-accent">Impact</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Real results delivered to global financial institutions across Investment Banking, Private Equity, and Corporate Strategy
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {caseStudies.map((study, index) => (
              <div key={index} className="bg-gradient-to-br from-muted to-white rounded-2xl p-8 hover-lift border border-border" data-testid={`case-study-${index}`}>
                <div className="flex items-center justify-between mb-6">
                  <div className={`px-4 py-2 rounded-lg ${getColorClasses(study.categoryColor)}`}>
                    <span className="font-semibold text-sm">{study.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-accent">{study.dealValue}</div>
                    <div className="text-sm text-muted-foreground">Deal Value</div>
                  </div>
                </div>
                
                <h3 className="text-2xl font-serif font-bold text-primary mb-6">{study.title}</h3>
                
                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-3 flex items-center">
                        <i className="fas fa-exclamation-circle text-accent mr-2"></i>
                        Challenge
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">{study.challenge}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-primary mb-3 flex items-center">
                        <i className="fas fa-lightbulb text-accent mr-2"></i>
                        Solution
                      </h4>
                      <p className="text-muted-foreground leading-relaxed">{study.solution}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-4 flex items-center">
                        <i className="fas fa-chart-line text-accent mr-2"></i>
                        Impact Metrics
                      </h4>
                      <div className="grid grid-cols-3 gap-4">
                        {study.metrics.map((metric, metricIndex) => (
                          <div key={metricIndex} className="text-center">
                            <div className="text-2xl font-bold text-accent">{metric.value}</div>
                            <div className="text-xs text-muted-foreground">{metric.label}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border">
                      <div className="flex items-start">
                        <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold mr-3 flex-shrink-0">
                          {study.author.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-sm italic text-muted-foreground mb-2 leading-relaxed">
                            {study.testimonial}
                          </p>
                          <p className="text-xs text-muted-foreground font-semibold">
                            — {study.author}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Metrics */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-serif font-bold text-center mb-12">Our Track Record</h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-mono font-bold text-accent mb-2">100%</div>
              <div className="text-gray-300">Client Retention Rate</div>
              <div className="w-20 h-1 bg-accent mx-auto mt-4"></div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-mono font-bold text-accent mb-2">$2.5B+</div>
              <div className="text-gray-300">Deal Value Supported</div>
              <div className="w-20 h-1 bg-accent mx-auto mt-4"></div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-mono font-bold text-accent mb-2">50+</div>
              <div className="text-gray-300">Projects Delivered</div>
              <div className="w-20 h-1 bg-accent mx-auto mt-4"></div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-mono font-bold text-accent mb-2">98%</div>
              <div className="text-gray-300">Client Satisfaction</div>
              <div className="w-20 h-1 bg-accent mx-auto mt-4"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold text-primary mb-6">
            Ready to Create Your Success Story?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join the ranks of leading institutions that have achieved measurable outcomes with our support
          </p>
          <a 
            href="/#contact" 
            className="btn-primary bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center"
            data-testid="discuss-project-button"
          >
            Discuss Your Project
            <i className="fas fa-arrow-right ml-2"></i>
          </a>
        </div>
      </section>
    </div>
  );
}
