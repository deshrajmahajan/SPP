import { useState } from 'react';

export default function InsightsPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const insights = [
    {
      category: 'market-trends',
      title: 'Asia-Pacific Fintech Investment Trends Q4 2024',
      description: 'Comprehensive analysis of fintech funding patterns, key sectors, and emerging opportunities across APAC markets.',
      readTime: '5 min read',
      date: 'December 2024',
      image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Market Report'
    },
    {
      category: 'industry-analysis',
      title: 'Digital Agriculture: Investment Opportunities in Emerging Markets',
      description: 'Deep-dive into AgTech valuations, market sizing, and strategic investment themes for 2025.',
      readTime: '12 min read',
      date: 'November 2024',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Industry Analysis'
    },
    {
      category: 'technology',
      title: 'AI Transformation in Telecom: GCC Market Insights',
      description: 'Strategic analysis of AI adoption in telecommunications across Middle Eastern markets and investment implications.',
      readTime: '8 min read',
      date: 'November 2024',
      image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Trend Analysis'
    },
    {
      category: 'methodology',
      title: 'Our Approach to M&A Due Diligence: A Framework',
      description: 'Detailed overview of our proprietary due diligence methodology covering financial, commercial, and operational analysis.',
      readTime: '10 min read',
      date: 'December 2023',
      image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Methodology'
    },
    {
      category: 'regional-focus',
      title: 'GCC Investment Banking Trends: 2024 Outlook',
      description: 'Analysis of deal flow, sector preferences, and regulatory changes shaping the Gulf region\'s investment banking landscape.',
      readTime: '7 min read',
      date: 'December 2023',
      image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Regional Focus'
    },
    {
      category: 'case-studies',
      title: 'How We Helped a PE Firm 3x Portfolio Company Revenue',
      description: 'Success story showcasing our market intelligence and strategic planning capabilities in driving portfolio company growth.',
      readTime: '6 min read',
      date: 'December 2023',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      type: 'Case Study'
    }
  ];

  const filters = [
    { id: 'all', label: 'All Insights' },
    { id: 'market-trends', label: 'Market Trends' },
    { id: 'industry-analysis', label: 'Industry Reports' },
    { id: 'case-studies', label: 'Case Studies' },
    { id: 'methodology', label: 'Methodology' }
  ];

  const filteredInsights = activeFilter === 'all' 
    ? insights 
    : insights.filter(insight => insight.category === activeFilter);

  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement newsletter subscription
    setIsSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setIsSubscribed(false);
    }, 3000);
  };

  return (
    <div className="pt-20" data-testid="insights-page">
      {/* Hero Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-serif font-bold mb-6">
            Insights & <span className="text-accent">Thought Leadership</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            Stay ahead with our latest market intelligence and industry analysis from our research team
          </p>
        </div>
      </section>

      {/* Content Filters */}
      <section className="py-12 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                  activeFilter === filter.id
                    ? 'bg-accent text-primary'
                    : 'bg-white text-muted-foreground hover:bg-accent hover:text-primary'
                }`}
                data-testid={`filter-${filter.id}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Insights */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {filteredInsights.map((insight, index) => (
              <article key={index} className="bg-white rounded-xl overflow-hidden shadow-lg border border-border hover-lift" data-testid={`insight-${index}`}>
                <img 
                  src={insight.image} 
                  alt={insight.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs bg-accent bg-opacity-20 text-accent px-3 py-1 rounded-full font-semibold">
                      {insight.type}
                    </span>
                    <span className="text-xs text-muted-foreground">{insight.readTime}</span>
                  </div>
                  <h3 className="text-xl font-serif font-bold text-primary mb-3">
                    {insight.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {insight.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="text-xs text-muted-foreground">{insight.date}</div>
                    <a 
                      href="#" 
                      className="text-accent font-semibold inline-flex items-center hover:underline"
                      data-testid={`read-insight-${index}`}
                    >
                      Read More
                      <i className="fas fa-arrow-right ml-2"></i>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-serif font-bold mb-4">Stay Informed with Weekly Insights</h3>
            <p className="text-gray-300 mb-8">
              Get exclusive market intelligence, industry reports, and investment trends delivered to your inbox.
            </p>
            
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address" 
                className="flex-1 px-6 py-3 rounded-lg bg-white text-primary focus:outline-none focus:ring-2 focus:ring-accent" 
                required
                data-testid="newsletter-email-input"
              />
              <button 
                type="submit" 
                className="btn-primary bg-accent text-primary px-8 py-3 rounded-lg font-semibold whitespace-nowrap"
                data-testid="newsletter-subscribe-button"
              >
                {isSubscribed ? (
                  <>
                    <i className="fas fa-check mr-2"></i>
                    Subscribed!
                  </>
                ) : (
                  'Subscribe Now'
                )}
              </button>
            </form>
            
            <p className="text-xs text-gray-400 mt-4">
              By subscribing, you agree to our Privacy Policy and Terms of Service
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
