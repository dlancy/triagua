import React, { useState } from 'react';
import { Droplet, Zap, Beaker, FileCheck, Mail, Phone, MapPin, ChevronRight, Menu, X } from 'lucide-react';

const ConsultingWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const navigation = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects & Expertise' },
    { id: 'contact', label: 'Contact' }
  ];

  const services = [
    {
      icon: <Droplet className="w-12 h-12" />,
      title: "Water Sustainability",
      description: "Comprehensive water resource management, conservation strategies, and sustainable solutions for long-term water security."
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Renewable Energy",
      description: "Integration of clean energy solutions with water systems, hydropower assessments, and sustainable energy consulting."
    },
    {
      icon: <Beaker className="w-12 h-12" />,
      title: "Water Quality",
      description: "Advanced testing, monitoring, and remediation strategies to ensure safe, clean water for communities and ecosystems."
    },
    {
      icon: <FileCheck className="w-12 h-12" />,
      title: "Environmental Impact",
      description: "Thorough environmental assessments, compliance consulting, and mitigation strategies for sustainable development."
    }
  ];

  const projects = [
    {
      title: "Regional Water Conservation Initiative",
      year: "2024",
      description: "Developed and implemented a comprehensive water conservation strategy for a metropolitan area, reducing consumption by 30% while maintaining service quality.",
      impact: "15 million gallons saved annually"
    },
    {
      title: "Coastal Desalination Facility Assessment",
      year: "2023",
      description: "Conducted environmental impact assessment for proposed desalination plant, incorporating renewable energy integration and marine ecosystem protection.",
      impact: "Zero-emission operation design"
    },
    {
      title: "Agricultural Water Quality Program",
      year: "2023",
      description: "Implemented watershed-scale water quality monitoring and best management practices for sustainable agriculture across 50,000 acres.",
      impact: "40% reduction in runoff pollutants"
    },
    {
      title: "Municipal Renewable Energy Transition",
      year: "2022",
      description: "Designed hybrid solar-hydro system for water treatment facility, achieving energy independence and carbon neutrality.",
      impact: "100% renewable energy powered"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const renderHome = () => (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-teal-700 text-white py-32 px-6">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Sustainable Solutions for<br />
            <span className="text-teal-300">A Water-Secure Future</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl">
            Leading environmental consulting in water sustainability, renewable energy integration, and ecological impact assessment.
          </p>
          <button 
            onClick={() => setCurrentPage('contact')}
            className="bg-teal-400 text-blue-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-teal-300 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
          >
            Start Your Project <ChevronRight />
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-gray-900">Our Expertise</h2>
          <p className="text-center text-gray-600 text-lg mb-16 max-w-2xl mx-auto">
            Delivering innovative, science-based solutions for environmental challenges
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div 
                key={idx} 
                className="bg-gradient-to-br from-blue-50 to-teal-50 p-8 rounded-2xl hover:shadow-2xl transition-all duration-300 border border-blue-100 group hover:scale-105"
              >
                <div className="text-teal-600 mb-4 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-700 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-teal-600 to-blue-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Make an Impact?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Partner with experts who understand the critical intersection of water, energy, and environment.
          </p>
          <button 
            onClick={() => setCurrentPage('projects')}
            className="bg-white text-teal-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all shadow-lg"
          >
            View Our Projects
          </button>
        </div>
      </section>
    </div>
  );

  const renderProjects = () => (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-blue-800 to-teal-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Projects & History</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Proven track record of delivering sustainable, impactful solutions across diverse environmental challenges.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            {projects.map((project, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all border border-gray-200"
              >
                <div className="md:flex">
                  <div className="md:w-2/3 p-8">
                    <div className="flex items-center gap-4 mb-4">
                      <span className="bg-teal-100 text-teal-700 px-4 py-1 rounded-full text-sm font-semibold">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="text-3xl font-bold mb-4 text-gray-900">{project.title}</h3>
                    <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                      {project.description}
                    </p>
                  </div>
                  <div className="md:w-1/3 bg-gradient-to-br from-teal-500 to-blue-600 p-8 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl font-bold mb-2">Impact</div>
                      <div className="text-xl">{project.impact}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6 text-gray-900">Our Approach</h2>
          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <div>
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-teal-700">1</div>
              <h3 className="text-xl font-bold mb-2">Assessment</h3>
              <p className="text-gray-600">Comprehensive data collection and analysis</p>
            </div>
            <div>
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-blue-700">2</div>
              <h3 className="text-xl font-bold mb-2">Strategy</h3>
              <p className="text-gray-600">Tailored solutions backed by science</p>
            </div>
            <div>
              <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-teal-700">3</div>
              <h3 className="text-xl font-bold mb-2">Implementation</h3>
              <p className="text-gray-600">Expert execution and ongoing support</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  const renderContact = () => (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-teal-700 to-blue-800 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Let's Work Together</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Get in touch to discuss how we can help you achieve your environmental and sustainability goals.
          </p>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Send Us a Message</h2>
              {formSubmitted ? (
                <div className="bg-teal-50 border-2 border-teal-500 rounded-lg p-6 text-center">
                  <div className="text-5xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold text-teal-700 mb-2">Thank You!</h3>
                  <p className="text-gray-700">We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none text-gray-900"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none text-gray-900"
                      placeholder="your.email@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none text-gray-900"
                      placeholder="Your company name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="5"
                      className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-teal-500 focus:outline-none text-gray-900"
                      placeholder="Tell us about your project..."
                    ></textarea>
                  </div>
                  <button
                    onClick={handleSubmit}
                    className="w-full bg-gradient-to-r from-teal-600 to-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:from-teal-700 hover:to-blue-800 transition-all shadow-lg"
                  >
                    Send Message
                  </button>
                </div>
              )}
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold mb-6 text-gray-900">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-teal-100 p-3 rounded-lg">
                      <Mail className="w-6 h-6 text-teal-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                      <p className="text-gray-600">info@aquaenviro.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg">
                      <Phone className="w-6 h-6 text-blue-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Phone</h3>
                      <p className="text-gray-600">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="bg-teal-100 p-3 rounded-lg">
                      <MapPin className="w-6 h-6 text-teal-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">Office</h3>
                      <p className="text-gray-600">123 Sustainability Lane<br />Green City, ST 12345</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-600 to-teal-600 rounded-2xl shadow-lg p-8 text-white">
                <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>20+ years of combined expertise</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>Science-based, proven methodologies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>Comprehensive environmental solutions</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <ChevronRight className="w-5 h-5 mt-1 flex-shrink-0" />
                    <span>Commitment to sustainability</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-lg">
                <Droplet className="w-8 h-8 text-white" />
              </div>
              <span className="text-2xl font-bold text-gray-900">AquaEnviro</span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-8">
              {navigation.map(item => (
                <button
                  key={item.id}
                  onClick={() => setCurrentPage(item.id)}
                  className={`text-lg font-medium transition-colors ${
                    currentPage === item.id 
                      ? 'text-teal-600 border-b-2 border-teal-600' 
                      : 'text-gray-700 hover:text-teal-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-2">
              {navigation.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`block w-full text-left px-4 py-2 rounded-lg ${
                    currentPage === item.id 
                      ? 'bg-teal-50 text-teal-700 font-semibold' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Page Content */}
      {currentPage === 'home' && renderHome()}
      {currentPage === 'projects' && renderProjects()}
      {currentPage === 'contact' && renderContact()}

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-teal-500 to-blue-600 p-2 rounded-lg">
                  <Droplet className="w-6 h-6 text-white" />
                </div>
                <span className="text-xl font-bold">AquaEnviro</span>
              </div>
              <p className="text-gray-400">
                Leading the way in sustainable water and environmental solutions.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Services</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Water Sustainability</li>
                <li>Renewable Energy</li>
                <li>Water Quality</li>
                <li>Environmental Impact</li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Connect</h3>
              <ul className="space-y-2 text-gray-400">
                <li>info@aquaenviro.com</li>
                <li>+1 (555) 123-4567</li>
                <li>Green City, ST 12345</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AquaEnviro Consulting. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ConsultingWebsite;
