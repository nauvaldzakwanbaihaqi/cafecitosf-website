/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Coffee,
  MapPin,
  Clock,
  Star,
  ChevronRight,
  Instagram,
  Facebook,
  Mail,
  Menu as MenuIcon,
  X,
  Heart,
  Award,
  Smile,
  ArrowRight
} from 'lucide-react';

// --- Types ---
interface MenuItem {
  name: string;
  description: string;
  price: string;
  category: 'Coffee' | 'Signature' | 'Pastries';
}

interface Testimonial {
  name: string;
  city: string;
  rating: number;
  quote: string;
  service: string;
}

// --- Custom Hook for Scroll Animations ---
const useScrollAnimation = (threshold = 0.15) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, [threshold]);

  return { ref, isVisible };
};

// --- Data ---
const MENU_ITEMS: MenuItem[] = [
  { name: 'Latte', description: 'Silky steamed milk over our signature double espresso.', price: '$5.50', category: 'Coffee' },
  { name: 'Cappuccino', description: 'Equal parts espresso, steamed milk, and airy foam.', price: '$5.25', category: 'Coffee' },
  { name: 'Cortado', description: 'A balanced 1:1 ratio of espresso and warm milk.', price: '$4.75', category: 'Coffee' },
  { name: 'Honey Lavender Latte', description: 'Infused with organic lavender and local honey.', price: '$6.50', category: 'Signature' },
  { name: 'Mexican Mocha', description: 'Rich chocolate with a hint of cinnamon and spice.', price: '$6.25', category: 'Signature' },
  { name: 'Butter Croissant', description: 'Flaky, golden, and imported from a local French bakery.', price: '$4.50', category: 'Pastries' },
  { name: 'Almond Twice-Baked', description: 'Filled with rich frangipane and topped with sliced almonds.', price: '$5.75', category: 'Pastries' },
  { name: 'Glazed Old Fashioned', description: 'A classic, dense donut with a perfect vanilla glaze.', price: '$3.50', category: 'Pastries' },
];

const TESTIMONIALS: Testimonial[] = [
  { name: 'Sarah L.', city: 'San Francisco', rating: 5, quote: "The best latte I've had in the city. It’s my go-to spot before heading to Union Square.", service: 'In-store' },
  { name: 'Marcus T.', city: 'Oakland', rating: 5, quote: "A true hidden gem. The atmosphere is so peaceful, perfect for getting an hour of work done.", service: 'Remote Work' },
  { name: 'Elena R.', city: 'San Francisco', rating: 5, quote: "The owner is incredibly kind. You can tell they really care about the quality of the beans.", service: 'Morning Coffee' },
  { name: 'David K.', city: 'San Jose', rating: 5, quote: "Found this place by accident and now I stop by every time I'm in the Tenderloin. Try the Mexican Mocha!", service: 'Takeaway' },
  { name: 'Jessica W.', city: 'San Francisco', rating: 5, quote: "Instagram-worthy and actually tastes good. The lavender latte is a dream.", service: 'Weekend Brunch' },
  { name: 'Brian M.', city: 'San Francisco', rating: 5, quote: "Consistent, high-quality espresso. No pretension, just great coffee.", service: 'Espresso' },
  { name: 'Chloe H.', city: 'Marin', rating: 5, quote: "The croissants are so fresh. It’s the perfect little urban escape.", service: 'Breakfast' },
  { name: 'Tom S.', city: 'San Francisco', rating: 5, quote: "Fast service even when it's busy. My daily ritual starts here.", service: 'Takeaway' },
  { name: 'Maya P.', city: 'San Francisco', rating: 5, quote: "Warm vibes and even warmer people. Cafecito is the heart of this neighborhood.", service: 'In-store' },
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/40 backdrop-blur-md py-4 shadow-sm border-b border-white/20' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-serif text-2xl font-bold tracking-tight text-coffee-brown">Cafecito</a>

        <div className="hidden md:flex items-center space-x-8">
          {['Menu', 'About', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-coffee-brown hover:text-terracotta transition-colors uppercase tracking-widest">{item}</a>
          ))}
          <button className="bg-coffee-brown text-warm-beige px-6 py-2 rounded-full text-sm font-medium hover:bg-terracotta hover:scale-105 transition-all duration-300">Visit Us</button>
        </div>

        <button className="md:hidden text-coffee-brown" onClick={() => setIsMobileMenuOpen(true)}>
          <MenuIcon size={24} />
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-coffee-brown z-60 flex flex-col items-center justify-center space-y-8"
          >
            <button className="absolute top-6 right-6 text-warm-beige" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={32} />
            </button>
            {['Menu', 'About', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setIsMobileMenuOpen(false)} className="text-warm-beige text-3xl font-serif italic">{item}</a>
            ))}
            <button className="bg-terracotta text-warm-beige px-8 py-3 rounded-full text-lg font-medium hover:scale-105 transition-transform duration-300">Visit Us</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1920"
        alt="Cozy coffee shop interior"
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-linear-to-b from-black/60 via-black/45 to-black/30" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl"
      >
        {/* Label with stagger animation */}
        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 10 }}
          animate={{ filter: 'blur(0)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="text-sm uppercase tracking-widest text-white/80 mb-4 font-medium"
        >
          Premium Coffee & Community
        </motion.p>

        {/* Main Headline with stagger animation */}
        <motion.h1
          initial={{ filter: 'blur(10px)', opacity: 0, y: 10 }}
          animate={{ filter: 'blur(0)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="text-5xl md:text-7xl text-white mb-4 leading-tight font-serif"
        >
          Where Great Coffee Meets Calm
        </motion.h1>

        {/* Subtext with stagger animation */}
        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 10 }}
          animate={{ filter: 'blur(0)', opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6, ease: 'easeOut' }}
          className="text-lg md:text-xl text-white/90 mb-6 font-light leading-relaxed max-w-xl"
        >
          Handcrafted espresso and a moment of peace in the heart of San Francisco.
        </motion.p>

        {/* Trust Signal */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7, ease: 'easeOut' }}
          className="flex items-center gap-3 mb-8 text-white/80 text-sm"
        >
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-4 h-4 fill-white" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>
          <span>⭐ 4.8 rating • Loved by locals</span>
        </motion.div>

        {/* CTA Buttons with stagger and hover animations */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.a
            href="#menu"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="bg-terracotta text-white px-8 py-4 rounded-full text-center font-medium hover:shadow-lg transition-all flex items-center justify-center gap-2 group"
          >
            Explore Menu <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </motion.a>
          <motion.a
            href="https://www.google.com/maps/place/Cafecito/@37.7850066,-122.4130964"
            target="_blank"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="bg-white/15 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full text-center font-medium hover:bg-white/25 transition-all"
          >
            Visit Cafecito
          </motion.a>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const TrustBadges = () => {
  const badges = [
    { icon: <Heart className="text-terracotta" />, title: "Locally Loved", desc: "A neighborhood favorite in the Tenderloin for over a decade." },
    { icon: <Coffee className="text-terracotta" />, title: "Freshly Roasted", desc: "Small-batch beans sourced from the world’s finest regions." },
    { icon: <Award className="text-terracotta" />, title: "Top-Rated in SF", desc: "Consistently ranked among the city's best hidden gems." },
    { icon: <Smile className="text-terracotta" />, title: "Personal Service", desc: "Where every cup is served with a genuine smile." },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {badges.map((badge, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
            className="flex flex-col items-center text-center space-y-4"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-warm-beige">
              {badge.icon}
            </div>
            <h3 className="text-lg font-bold text-coffee-brown">{badge.title}</h3>
            <p className="text-sm text-charcoal/70 leading-relaxed">{badge.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const BentoGrid = () => (
  <section id="about" className="py-24 bg-warm-beige">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="md:col-span-2 md:row-span-2 relative rounded-3xl overflow-hidden group"
        >
          <img
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=1200"
            alt="Cafecito interior"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-10">
            <h2 className="text-4xl md:text-5xl text-white font-serif italic mb-2">More than coffee — it’s your daily ritual.</h2>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="bg-white rounded-3xl p-8 flex flex-col justify-center space-y-4 shadow-sm border border-coffee-brown/5"
        >
          <h3 className="text-xl font-bold text-coffee-brown">The Art of the Pour</h3>
          <p className="text-sm text-charcoal/70 leading-relaxed">Every espresso shot is dialed in for perfection, ensuring a balanced, rich flavor every time.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="bg-coffee-brown rounded-3xl p-8 flex flex-col justify-center space-y-4 text-warm-beige"
        >
          <h3 className="text-xl font-bold">Urban Sanctuary</h3>
          <p className="text-sm opacity-80 leading-relaxed">Designed for focus and relaxation. Whether you're working or catching up, find your corner here.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3, ease: 'easeOut' }}
          className="bg-terracotta rounded-3xl p-8 flex flex-col justify-center space-y-4 text-white md:col-span-1"
        >
          <h3 className="text-xl font-bold">Community First</h3>
          <p className="text-sm opacity-90 leading-relaxed">We don't just serve coffee; we build connections, one conversation at a time.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
          className="bg-white rounded-3xl p-8 flex flex-col justify-center space-y-4 shadow-sm border border-coffee-brown/5 md:col-span-2"
        >
          <h3 className="text-xl font-bold text-coffee-brown">City Pace, Quality Taste</h3>
          <p className="text-sm text-charcoal/70 leading-relaxed">Premium coffee that keeps up with your San Francisco hustle. Fast service without compromising on the craft.</p>
        </motion.div>
      </div>
    </div>
  </section>
);

const MenuSection = () => (
  <section id="menu" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl text-coffee-brown mb-4 italic">Our Favorites</h2>
        <p className="text-charcoal/60 max-w-xl mx-auto">Handcrafted with precision, served with care.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
        {MENU_ITEMS.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: 'easeOut' }}
            className="flex justify-between items-start border-b border-coffee-brown/10 pb-6 group"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h4 className="text-lg font-bold text-coffee-brown group-hover:text-terracotta transition-colors">{item.name}</h4>
                <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 bg-warm-beige text-coffee-brown/60 rounded">{item.category}</span>
              </div>
              <p className="text-sm text-charcoal/60 italic">{item.description}</p>
            </div>
            <span className="font-serif text-lg font-bold text-coffee-brown">{item.price}</span>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <button className="inline-flex items-center gap-2 text-coffee-brown font-bold border-b-2 border-terracotta pb-1 hover:text-terracotta transition-all">
          View Full Menu <ArrowRight size={18} />
        </button>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24 bg-coffee-brown text-warm-beige overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-5xl mb-4 italic">What Our Locals Say</h2>
        <div className="flex justify-center gap-1">
          {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="#C97C5D" stroke="none" />)}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {TESTIMONIALS.slice(0, 3).map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
            className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10"
          >
            <p className="text-lg italic mb-6 leading-relaxed">"{t.quote}"</p>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-bold">{t.name}</h4>
                <p className="text-xs opacity-60">{t.city}</p>
              </div>
              <span className="text-[10px] uppercase tracking-widest opacity-40">{t.service}</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Marquee-like effect for more testimonials could go here, but for now we show a grid */}
    </div>
  </section>
);

const CTABanner = () => (
  <section className="py-24 bg-terracotta text-white relative overflow-hidden">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center"
    >
      <h2 className="text-4xl md:text-6xl mb-8 leading-tight max-w-3xl">Come find your new favorite corner.</h2>
      <div className="flex flex-wrap justify-center gap-8 mb-12">
        {['Exceptional Coffee', 'Inviting Atmosphere', 'Perfect Work Space'].map((prop, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
            className="flex items-center gap-2 text-sm font-medium uppercase tracking-widest"
          >
            <div className="w-1.5 h-1.5 bg-white rounded-full" />
            {prop}
          </motion.div>
        ))}
      </div>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="bg-white text-coffee-brown px-10 py-4 rounded-full font-bold hover:bg-coffee-brown hover:text-white transition-all"
      >
        Visit Us Today
      </motion.button>
    </motion.div>
    {/* Decorative element */}
    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2" />
  </section>
);

const Newsletter = () => (
  <section className="py-24 bg-warm-beige">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="max-w-3xl mx-auto px-6 text-center"
    >
      <Mail className="mx-auto mb-6 text-terracotta" size={40} />
      <h2 className="text-3xl md:text-4xl text-coffee-brown mb-4 italic">Stay in the loop.</h2>
      <p className="text-charcoal/60 mb-10">Join our community for seasonal drink launches, local updates, and exclusive promotions.</p>
      <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
        <input
          type="email"
          placeholder="Your email address"
          className="flex-1 px-6 py-4 rounded-full bg-white border border-coffee-brown/10 focus:outline-none focus:ring-2 focus:ring-terracotta/20"
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="bg-coffee-brown text-warm-beige px-10 py-4 rounded-full font-bold hover:bg-terracotta transition-all"
        >
          Subscribe
        </motion.button>
      </form>
    </motion.div>
  </section>
);

const Footer = () => (
  <footer id="contact" className="bg-white pt-24 pb-12 border-t border-coffee-brown/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-2 space-y-6">
          <h2 className="font-serif text-3xl font-bold text-coffee-brown">Cafecito</h2>
          <p className="text-charcoal/60 max-w-xs leading-relaxed italic">
            Your neighborhood coffee spot in San Francisco. A sanctuary for the urban soul.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-warm-beige rounded-full text-coffee-brown hover:text-terracotta transition-colors"><Instagram size={20} /></a>
            <a href="#" className="p-2 bg-warm-beige rounded-full text-coffee-brown hover:text-terracotta transition-colors"><Facebook size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-coffee-brown mb-6 uppercase tracking-widest text-xs">Navigation</h4>
          <ul className="space-y-4 text-sm text-charcoal/70">
            <li><a href="#menu" className="hover:text-terracotta transition-colors">Menu</a></li>
            <li><a href="#about" className="hover:text-terracotta transition-colors">About Us</a></li>
            <li><a href="#contact" className="hover:text-terracotta transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-terracotta transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-coffee-brown mb-6 uppercase tracking-widest text-xs">Visit Us</h4>
          <ul className="space-y-4 text-sm text-charcoal/70">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-terracotta" />
              <span>435 O'Farrell St,<br />San Francisco, CA 94102</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={16} className="shrink-0 text-terracotta" />
              <span>Daily: 7am — 6pm</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-12 border-t border-coffee-brown/5 text-center text-[10px] uppercase tracking-widest text-charcoal/40">
        © {new Date().getFullYear()} Cafecito San Francisco. All rights reserved.
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <TrustBadges />
        <BentoGrid />
        <MenuSection />
        <Testimonials />
        <CTABanner />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
