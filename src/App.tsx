import { Coffee, Truck, Award, Phone, Mail, MapPin, Menu, X, MessageCircle, Calendar, Trophy } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-neutral-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Coffee className="w-8 h-8 text-amber-400" strokeWidth={2} />
              <span className="text-xl md:text-2xl font-bold text-white">KOFFIESNOB</span>
            </div>

            <div className="hidden md:flex items-center gap-8">
              <a href="#about" className="text-white hover:text-amber-400 transition-colors">About</a>
              <a href="#services" className="text-white hover:text-amber-400 transition-colors">Services</a>
              <a href="#events" className="text-white hover:text-amber-400 transition-colors">Events</a>
              <a href="#contact" className="bg-amber-600 hover:bg-amber-700 text-white px-6 py-2 rounded-full transition-colors">Book Now</a>
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-amber-400 transition-colors">About</a>
              <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-amber-400 transition-colors">Services</a>
              <a href="#events" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-amber-400 transition-colors">Events</a>
              <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-white hover:text-amber-400 transition-colors">Book Now</a>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-amber-800 to-red-900">
          <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          <p className="text-amber-200 text-lg md:text-xl mb-4 uppercase tracking-wider">Welcome</p>
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight">
            FOR THE LOVE OF<br/>GREAT COFFEE
          </h1>
          <p className="text-xl md:text-2xl text-amber-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Mobile Coffee Solutions - Bringing premium coffee experiences directly to your events, offices, and celebrations
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="bg-white text-amber-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-amber-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
              BOOK US NOW
            </a>
            <a href="#about" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-10 py-4 rounded-full font-semibold text-lg hover:bg-white/20 transition-all duration-300">
              Learn More
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full"></div>
          </div>
        </div>
      </section>

      {/* About/Mission Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-neutral-900 mb-6">Who We Are</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-500 to-red-500 mx-auto mb-8"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-6">Our Mission</h3>
              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                Welcome to Koffiesnob, where we strive to deliver not only the finest coffee, but also exceptional service. Our mobile coffee trailer provides the perfect solution for a variety of events, ensuring that our high standards are never compromised.
              </p>
              <p className="text-lg text-neutral-700 leading-relaxed mb-6">
                At Koffiesnob, we take pride in our ability to cater to a wide range of functions, all while maintaining our commitment to quality. Whether it's a corporate event, wedding, or festival, we guarantee that every attendee will have a wonderful taste experience and a glimpse into our undeniable passion for coffee.
              </p>
              <p className="text-lg text-neutral-700 leading-relaxed">
                Coffee is not just coffee — it is a way of connecting with people. As our brand, this is what we want to bring to the table.
              </p>
            </div>
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-12 border border-amber-100">
              <blockquote className="text-2xl font-light text-neutral-800 italic mb-6 leading-relaxed">
                "People say money can't buy happiness. They Lie. Money buys Coffee, Coffee makes Me Happy!"
              </blockquote>
              <p className="text-neutral-600 text-right">— Unknown</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-neutral-900 via-amber-950 to-neutral-900 text-white rounded-3xl p-12">
            <h3 className="text-3xl font-bold mb-6 text-center">Our Journey</h3>
            <p className="text-lg text-white/90 leading-relaxed text-center max-w-4xl mx-auto mb-8">
              With almost a hundred functions to our name, our humble little coffee cart business started just before the lockdown hit us beginning 2021. It was a long tiring road but not even covid could crush our spirit to bring the masses an amazing cup of coffee. We started our business for two reasons: for a love of Coffee and a passion for people.
            </p>
            <p className="text-xl text-amber-200 text-center font-semibold">
              Life is too short not to have the best cup of coffee.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-neutral-900 mb-4">Our Services</h2>
            <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
              What kind of mobile coffee and trailer services do we offer
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="group">
              <div className="bg-white rounded-3xl p-10 h-full hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-amber-100">
                <div className="bg-gradient-to-br from-amber-600 to-red-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Truck className="w-10 h-10 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-3xl font-bold text-neutral-900 mb-4">What Events Can We Do</h3>
                <p className="text-neutral-700 leading-relaxed text-lg">
                  We do a range of events from giving your wedding a wonderful retro feel to serving your guests with amazing coffee. From schools to markets to all sorts of events, we have experience with our cart doing all sorts of huge events.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="bg-white rounded-3xl p-10 h-full hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-amber-100">
                <div className="bg-gradient-to-br from-red-600 to-pink-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Calendar className="w-10 h-10 text-white" strokeWidth={2} />
                </div>
                <h3 className="text-3xl font-bold text-neutral-900 mb-4">Get a Quote</h3>
                <p className="text-neutral-700 leading-relaxed text-lg mb-6">
                  So don't hesitate to book us for your event if you also believe life is too short not to have the best cup of coffee. Thanks to our booking calendar, you can easily discover our exceptional services and book the ultimate mobile coffee experience with just a few clicks.
                </p>
                <a href="#contact" className="inline-flex items-center text-amber-700 font-semibold hover:text-amber-800 transition-colors">
                  Contact Us Now →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Events We Do Section */}
      <section id="events" className="py-24 px-6 bg-gradient-to-br from-neutral-100 to-amber-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-neutral-900 mb-4">All Sorts of Events</h2>
            <p className="text-xl text-neutral-600">No function, wedding or sports event can get us down</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-neutral-200">
              <div className="bg-gradient-to-br from-green-600 to-emerald-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Trophy className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-4">Sports Events</h3>
              <p className="text-lg text-neutral-700 leading-relaxed">
                What will an early morning be without an amazing cup of coffee. We love serving Coffee to people who love drinking coffee. Perfect for marathons, sports days, and tournaments.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-all duration-300 border border-neutral-200">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 w-16 h-16 rounded-2xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <h3 className="text-3xl font-bold text-neutral-900 mb-4">School Functions</h3>
              <p className="text-lg text-neutral-700 leading-relaxed mb-4">
                Prepare to be amazed by our extraordinary track record with prestigious primary and high schools that genuinely can't get enough of our awesome products. We don't just sprinkle some magic on your event; we conjure up an experience that will leave you grinning from ear to ear.
              </p>
              <p className="text-lg text-neutral-700 leading-relaxed">
                Your event isn't just going to feel amazing – it's going to go all-out and party like it's the event of the century because, let's face it, you deserve nothing less!
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-gradient-to-br from-neutral-900 via-amber-950 to-neutral-900 text-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Get In Touch</h2>
            <p className="text-xl text-amber-100">
              Ready to elevate your event with premium coffee?
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <a href="tel:+27123456789" className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-gradient-to-br from-amber-600 to-red-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Phone className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <h3 className="font-semibold text-white mb-2">Call Us</h3>
              <p className="text-amber-200">Get instant support</p>
            </a>

            <a href="mailto:info@koffiesnob.co.za" className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-gradient-to-br from-red-600 to-pink-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <Mail className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <h3 className="font-semibold text-white mb-2">Email Us</h3>
              <p className="text-amber-200">info@koffiesnob.co.za</p>
            </a>

            <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-gradient-to-br from-amber-600 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <MapPin className="w-8 h-8 text-white" strokeWidth={2} />
              </div>
              <h3 className="font-semibold text-white mb-2">Location</h3>
              <p className="text-amber-200">South Africa</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-950 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-3 mb-6 md:mb-0">
              <Coffee className="w-8 h-8 text-amber-400" strokeWidth={2} />
              <span className="text-2xl font-bold">KOFFIESNOB</span>
            </div>
            <div className="text-neutral-400 text-center md:text-right">
              <p className="mb-2">Email: info@koffiesnob.co.za</p>
              <p>Copyright © 2022 Koffiesnob. Premium Mobile Coffee Solutions.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/27123456789"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all duration-300 z-40 group"
      >
        <MessageCircle className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-neutral-900 text-white px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Chat on WhatsApp
        </span>
      </a>
    </div>
  );
}

export default App;
