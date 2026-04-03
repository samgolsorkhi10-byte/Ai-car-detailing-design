/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Phone, 
  Star, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight,
  Menu,
  X,
  MessageSquare
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-blue-100">
      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-6 right-6 z-50 md:hidden">
        <a 
          href="tel:+16478221828"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-white shadow-lg shadow-slate-900/40 transition-transform active:scale-95"
        >
          <Phone className="h-6 w-6" />
        </a>
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 z-40 w-full transition-all duration-300 ${scrolled ? 'bg-white/95 py-3 shadow-sm backdrop-blur-md border-b border-slate-100' : 'bg-transparent py-5'}`}>
        <div className="container mx-auto flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-slate-900 text-white font-bold text-xl">Ai</div>
            <span className="text-xl font-bold tracking-tight text-slate-900">Car Detailing & Design</span>
          </div>
          
          <div className="hidden items-center gap-8 md:flex">
            <button onClick={() => scrollToSection('services')} className="text-sm font-medium hover:text-slate-600 transition-colors">Services</button>
            <button onClick={() => scrollToSection('about')} className="text-sm font-medium hover:text-slate-600 transition-colors">About</button>
            <button onClick={() => scrollToSection('faq')} className="text-sm font-medium hover:text-slate-600 transition-colors">FAQ</button>
            <a 
              href="tel:+16478221828" 
              className="flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-slate-800 active:scale-95"
            >
              <Phone className="h-4 w-4" />
              Call to Book
            </a>
          </div>

          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-white border-t border-slate-100 p-6 shadow-xl md:hidden"
            >
              <div className="flex flex-col gap-4">
                <button onClick={() => scrollToSection('services')} className="text-left text-lg font-medium">Services</button>
                <button onClick={() => scrollToSection('about')} className="text-left text-lg font-medium">About</button>
                <button onClick={() => scrollToSection('faq')} className="text-left text-lg font-medium">FAQ</button>
                <a href="tel:+16478221828" className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 py-4 font-bold text-white">
                  <Phone className="h-5 w-5" />
                  Call Now
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO SECTION */}
      <section className="relative flex min-h-[80vh] items-center pt-20 overflow-hidden bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-slate-200 px-4 py-1 text-sm font-semibold text-slate-700">
                <MapPin className="h-4 w-4" />
                Thornhill, Ontario
              </div>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
                Professional Car Detailing in Thornhill
              </h1>
              <p className="mb-8 text-lg text-slate-600">
                Ai Car Detailing & Design provides interior deep cleaning, exterior detailing, and specialized stain removal. We focus on clear communication and reliable results for all vehicle types, including older cars and Teslas.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a 
                  href="tel:+16478221828" 
                  className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-8 py-4 text-lg font-bold text-white transition-all hover:bg-slate-800 active:scale-95"
                >
                  <Phone className="h-5 w-5" />
                  Call +1 (647) 822-1828
                </a>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-all hover:bg-slate-50"
                >
                  View Services
                </button>
              </div>

              <div className="mt-10 flex items-center gap-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`h-5 w-5 fill-slate-900 text-slate-900 ${i === 4 ? 'opacity-30' : ''}`} />
                  ))}
                  <span className="ml-2 font-bold">4.4 Stars</span>
                </div>
                <div className="h-4 w-px bg-slate-300"></div>
                <span className="text-slate-600 font-medium">61 Reviews</span>
                <div className="h-4 w-px bg-slate-300"></div>
                <span className="text-slate-600 font-medium">LGBTQ+ Friendly</span>
              </div>
            </motion.div>
            
            <div className="relative hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=1000" 
                alt="Car detailing service" 
                className="rounded-2xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="mb-4 text-3xl font-bold text-slate-900">Our Services</h2>
            <p className="max-w-2xl text-slate-600">
              We offer a specific range of detailing services focused on cleanliness and vehicle maintenance.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Interior Cleaning / Deep Cleaning",
                desc: "Thorough cleaning of all interior surfaces. Known for quality results on Tesla Model 3 and other modern interiors.",
                icon: <Sparkles className="h-6 w-6" />
              },
              {
                title: "Exterior Detailing",
                desc: "Cleaning and detailing of the vehicle's exterior surfaces to remove dirt and road grime.",
                icon: <ShieldCheck className="h-6 w-6" />
              },
              {
                title: "Carpet Cleaning",
                desc: "Deep cleaning of vehicle carpets to remove embedded dirt and debris.",
                icon: <CheckCircle2 className="h-6 w-6" />
              },
              {
                title: "Pet Hair Removal",
                desc: "Specialized removal of pet hair from upholstery and carpets using appropriate tools.",
                icon: <MessageSquare className="h-6 w-6" />
              },
              {
                title: "Salt & Stain Removal",
                desc: "Targeted removal of winter salt stains and other common interior spills.",
                icon: <ShieldCheck className="h-6 w-6" />
              }
            ].map((service, i) => (
              <div key={i} className="rounded-xl border border-slate-100 bg-slate-50 p-8 transition-all hover:border-slate-200">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-white text-slate-900 shadow-sm">
                  {service.icon}
                </div>
                <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OBJECTION HANDLING / FAQ */}
      <section id="faq" className="bg-slate-900 py-24 text-white">
        <div className="container mx-auto px-6">
          <div className="mb-16">
            <h2 className="mb-4 text-3xl font-bold">Transparency & Expectations</h2>
            <p className="text-slate-400">We believe in honest communication regarding what detailing can and cannot achieve.</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl bg-slate-800 p-8">
              <h4 className="mb-4 text-lg font-bold">Will detailing remove all damage?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                Detailing focuses on cleaning and restoration. However, permanent damage such as deep scratches, paint chips, or heavily embedded stains may not be fully removable. We will assess your vehicle and provide a realistic outlook.
              </p>
            </div>
            <div className="rounded-xl bg-slate-800 p-8">
              <h4 className="mb-4 text-lg font-bold">How long do the results last?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                The longevity of a clean interior or exterior depends on vehicle usage and maintenance. While we use quality cleaning agents, regular upkeep is required to maintain the results.
              </p>
            </div>
            <div className="rounded-xl bg-slate-800 p-8">
              <h4 className="mb-4 text-lg font-bold">Is the service worth the price?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                We aim to provide value through thorough work and clear communication. Pricing is based on the time and labor required for deep cleaning, especially for vehicles with heavy salt or pet hair.
              </p>
            </div>
            <div className="rounded-xl bg-slate-800 p-8">
              <h4 className="mb-4 text-lg font-bold">What is your booking process?</h4>
              <p className="text-slate-400 text-sm leading-relaxed">
                We offer fast booking and maintain good communication throughout the process. You can call us directly to check availability and schedule your appointment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY US */}
      <section id="about" className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="mb-6 text-3xl font-bold">About Ai Car Detailing & Design</h2>
              <p className="mb-6 text-slate-600">
                Located in Thornhill, we are a customer-focused detailing shop known for our friendly and polite staff. We take pride in our work on a variety of vehicles, from older daily drivers to newer models like the Tesla Model 3.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-slate-900" />
                  <span className="text-slate-700 font-medium">Experienced with pet hair and salt removal</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-slate-900" />
                  <span className="text-slate-700 font-medium">Clear communication and fast booking</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-slate-900" />
                  <span className="text-slate-700 font-medium">LGBTQ+ friendly environment</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-slate-900" />
                  <span className="text-slate-700 font-medium">Repeat customer base in the GTA</span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-100 p-6 text-center">
                <div className="text-3xl font-bold text-slate-900">4.4</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Star Rating</div>
              </div>
              <div className="rounded-xl bg-slate-100 p-6 text-center">
                <div className="text-3xl font-bold text-slate-900">61</div>
                <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Reviews</div>
              </div>
              <div className="col-span-2 rounded-xl bg-slate-900 p-6 text-center text-white">
                <div className="text-xl font-bold">Thornhill, ON</div>
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Service Location</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS INSIGHTS */}
      <section className="bg-slate-50 py-24">
        <div className="container mx-auto px-6">
          <h2 className="mb-12 text-center text-3xl font-bold">Customer Feedback Themes</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-xl bg-white p-8 shadow-sm">
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-slate-900 text-slate-900" />)}
              </div>
              <p className="text-sm italic text-slate-600">
                "Customers frequently mention the quality of interior deep cleaning, specifically noting strong results on Tesla Model 3 interiors."
              </p>
            </div>
            <div className="rounded-xl bg-white p-8 shadow-sm">
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-slate-900 text-slate-900" />)}
              </div>
              <p className="text-sm italic text-slate-600">
                "The staff is often described as friendly and polite, with many customers appreciating the fast booking and clear communication."
              </p>
            </div>
            <div className="rounded-xl bg-white p-8 shadow-sm">
              <div className="mb-4 flex gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-slate-900 text-slate-900" />)}
              </div>
              <p className="text-sm italic text-slate-600">
                "Strong results are reported for difficult tasks like pet hair removal and winter salt cleaning, even on older vehicles."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-100 py-16 text-slate-600">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <div className="mb-6 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-slate-900 text-white font-bold">Ai</div>
                <span className="text-xl font-bold text-slate-900">Ai Car Detailing & Design</span>
              </div>
              <p className="text-sm leading-relaxed">
                Providing car detailing services in Thornhill. Focused on interior cleaning, stain removal, and customer satisfaction.
              </p>
            </div>
            
            <div>
              <h4 className="mb-6 font-bold text-slate-900">Contact Information</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 shrink-0 text-slate-400" />
                  <span>134 Doncaster Ave Unit 9, <br/>Thornhill, ON L3T 1L3, Canada</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 shrink-0 text-slate-400" />
                  <a href="tel:+16478221828" className="hover:text-slate-900 transition-colors">+1 (647) 822-1828</a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="mb-6 font-bold text-slate-900">Business Hours</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 shrink-0 text-slate-400" />
                  <span>Opens at 11:00 AM</span>
                </li>
                <li className="text-xs text-slate-400 italic">
                  * Note: Hours may vary on holidays.
                </li>
              </ul>
            </div>
          </div>
          
          <div className="mt-16 border-t border-slate-100 pt-8 text-center text-xs">
            <p>&copy; {new Date().getFullYear()} Ai Car Detailing & Design. All information based on verified business data.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
