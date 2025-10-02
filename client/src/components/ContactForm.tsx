import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    clientType: '',
    serviceInterest: '',
    projectDetails: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // TODO: Implement actual form submission logic
    setTimeout(() => {
      alert('Thank you for your interest! Our team will contact you shortly.');
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        clientType: '',
        serviceInterest: '',
        projectDetails: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section id="contact" className="py-20 bg-white" data-testid="contact-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Contact Information */}
          <div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-6 relative">
              Let's Transform Your<br/>Financial Decisions
              <div className="absolute left-0 -bottom-4 w-16 h-1 bg-accent"></div>
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Partner with us to unlock institutional-grade insights and measurable business outcomes. Our team is ready to support your next strategic initiative.
            </p>

            {/* Contact Methods */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <i className="fas fa-map-marker-alt text-accent text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">Global Headquarters</h4>
                  <p className="text-muted-foreground">New Delhi, India</p>
                  <p className="text-sm text-muted-foreground">Serving clients across Asia, North America & GCC</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <i className="fas fa-clock text-accent text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">24/7 Support</h4>
                  <p className="text-muted-foreground">Round-the-clock availability</p>
                  <p className="text-sm text-muted-foreground">15+ time zones coverage</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="w-12 h-12 bg-accent bg-opacity-20 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                  <i className="fab fa-linkedin text-accent text-xl"></i>
                </div>
                <div>
                  <h4 className="font-semibold text-primary mb-1">Connect on LinkedIn</h4>
                  <a 
                    href="https://www.linkedin.com/company/sampadprudentia/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-accent hover:underline"
                    data-testid="linkedin-contact-link"
                  >
                    linkedin.com/company/sampadprudentia
                  </a>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-4 bg-muted rounded-lg">
                <i className="fas fa-shield-alt text-accent text-2xl mb-2"></i>
                <p className="text-xs font-semibold text-muted-foreground">Data Security</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <i className="fas fa-certificate text-accent text-2xl mb-2"></i>
                <p className="text-xs font-semibold text-muted-foreground">ISO Compliant</p>
              </div>
              <div className="text-center p-4 bg-muted rounded-lg">
                <i className="fas fa-award text-accent text-2xl mb-2"></i>
                <p className="text-xs font-semibold text-muted-foreground">Industry Leader</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="bg-muted rounded-2xl border-0">
            <CardContent className="p-8 lg:p-10">
              <h3 className="text-2xl font-serif font-bold text-primary mb-6">Start Your Project</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">First Name *</label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                      data-testid="first-name-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">Last Name *</label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                      required
                      data-testid="last-name-input"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Work Email *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                    data-testid="email-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Company *</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                    data-testid="company-input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Client Type *</label>
                  <select
                    name="clientType"
                    value={formData.clientType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                    data-testid="client-type-select"
                  >
                    <option value="">Select client type</option>
                    <option value="investment-bank">Investment Bank</option>
                    <option value="pe-vc">Private Equity / Venture Capital</option>
                    <option value="corporate">Corporate / Strategic</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Service Interest *</label>
                  <select
                    name="serviceInterest"
                    value={formData.serviceInterest}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                    required
                    data-testid="service-interest-select"
                  >
                    <option value="">Select service</option>
                    <option value="market-research">Market Research & Analysis</option>
                    <option value="financial-modeling">Financial Modeling</option>
                    <option value="ma-support">M&A Support</option>
                    <option value="due-diligence">Due Diligence</option>
                    <option value="strategic-consulting">Strategic Consulting</option>
                    <option value="other">Other / Multiple Services</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-primary mb-2">Project Details</label>
                  <textarea
                    name="projectDetails"
                    value={formData.projectDetails}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-accent"
                    placeholder="Tell us about your project requirements..."
                    data-testid="project-details-textarea"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full bg-accent text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-accent/90"
                  data-testid="submit-inquiry-button"
                >
                  {isSubmitting ? (
                    <>
                      <i className="fas fa-spinner fa-spin mr-2"></i>
                      Submitting...
                    </>
                  ) : (
                    <>
                      Submit Inquiry
                      <i className="fas fa-paper-plane ml-2"></i>
                    </>
                  )}
                </Button>

                <p className="text-xs text-muted-foreground text-center">
                  By submitting this form, you agree to our{' '}
                  <a href="#" className="text-accent hover:underline">Privacy Policy</a>
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
