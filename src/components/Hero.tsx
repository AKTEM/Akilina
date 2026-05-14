import { ArrowRight, ChevronDown, Globe, Package, Truck, Users } from 'lucide-react';

const services = [
  { icon: Truck, label: 'Logistics Solutions' },
  { icon: Package, label: 'Procurement' },
  { icon: Globe, label: 'Import & Export' },
  { icon: Users, label: 'Outsourcing' },
];

const stats = [
  { value: '6', label: 'Geo-Political Zones', suffix: '+' },
  { value: '10', label: 'Years Experience', suffix: '+' },
  { value: '500', label: 'Clients Served', suffix: '+' },
  { value: '100', label: 'Project Success', suffix: '%' },
];

export default function Hero() {
  const scrollToNext = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToServices = () => {
    const el = document.querySelector('#services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Logistics and shipping containers"
          className="w-full h-full object-cover object-center"
        />
        {/* Multi-layered overlay for sophisticated look */}
        <div className="absolute inset-0 bg-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
        {/* Red accent gradient on right edge */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-brand-red/10 to-transparent" />
        {/* Subtle texture overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 3px)',
          }}
        />
      </div>

      {/* Floating decorative elements */}
      <div className="absolute top-1/4 right-[15%] w-64 h-64 rounded-full border border-brand-red/20 animate-float opacity-30 hidden xl:block" />
      <div
        className="absolute top-1/3 right-[20%] w-40 h-40 rounded-full border border-brand-red/15 animate-float opacity-20 hidden xl:block"
        style={{ animationDelay: '-3s' }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-28 lg:py-0">
          <div className="max-w-3xl">
            {/* Eyebrow label */}
            <div
              className="inline-flex items-center gap-2 mb-6 animate-slide-right"
              style={{ animationFillMode: 'both' }}
            >
              <div className="flex items-center gap-1.5 bg-brand-red/20 backdrop-blur-sm border border-brand-red/30 rounded-full px-4 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-red-light animate-pulse" />
                <span className="text-xs font-semibold tracking-widest uppercase text-brand-red-light">
                  RC Number 880162
                </span>
              </div>
            </div>

            {/* Main Headline */}
            <h1
              className="font-display font-black text-white leading-[1.1] mb-6 animate-fade-up"
              style={{ animationDelay: '150ms', animationFillMode: 'both' }}
            >
              <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
                Delivering
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-gradient-red">
                World-Class
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
                Logistics &
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-6xl xl:text-7xl">
                Procurement
              </span>
            </h1>

            {/* Red accent line */}
            <div
              className="flex items-center gap-4 mb-8 animate-fade-up"
              style={{ animationDelay: '300ms', animationFillMode: 'both' }}
            >
              <div className="h-1 w-16 bg-brand-red rounded-full" />
              <div className="h-px w-8 bg-brand-red/40 rounded-full" />
            </div>

            {/* Description */}
            <p
              className="text-gray-300 text-base lg:text-lg leading-relaxed max-w-xl mb-10 animate-fade-up"
              style={{ animationDelay: '400ms', animationFillMode: 'both' }}
            >
              An indigenous Nigerian company offering professional services in Logistics,
              Procurement, Import & Export, and Outsourcing — anchored on professionalism
              and driven by passion for excellence.
            </p>

            {/* CTA Buttons */}
            <div
              className="flex flex-wrap gap-4 mb-14 animate-fade-up"
              style={{ animationDelay: '500ms', animationFillMode: 'both' }}
            >
              <button onClick={scrollToContact} className="btn-primary text-sm lg:text-base px-8 py-3.5 shadow-red-glow">
                Contact Us Today
                <ArrowRight size={16} />
              </button>
              <button onClick={scrollToServices} className="btn-outline text-sm lg:text-base px-8 py-3.5">
                Explore Services
              </button>
            </div>

            {/* Service pills */}
            <div
              className="flex flex-wrap gap-2 animate-fade-up"
              style={{ animationDelay: '600ms', animationFillMode: 'both' }}
            >
              {services.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 glass-light rounded-full px-4 py-2 text-xs font-medium text-white/85 hover:text-white hover:border-brand-red/50 transition-all duration-200 cursor-default"
                >
                  <Icon size={12} className="text-brand-red-light flex-shrink-0" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="bg-black/50 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10">
              {stats.map(({ value, label, suffix }) => (
                <div key={label} className="px-6 py-5 text-center">
                  <div className="font-display font-black text-2xl lg:text-3xl text-white">
                    {value}
                    <span className="text-brand-red">{suffix}</span>
                  </div>
                  <div className="text-xs text-gray-400 mt-0.5 tracking-wide">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-28 md:bottom-24 right-8 z-10 flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors duration-200 group hidden md:flex"
      >
        <span className="text-[10px] tracking-widest uppercase rotate-90 origin-center mb-2">Scroll</span>
        <ChevronDown size={16} className="animate-bounce" />
      </button>

      {/* Vertical accent line */}
      <div className="absolute left-8 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-center gap-3 z-10">
        <div className="w-px h-24 bg-gradient-to-b from-transparent to-brand-red/60" />
        <div className="w-1.5 h-1.5 rounded-full bg-brand-red" />
        <div className="w-px h-24 bg-gradient-to-b from-brand-red/60 to-transparent" />
      </div>
    </section>
  );
}
