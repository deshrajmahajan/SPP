import ServiceCard from '@/components/ServiceCard';

export default function ServicesPage() {
  const researchServices = [
    {
      icon: <i className="fas fa-search-dollar text-primary text-xl"></i>,
      title: 'Market Research & Industry Analysis',
      description: 'Comprehensive market landscape analysis with competitive intelligence, trend identification, and market sizing',
      workflow: ['Request', 'Data Collection', 'Analysis', 'Insights', 'Delivery'],
      deliverables: 'Executive summaries, market maps, competitive matrices, trend reports'
    },
    {
      icon: <i className="fas fa-balance-scale text-primary text-xl"></i>,
      title: 'Competitive Intelligence & Benchmarking',
      description: 'Strategic competitor analysis and performance benchmarking against industry leaders',
      workflow: ['Identify', 'Data Mining', 'Analysis', 'Benchmark', 'Recommend'],
      deliverables: 'Competitor profiles, benchmarking reports, strategic gap analysis'
    },
    {
      icon: <i className="fas fa-database text-primary text-xl"></i>,
      title: 'Business Intelligence & Data Synthesis',
      description: 'Transform complex data into actionable business insights with advanced analytics',
      workflow: ['Aggregate', 'Cleanse', 'Analyze', 'Visualize', 'Generate'],
      deliverables: 'Dashboard creation, trend analysis, predictive insights'
    },
    {
      icon: <i className="fas fa-calculator text-primary text-xl"></i>,
      title: 'Financial Research & Modeling',
      description: 'Sophisticated financial analysis and custom modeling for investment decisions',
      workflow: ['Requirements', 'Data Collection', 'Model Build', 'Validate', 'Document'],
      deliverables: 'Financial models, sensitivity analysis, scenario planning'
    },
    {
      icon: <i className="fas fa-handshake text-primary text-xl"></i>,
      title: 'M&A Analytics & Deal Support',
      description: 'End-to-end merger and acquisition research and analytical support',
      workflow: ['Identify', 'Due Diligence', 'Valuation', 'Risk Assess', 'Integration'],
      deliverables: 'Deal sourcing reports, CIM preparation, valuation models'
    }
  ];

  const investmentBankingServices = [
    {
      icon: <i className="fas fa-chart-line text-primary text-xl"></i>,
      title: 'Financial Modeling & Valuation',
      description: 'Advanced financial models for investment banking transactions and valuations',
      workflow: ['Specify', 'Build', 'Test', 'Validate', 'Train'],
      deliverables: 'DCF models, comparable analysis, precedent transactions'
    },
    {
      icon: <i className="fas fa-bullseye text-primary text-xl"></i>,
      title: 'Deal Origination Support',
      description: 'Systematic deal sourcing and opportunity identification across sectors',
      workflow: ['Map Sector', 'Screen', 'Outreach', 'Qualify', 'Handoff'],
      deliverables: 'Target lists, company profiles, market intelligence'
    },
    {
      icon: <i className="fas fa-users-cog text-primary text-xl"></i>,
      title: 'Transaction Advisory',
      description: 'Strategic advisory throughout the transaction lifecycle',
      workflow: ['Plan', 'Due Diligence', 'Negotiate', 'Close', 'Post-Close'],
      deliverables: 'Advisory reports, risk assessments, integration plans'
    },
    {
      icon: <i className="fas fa-file-contract text-primary text-xl"></i>,
      title: 'Investment Banking Documentation',
      description: 'Professional preparation of pitch books, CIMs, and deal documents',
      workflow: ['Content Plan', 'Design', 'Review', 'Finalize', 'Deliver'],
      deliverables: 'Pitch decks, offering memoranda, teaser documents'
    },
    {
      icon: <i className="fas fa-clipboard-check text-primary text-xl"></i>,
      title: 'Due Diligence Support',
      description: 'Comprehensive due diligence across financial, commercial, and operational aspects',
      workflow: ['Plan', 'Data Room', 'Analyze', 'Red Flags', 'Report'],
      deliverables: 'Due diligence reports, risk matrices, management presentations'
    }
  ];

  const businessSupportServices = [
    {
      icon: <i className="fas fa-compass text-primary text-xl"></i>,
      title: 'Strategic Consulting & Planning',
      description: 'High-level strategic planning and business transformation advisory',
      workflow: ['Assess', 'Plan', 'Implement', 'Monitor', 'Optimize'],
      deliverables: 'Strategic plans, implementation roadmaps, KPI frameworks'
    },
    {
      icon: <i className="fas fa-crystal-ball text-primary text-xl"></i>,
      title: 'Market Intelligence & Forecasting',
      description: 'Forward-looking market intelligence and predictive analytics',
      workflow: ['Collect', 'Trend Analysis', 'Model', 'Forecast', 'Validate'],
      deliverables: 'Market forecasts, scenario planning, trend reports'
    },
    {
      icon: <i className="fas fa-check-double text-primary text-xl"></i>,
      title: 'Investment Thesis Validation',
      description: 'Rigorous validation of investment hypotheses and market opportunities',
      workflow: ['Define', 'Test Market', 'Analyze', 'Validate', 'Recommend'],
      deliverables: 'Investment memos, market validation reports, risk assessments'
    },
    {
      icon: <i className="fas fa-book text-primary text-xl"></i>,
      title: 'Industry Research Reports',
      description: 'Comprehensive industry studies and sector analysis',
      workflow: ['Scope', 'Research', 'Analyze', 'Write', 'QA Review'],
      deliverables: 'Industry reports, sector overviews, market studies'
    },
    {
      icon: <i className="fas fa-project-diagram text-primary text-xl"></i>,
      title: 'Customizable M&A Tracking Solutions',
      description: 'Tailored M&A market monitoring and deal tracking systems',
      workflow: ['Design', 'Implement', 'Train', 'Monitor', 'Update'],
      deliverables: 'Custom dashboards, tracking systems, regular updates'
    }
  ];

  const specializedServices = [
    {
      icon: <i className="fas fa-seedling text-primary text-xl"></i>,
      title: 'Digital Agriculture Analytics',
      description: 'Specialized research in agricultural technology and digital farming solutions',
      workflow: ['Sector Analysis', 'Tech Assessment', 'Market Size', 'Opportunity Map'],
      deliverables: 'AgTech reports, market assessments, investment opportunities'
    },
    {
      icon: <i className="fas fa-broadcast-tower text-primary text-xl"></i>,
      title: 'AI in Telecom Research',
      description: 'Advanced research on artificial intelligence applications in telecommunications',
      workflow: ['Tech Review', 'Use Cases', 'Market Assess', 'Implementation'],
      deliverables: 'AI-Telecom reports, use case studies, market opportunities'
    }
  ];

  return (
    <div className="pt-20" data-testid="services-page">
      {/* Hero Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-6">
            Our Service <span className="text-accent">Excellence</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            17 specialized services across four core pillars, delivering institutional-grade research and analytics with measurable impact
          </p>
        </div>
      </section>

      {/* Research & Analytics Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-12">
            <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mr-4">
              <i className="fas fa-chart-bar text-primary text-2xl"></i>
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary">Research & Analytics Services</h2>
              <p className="text-muted-foreground">Data-driven insights for informed decision-making</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {researchServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Investment Banking Support */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-12">
            <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mr-4">
              <i className="fas fa-briefcase text-primary text-2xl"></i>
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary">Investment Banking Support</h2>
              <p className="text-muted-foreground">Transaction expertise from origination to closing</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {investmentBankingServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Business Support Solutions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-12">
            <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mr-4">
              <i className="fas fa-lightbulb text-primary text-2xl"></i>
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary">Business Support Solutions</h2>
              <p className="text-muted-foreground">Strategic planning and market intelligence</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {businessSupportServices.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Sector Coverage */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-12">
            <div className="w-16 h-16 bg-accent rounded-xl flex items-center justify-center mr-4">
              <i className="fas fa-microchip text-primary text-2xl"></i>
            </div>
            <div>
              <h2 className="text-3xl font-serif font-bold text-primary">Specialized Sector Coverage</h2>
              <p className="text-muted-foreground">Deep expertise in emerging technology sectors</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {specializedServices.map((service, index) => (
              <ServiceCard key={index} {...service} className="lg:p-8" />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-bold mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Let's discuss how our specialized services can drive measurable outcomes for your organization
          </p>
          <a 
            href="/#contact" 
            className="btn-primary bg-accent text-primary px-8 py-4 rounded-lg font-semibold text-lg inline-flex items-center"
            data-testid="discuss-requirements-button"
          >
            Discuss Your Requirements
            <i className="fas fa-arrow-right ml-2"></i>
          </a>
        </div>
      </section>
    </div>
  );
}
