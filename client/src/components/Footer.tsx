import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-16" data-testid="main-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-primary font-serif text-2xl font-bold">SP</span>
              </div>
              <div>
                <div className="text-white font-serif text-xl font-bold leading-tight">Sampad Prudentia</div>
                <div className="text-accent text-xs font-medium tracking-wide">Partners</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm mb-6 leading-relaxed">
              Delivering institutional-grade research and analytics to global financial institutions across 15+ time zones.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://www.linkedin.com/company/sampadprudentia/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white bg-opacity-10 rounded-lg flex items-center justify-center hover:bg-accent hover:text-primary transition-all"
                data-testid="linkedin-link"
              >
                <i className="fab fa-linkedin text-lg"></i>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Our Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors">Market Research & Analysis</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors">Financial Modeling</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors">M&A Support</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors">Due Diligence</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors">Strategic Consulting</Link></li>
              <li><Link href="/services" className="text-gray-300 hover:text-accent transition-colors">View All Services →</Link></li>
            </ul>
          </div>

          {/* Client Segments */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Client Segments</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/client-segments" className="text-gray-300 hover:text-accent transition-colors">Investment Banks</Link></li>
              <li><Link href="/client-segments" className="text-gray-300 hover:text-accent transition-colors">Private Equity Firms</Link></li>
              <li><Link href="/client-segments" className="text-gray-300 hover:text-accent transition-colors">Venture Capital</Link></li>
              <li><Link href="/client-segments" className="text-gray-300 hover:text-accent transition-colors">Corporate Clients</Link></li>
              <li><Link href="/case-studies" className="text-gray-300 hover:text-accent transition-colors">Success Stories</Link></li>
              <li><Link href="/insights" className="text-gray-300 hover:text-accent transition-colors">Thought Leadership</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-serif font-bold mb-6">Get In Touch</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt text-accent mr-3 mt-1"></i>
                <span className="text-gray-300">New Delhi, India<br/>Global Operations</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-globe text-accent mr-3 mt-1"></i>
                <span className="text-gray-300">Asia, North America, GCC</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-clock text-accent mr-3 mt-1"></i>
                <span className="text-gray-300">24/7 Support Available</span>
              </li>
              <li>
                <a
                  href="#contact"
                  className="inline-flex items-center text-accent hover:underline font-semibold"
                  data-testid="schedule-consultation-link"
                >
                  Schedule Consultation
                  <i className="fas fa-arrow-right ml-2"></i>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white border-opacity-20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              © 2024 Sampad Prudentia Partners. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">Terms of Service</a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">Cookie Policy</a>
              <a href="#" className="text-gray-400 hover:text-accent transition-colors">Compliance</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
