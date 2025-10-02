export default function ClientSegmentsPage() {
  return (
    <div className="pt-20" data-testid="client-segments-page">
      {/* Hero Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-6">
            Trusted by <span className="text-accent">Leading Institutions</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Delivering tailored solutions to Investment Banks, Private Equity firms, and Corporate clients worldwide
          </p>
        </div>
      </section>

      {/* Client Segments */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-16">
            {/* Investment Banks */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="p-12">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-accent bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                      <i className="fas fa-university text-accent text-2xl"></i>
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-primary">Investment Banks</h3>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Supporting top-tier investment banks with comprehensive deal lifecycle support, from origination to post-merger integration.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">Deal Origination & Screening</h4>
                        <p className="text-sm text-muted-foreground">Systematic target identification and opportunity assessment</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">Financial Modeling & Valuation</h4>
                        <p className="text-sm text-muted-foreground">DCF, comparable companies, precedent transactions</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">Pitch Book & CIM Preparation</h4>
                        <p className="text-sm text-muted-foreground">Professional documentation for client presentations</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Average Deal Support Time</span>
                      <span className="text-2xl font-bold text-accent">48hrs</span>
                    </div>
                    <div className="w-full bg-white rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{width: '75%'}}></div>
                    </div>
                  </div>
                </div>
                
                <div className="relative h-full min-h-[400px] lg:min-h-0">
                  <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Investment banking cityscape" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent lg:bg-gradient-to-l"></div>
                </div>
              </div>
            </div>

            {/* Private Equity & VC */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="relative h-full min-h-[400px] lg:min-h-0 lg:order-1">
                  <img 
                    src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Private equity analytics dashboard" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-l from-white via-transparent to-transparent lg:bg-gradient-to-r"></div>
                </div>
                
                <div className="p-12 lg:order-2">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-accent bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                      <i className="fas fa-chart-pie text-accent text-2xl"></i>
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-primary">Private Equity & Venture Capital</h3>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Empowering PE/VC firms with data-driven investment decisions, portfolio analytics, and market intelligence.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">Investment Thesis Validation</h4>
                        <p className="text-sm text-muted-foreground">Market validation and opportunity assessment</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">Portfolio Company Support</h4>
                        <p className="text-sm text-muted-foreground">Operational due diligence and value creation</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">Exit Strategy Analysis</h4>
                        <p className="text-sm text-muted-foreground">Market timing and buyer identification</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Portfolio Companies Supported</span>
                      <span className="text-2xl font-bold text-accent">35+</span>
                    </div>
                    <div className="w-full bg-white rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{width: '85%'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Corporate Clients */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
              <div className="grid lg:grid-cols-2 gap-0">
                <div className="p-12">
                  <div className="flex items-center mb-6">
                    <div className="w-14 h-14 bg-accent bg-opacity-20 rounded-xl flex items-center justify-center mr-4">
                      <i className="fas fa-building text-accent text-2xl"></i>
                    </div>
                    <h3 className="text-3xl font-serif font-bold text-primary">Corporate Clients</h3>
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    Supporting corporate strategy teams with market intelligence, competitive analysis, and business transformation insights.
                  </p>
                  
                  <div className="space-y-4 mb-8">
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">Strategic Planning & Analysis</h4>
                        <p className="text-sm text-muted-foreground">Market entry strategies and expansion planning</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">Competitive Benchmarking</h4>
                        <p className="text-sm text-muted-foreground">Performance analysis against industry peers</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-check-circle text-accent mt-1 mr-3"></i>
                      <div>
                        <h4 className="font-semibold text-primary">M&A Target Identification</h4>
                        <p className="text-sm text-muted-foreground">Strategic acquisition opportunities</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted rounded-lg p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-muted-foreground">Client Satisfaction Score</span>
                      <span className="text-2xl font-bold text-accent">98%</span>
                    </div>
                    <div className="w-full bg-white rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{width: '98%'}}></div>
                    </div>
                  </div>
                </div>
                
                <div className="relative h-full min-h-[400px] lg:min-h-0">
                  <img 
                    src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    alt="Corporate strategy meeting" 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent lg:bg-gradient-to-l"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Partner with Industry Leaders
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Join the ranks of leading financial institutions that trust us with their most critical strategic initiatives
          </p>
          <a 
            href="/#contact" 
            className="btn-primary bg-accent text-primary px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center"
            data-testid="become-client-button"
          >
            Become a Client
            <i className="fas fa-arrow-right ml-2"></i>
          </a>
        </div>
      </section>
    </div>
  );
}
