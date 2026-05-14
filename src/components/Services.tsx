import { useState } from 'react';
import { Truck, ShoppingCart, Globe, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const services = [
  {
    id: 'logistics',
    icon: Truck,
    label: 'Logistics',
    title: 'End-to-End Logistics Solutions',
    description:
      'Our logistics services are customized to specific customer needs. We apply proven project management processes in providing solutions that complete the supply chain efficiently — carrying out all projects within scope, time, and budget without compromising quality.',
    features: [
      'Import and Duty Finance',
      'Freight Forwarding (Air & Sea)',
      'Courier Services (Door-to-Door)',
      'Bulk Cargo Shipment',
      'Import Consultancy Services',
      'Customs Clearance',
      'Haulage Services',
      'Warehousing Services',
    ],
    image: 'https://images.pexels.com/photos/2226458/pexels-photo-2226458.jpeg?auto=compress&cs=tinysrgb&w=900',
    note: 'We facilitate competitive advantages for clients, helping them become more efficient while eliminating excess clearance and duty payments.',
  },
  {
    id: 'procurement',
    icon: ShoppingCart,
    label: 'Procurement',
    title: 'Strategic Procurement Services',
    description:
      'Akilina provides efficient and effective procurement solutions. Through our strategic partnerships and financial strength, we ensure clients\' orders are fulfilled promptly, enabling them to focus on the core aspects of their businesses.',
    features: [
      'Office Furniture & Equipment',
      'Stationery Supplies',
      'Appliances',
      'Industrial Machines & Equipment',
      'Specialized Business Supplies',
      'Local & International Sourcing',
      'Quality Assurance & Control',
      'Supply Chain Management',
    ],
    image: 'https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=900',
    note: 'We source and procure the best products for our clients while maintaining the highest standards of quality and affordability.',
  },
  {
    id: 'import-export',
    icon: Globe,
    label: 'Import & Export',
    title: 'Import & Export Operations',
    description:
      'We engage in the export of cash crops and commodities to the international market. With a passion for business and economic growth, Akilina seeks to take advantage of the emerging export market by making local commodities available globally.',
    features: [
      'Charcoal Export',
      'Spices & Herbs',
      'Cashew Nuts',
      'Lead Ore',
      'Commodity Trading',
      'Export Documentation',
      'International Market Access',
      'Trade Compliance Advisory',
    ],
    image: 'https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=900',
    note: 'Making local commodities available to the international market and contributing to Nigeria\'s economic growth.',
  },
  {
    id: 'outsourcing',
    icon: Users,
    label: 'Outsourcing',
    title: 'HR & Outsourcing Solutions',
    description:
      'At Akilina, we provide professional HR consulting and outsourcing solutions for companies. We select the most suitable candidates based on our clients\' specific requirements through a robust and efficient recruitment process.',
    features: [
      'Talent Acquisition & Recruitment',
      'HR Consulting',
      'Workforce Management',
      'Training & Development',
      'Staff Redeployment',
      'Contract Staffing',
      'Executive Search',
      'Performance Management',
    ],
    image: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=900',
    note: 'We recruit, train, and redeploy only the best professionals to help organizations achieve their business goals.',
  },
];

export default function Services() {
  const [activeTab, setActiveTab] = useState(services[0].id);
  const { ref, inView } = useInView(0.05);

  const activeService = services.find(s => s.id === activeTab)!;

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-white dark:bg-brand-dark transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          ref={ref as React.RefObject<HTMLDivElement>}
          className={`text-center max-w-2xl mx-auto mb-14 transition-all duration-700 ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="red-accent-line" />
            <span className="text-brand-red dark:text-brand-red-light text-xs font-bold uppercase tracking-widest">
              Our Services
            </span>
            <div className="red-accent-line" />
          </div>
          <h2 className="section-title text-gray-900 dark:text-white mb-4">
            Comprehensive Business{' '}
            <span className="text-gradient-red">Solutions</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            From freight forwarding to talent acquisition, we deliver integrated solutions
            designed to move your business forward with precision and excellence.
          </p>
        </div>

        {/* Service Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {services.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-sm transition-all duration-200 ${
                activeTab === id
                  ? 'bg-brand-red text-white shadow-red-glow-sm'
                  : 'bg-gray-100 dark:bg-brand-dark-2 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-brand-dark-3 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              <Icon size={15} />
              {label}
            </button>
          ))}
        </div>

        {/* Active Service Detail */}
        <div
          key={activeTab}
          className="grid lg:grid-cols-2 gap-10 xl:gap-16 items-center animate-fade-in"
        >
          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="red-accent-line" />
            </div>
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-gray-900 dark:text-white mb-5">
              {activeService.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              {activeService.description}
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-8">
              {activeService.features.map(feature => (
                <div key={feature} className="flex items-center gap-2.5">
                  <CheckCircle size={15} className="text-brand-red flex-shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                </div>
              ))}
            </div>

            {/* Note */}
            <div className="p-4 bg-brand-red/5 dark:bg-brand-red/10 border-l-4 border-brand-red rounded-r-sm">
              <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">
                {activeService.note}
              </p>
            </div>

            <button
              onClick={() => {
                const el = document.querySelector('#contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-8 btn-primary"
            >
              Enquire About This Service
              <ArrowRight size={16} />
            </button>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="rounded-sm overflow-hidden shadow-2xl dark:shadow-dark-lg">
              <img
                src={activeService.image}
                alt={activeService.title}
                className="w-full h-64 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/30" />
            </div>
            {/* Icon overlay */}
            <div className="absolute -bottom-5 -left-5 w-16 h-16 bg-brand-red rounded-sm flex items-center justify-center shadow-red-glow">
              <activeService.icon size={28} className="text-white" />
            </div>
            {/* Decorative corner */}
            <div className="absolute -top-3 -right-3 w-10 h-10 border-r-4 border-t-4 border-brand-red/60 rounded-tr-sm" />
          </div>
        </div>
      </div>
    </section>
  );
}
