import { useState } from 'react';
import { MapPin, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { useInView } from '../hooks/useInView';
import MapComponent from './MapComponent';

const contactPoints = [
  {
    icon: MapPin,
    label: 'Head Office',
    value: 'Lagos, Nigeria',
    sub: 'Nationwide operations across all six geo-political zones',
  },
  {
    icon: Mail,
    label: 'General Enquiries',
    value: 'info@akilinanigeria.com',
    sub: 'For general questions about our services',
    href: 'mailto:info@akilinanigeria.com',
  },
  {
    icon: Mail,
    label: 'Business Development',
    value: 'sales@akilinanigeria.com',
    sub: 'Head, Business Intelligence & Sales',
    href: 'mailto:sales@akilinanigeria.com',
  },
];

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

export default function Contact() {
  const { ref, inView } = useInView(0.05);
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    setStatus('success');
    setForm({ name: '', email: '', company: '', service: '', message: '' });
    setTimeout(() => setStatus('idle'), 5000);
  };

  return (
    <section
      id="contact"
      className="py-20 lg:py-28 bg-white dark:bg-brand-dark transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="red-accent-line" />
            <span className="text-brand-red dark:text-brand-red-light text-xs font-bold uppercase tracking-widest">
              Contact Us
            </span>
            <div className="red-accent-line" />
          </div>
          <h2 className="section-title text-gray-900 dark:text-white mb-4">
            Let's Work{' '}
            <span className="text-gradient-red">Together</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            Ready to streamline your logistics and procurement? Reach out to our team today
            and let us deliver world-class solutions tailored to your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 xl:gap-16">
          {/* Contact Info */}
          <div
            className={`lg:col-span-2 transition-all duration-700 delay-150 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="space-y-5 mb-10">
              {contactPoints.map(({ icon: Icon, label, value, sub, href }) => (
                <div
                  key={label}
                  className="flex items-start gap-4 p-5 bg-gray-50 dark:bg-brand-dark-2 rounded-sm border border-gray-100 dark:border-gray-800 hover:border-brand-red/30 card-hover"
                >
                  <div className="w-11 h-11 bg-brand-red/10 rounded-sm flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-brand-red" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-widest text-brand-red dark:text-brand-red-light mb-1">
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        className="font-semibold text-gray-900 dark:text-white hover:text-brand-red dark:hover:text-brand-red-light transition-colors duration-200 text-sm break-all"
                      >
                        {value}
                      </a>
                    ) : (
                      <div className="font-semibold text-gray-900 dark:text-white text-sm">
                        {value}
                      </div>
                    )}
                    <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Google Map */}
            <div className="map-container relative rounded-sm overflow-hidden h-96 bg-gray-200 dark:bg-brand-dark-2 shadow-lg dark:shadow-dark-lg group border border-gray-200 dark:border-gray-800">
              <div className="w-full h-full relative">
                {/* Map Component */}
                <MapComponent center={{ lat: 6.5244, lng: 3.3792 }} zoom={13} />

                {/* Subtle animated pulse ring around map on hover */}
                <div className="absolute inset-0 pointer-events-none border-2 border-brand-red/0 group-hover:border-brand-red/20 rounded-sm transition-colors duration-300" />
              </div>

              {/* Location Badge Overlay - animated */}
              <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pointer-events-auto z-10">
                <div className="bg-white/95 dark:bg-brand-dark-2/95 backdrop-blur-md shadow-xl rounded-sm px-4 py-3 border border-gray-100 dark:border-gray-800 flex items-center gap-3 animate-slide-right hover:shadow-red-glow-sm transition-shadow duration-300">
                  <div className="flex items-center justify-center w-9 h-9 bg-brand-red rounded-full shadow-red-glow-sm flex-shrink-0 animate-pulse">
                    <MapPin size={16} className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-xs text-gray-900 dark:text-white uppercase tracking-widest leading-tight">
                      Head Office
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400 font-medium">Lagos, Nigeria</div>
                  </div>
                </div>

                {/* Logistics status indicators */}
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="bg-green-500/90 text-white text-[10px] font-black px-3 py-1.5 rounded-sm shadow-lg animate-bounce">
                    OPERATIONAL
                  </div>
                  <div className="hidden xs:inline-block text-[10px] font-semibold text-white bg-brand-red/80 px-2 py-1 rounded-sm shadow-red-glow-sm">
                    NATIONWIDE
                  </div>
                </div>
              </div>

              {/* Top corner accent */}
              <div className="absolute top-3 right-3 w-6 h-6 border-r-2 border-t-2 border-brand-red/40 rounded-tr-sm pointer-events-none z-20" />

              {/* Bottom corner accent */}
              <div className="absolute bottom-3 left-3 w-6 h-6 border-l-2 border-b-2 border-brand-red/40 rounded-bl-sm pointer-events-none z-20" />
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`lg:col-span-3 transition-all duration-700 delay-300 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            <div className="bg-gray-50 dark:bg-brand-dark-2 rounded-sm border border-gray-100 dark:border-gray-800 p-8">
              <h3 className="font-display font-bold text-xl text-gray-900 dark:text-white mb-6">
                Send Us a Message
              </h3>

              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={32} className="text-green-600" />
                  </div>
                  <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-2">
                    Message Sent!
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm max-w-sm">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 text-sm bg-white dark:bg-brand-dark border border-gray-200 dark:border-gray-700 rounded-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-brand-red dark:focus:border-brand-red transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="w-full px-4 py-3 text-sm bg-white dark:bg-brand-dark border border-gray-200 dark:border-gray-700 rounded-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-brand-red dark:focus:border-brand-red transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Your Company Ltd"
                        className="w-full px-4 py-3 text-sm bg-white dark:bg-brand-dark border border-gray-200 dark:border-gray-700 rounded-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-brand-red dark:focus:border-brand-red transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                        Service of Interest
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 text-sm bg-white dark:bg-brand-dark border border-gray-200 dark:border-gray-700 rounded-sm text-gray-900 dark:text-white focus:outline-none focus:border-brand-red dark:focus:border-brand-red transition-colors duration-200 appearance-none"
                      >
                        <option value="">Select a service...</option>
                        <option value="logistics">Logistics Solutions</option>
                        <option value="procurement">Procurement Services</option>
                        <option value="import-export">Import & Export</option>
                        <option value="outsourcing">Outsourcing Services</option>
                        <option value="freight">Freight Forwarding</option>
                        <option value="customs">Customs Clearance</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wide mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your needs and how we can help..."
                      className="w-full px-4 py-3 text-sm bg-white dark:bg-brand-dark border border-gray-200 dark:border-gray-700 rounded-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-brand-red dark:focus:border-brand-red transition-colors duration-200 resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 text-red-500 text-sm">
                      <AlertCircle size={16} />
                      Something went wrong. Please try again or email us directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full btn-primary justify-center py-4 disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </span>
                    ) : (
                      <>
                        Send Message
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
