import { useRef } from 'react';
import { CheckCircle, Globe, Award, Users } from 'lucide-react';
import { useInView } from '../hooks/useInView';

const highlights = [
  'Registered under CAC with RC Number 880162',
  'International partnerships and global reach',
  'Representation in all six geo-political zones of Nigeria',
  'Customer-first philosophy embedded in every service',
  'Committed to scope, time, and budget without compromising quality',
];

const pillars = [
  {
    icon: Globe,
    title: 'Global Reach',
    desc: 'Strategic international partnerships that extend our capabilities beyond borders.',
  },
  {
    icon: Award,
    title: 'Proven Excellence',
    desc: 'A consistent track record of delivering world-class services that exceed expectations.',
  },
  {
    icon: Users,
    title: 'People First',
    desc: 'Customer convenience and comfort are integral to our service philosophy.',
  },
];

export default function About() {
  const { ref: sectionRef, inView } = useInView(0.1);
  const { ref: imgRef, inView: imgInView } = useInView(0.1);

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-white dark:bg-brand-dark transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-20 items-center">
          {/* Left: Image Block */}
          <div
            ref={imgRef as React.RefObject<HTMLDivElement>}
            className={`relative transition-all duration-700 ${imgInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}
          >
            <div className="relative rounded-sm overflow-hidden shadow-2xl">
              <img
                src="https://images.pexels.com/photos/906494/pexels-photo-906494.jpeg?auto=compress&cs=tinysrgb&w=900"
                alt="Cargo ship at port"
                className="w-full h-80 lg:h-[520px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-brand-red text-white p-6 rounded-sm shadow-red-glow w-44 text-center">
              <div className="font-display font-black text-4xl leading-none">10+</div>
              <div className="text-xs font-medium mt-1 uppercase tracking-widest opacity-90">
                Years of Professional Service
              </div>
            </div>

            {/* Decorative frame corner */}
            <div className="absolute -top-4 -left-4 w-16 h-16 border-l-4 border-t-4 border-brand-red rounded-tl-sm" />
            <div className="absolute -bottom-4 left-8 w-10 h-10 bg-brand-gold/30 rounded-sm" />
          </div>

          {/* Right: Content */}
          <div
            ref={sectionRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-700 delay-200 ${inView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}
          >
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <div className="red-accent-line" />
              <span className="text-brand-red dark:text-brand-red-light text-xs font-bold uppercase tracking-widest">
                Who We Are
              </span>
            </div>

            <h2 className="section-title text-gray-900 dark:text-white mb-6">
              An Indigenous Company Built for{' '}
              <span className="text-gradient-red">Excellence</span>
            </h2>

            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Akilina Nigeria Limited is a procurement and logistics service company registered
              under the Companies and Allied Matters Act 1990. A multi-faceted corporation
              driven by a strong passion for excellence, our activities are anchored on
              professionalism.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-8">
              Our partnership on the international scene and representation in the six
              geo-political zones of Nigeria have strategically positioned us to better serve
              our customers at all times, anywhere, and in every condition.
            </p>

            {/* Highlights */}
            <ul className="space-y-3 mb-10">
              {highlights.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle
                    size={18}
                    className="text-brand-red mt-0.5 flex-shrink-0"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                </li>
              ))}
            </ul>

            {/* Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="p-4 bg-gray-50 dark:bg-brand-dark-2 rounded-sm border border-gray-100 dark:border-gray-800 hover:border-brand-red/30 card-hover"
                >
                  <div className="w-9 h-9 bg-brand-red/10 rounded-sm flex items-center justify-center mb-3">
                    <Icon size={18} className="text-brand-red" />
                  </div>
                  <div className="font-semibold text-sm text-gray-900 dark:text-white mb-1">{title}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
