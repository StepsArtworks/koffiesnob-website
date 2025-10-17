"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { getWhatsAppLink, siteConfig, formatZAR } from "@/lib/siteConfig";
import { usePunchCard } from "@/hooks/use-punch-card";
import {
  Coffee,
  Heart,
  MessageCircle,
  Zap,
  Users,
  Trophy,
  GraduationCap,
  MapPin,
  Plus,
  Minus,
  RotateCcw,
  PartyPopper,
  ShoppingBag,
  Star,
  Quote,
  Sparkles,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function HomePage() {
  const { count, increment, decrement, reset, isLoaded } = usePunchCard();
  const [coffeeCount, setCoffeeCount] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCoffeeCount(prev => (prev >= 10000 ? 10000 : prev + 1));
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const pricePerCup = siteConfig.cappuccinoPriceZAR;
  const paidCups = siteConfig.loyalty.paidCups;
  const totalCups = siteConfig.loyalty.cupsPerCard;
  const totalPrice = pricePerCup * paidCups;
  const isFull = count >= totalCups;

  const whatsappUrl = getWhatsAppLink(
    "Hi! I'd like to book the coffee trailer for the running club."
  );

  const products = [
    {
      name: "Premium Coffee Beans",
      description: "Expertly roasted beans for the perfect home brew.",
      category: "Coffee",
    },
    {
      name: "Bar-One Freezo",
      description: "Indulgent chocolate coffee drink blended with ice.",
      category: "Drinks",
    },
    {
      name: "Coffee Freezo",
      description: "Classic iced coffee drink, smooth and refreshing.",
      category: "Drinks",
    },
    {
      name: "Black V-Neck Shirt",
      description: "Comfortable cotton V-neck with Koffiesnob branding.",
      category: "Apparel",
    },
  ];

  return (
    <div className="flex flex-col">
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 py-24 md:py-40"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-amber-400 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-orange-400 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="animate-fade-in">
            <Coffee className="h-16 w-16 md:h-20 md:w-20 mx-auto mb-6 text-amber-700 animate-float" />
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
              <span className="text-gradient">Mobile Coffee</span>
              <br />
              <span className="text-gray-900">for Events & Runs</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-3xl mx-auto leading-relaxed font-light">
              Exceptional coffee and friendly service to your start line,
              finish zone, and everything in between.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="text-base shadow-xl hover:shadow-2xl transition-all hover:scale-105 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Book on WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">
                <span className="text-gradient">Premium Coffee</span>
                <span className="text-gray-900">, Delivered</span>
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 text-gray-700 leading-relaxed animate-slide-up">
                <p className="text-lg">
                  <strong className="text-amber-700">{siteConfig.brand}</strong> is your mobile coffee solution,
                  bringing the warmth of a perfect brew directly to your event.
                  Whether you're hosting a running club meet-up, organizing a sports
                  tournament, planning a wedding, or running a school fundraiser, we
                  deliver barista-quality coffee with a smile.
                </p>
                <p className="text-lg">
                  Our retro coffee trailer is more than just equipment—it's a
                  gathering point, a conversation starter, and a guarantee that your
                  guests will start their day right.
                </p>
                <div className="glass-card p-6 rounded-2xl shadow-xl">
                  <blockquote className="text-center">
                    <Coffee className="h-10 w-10 mx-auto mb-3 text-amber-700" />
                    <p className="text-xl font-semibold text-gray-900 mb-2">
                      "For the love of great coffee."
                    </p>
                    <p className="text-sm text-gray-600">Our mission, every day</p>
                  </blockquote>
                </div>
              </div>
              <div className="relative animate-slide-up">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl blur-2xl opacity-20" />
                <img
                  src="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Barista pouring latte art"
                  className="relative rounded-3xl shadow-2xl w-full h-[400px] object-cover border-4 border-white"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-10 animate-float">☕</div>
          <div className="absolute top-20 right-20 animate-float" style={{animationDelay: '1s'}}>☕</div>
          <div className="absolute bottom-20 left-1/4 animate-float" style={{animationDelay: '2s'}}>☕</div>
          <div className="absolute bottom-40 right-1/3 animate-float" style={{animationDelay: '1.5s'}}>☕</div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 animate-fade-in">
            Why Choose <span className="text-gradient">Koffiesnob</span>
          </h2>
          <p className="text-center text-gray-600 mb-4 max-w-2xl mx-auto">Built for runners, perfected for every event</p>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-50 to-orange-50 px-6 py-3 rounded-full border-2 border-amber-200 shadow-lg">
              <Sparkles className="h-5 w-5 text-amber-600 animate-pulse" />
              <span className="font-bold text-2xl text-amber-700">{coffeeCount.toLocaleString()}+</span>
              <span className="text-gray-700">Cups Served</span>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
            <Card className="border-2 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
              <CardContent className="pt-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 shadow-lg">
                  <Zap className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="font-bold text-xl mb-3">Fast Setup</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We arrive early and set up quickly, so your event runs smoothly
                  from the start.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
              <CardContent className="pt-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-100 to-orange-200 shadow-lg">
                  <Coffee className="h-8 w-8 text-orange-700" />
                </div>
                <h3 className="font-bold text-xl mb-3">
                  Barista-Quality
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Premium beans, expert brewing, and drinks that rival any café.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
              <CardContent className="pt-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-amber-200 shadow-lg">
                  <Users className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="font-bold text-xl mb-3">
                  Runner Focused
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We specialize in serving runners before dawn and celebrating
                  finishers at the line.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
              <CardContent className="pt-8 text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-100 to-green-200 shadow-lg">
                  <Heart className="h-8 w-8 text-green-700" />
                </div>
                <h3 className="font-bold text-xl mb-3">Hassle-Free</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Simple WhatsApp booking, transparent pricing, and friendly
                  service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 md:py-28 bg-gradient-to-b from-white to-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Our Story</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Built on passion, powered by great coffee
            </p>
          </div>

          <div className="max-w-6xl mx-auto mb-16">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Coffee beans"
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-bold text-lg">Premium Beans</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Coffee cup"
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-bold text-lg">Perfect Pour</p>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-2xl shadow-xl">
                <img
                  src="https://images.pexels.com/photos/851555/pexels-photo-851555.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Espresso machine"
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6">
                  <p className="text-white font-bold text-lg">Expert Craft</p>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-5xl mx-auto space-y-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6 animate-slide-up">
                <div>
                  <h3 className="text-2xl font-bold mb-4 text-gray-900">Our Mission</h3>
                  <p className="text-lg text-gray-700 leading-relaxed">
                    To bring the absolute best cup of coffee and a friendly
                    experience to every event. We believe great coffee brings people
                    together, energizes communities, and turns ordinary moments into
                    memorable ones.
                  </p>
                </div>
              </div>

              <Card className="glass-card border-2 shadow-xl">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-100 to-amber-200 flex-shrink-0">
                        <Coffee className="h-6 w-6 text-amber-700" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">Quality First</h4>
                        <p className="text-gray-600 text-sm">
                          Premium beans, expert brewing, every single time.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-green-100 to-green-200 flex-shrink-0">
                        <Heart className="h-6 w-6 text-green-700" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">Community Driven</h4>
                        <p className="text-gray-600 text-sm">
                          We're part of the running and event community.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 flex-shrink-0">
                        <Zap className="h-6 w-6 text-blue-700" />
                      </div>
                      <div>
                        <h4 className="font-bold text-lg mb-1">Reliable Service</h4>
                        <p className="text-gray-600 text-sm">
                          Early arrivals, quick setup, never let you down.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="border-2 border-amber-200 shadow-xl">
              <CardContent className="pt-8">
                <h3 className="text-2xl font-bold mb-4 text-gray-900">The Journey</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p className="text-lg">
                    Koffiesnob started small—just a passion for quality coffee and a
                    dream to serve it where people need it most. What began as a
                    single trailer at local running clubs has grown into a trusted
                    mobile coffee service across Gauteng.
                  </p>
                  <p className="text-lg">
                    Through grit, dedication, and countless early mornings, we've
                    built a reputation for showing up on time, serving fast, and
                    never compromising on quality. From pre-dawn race starts to
                    elegant weddings, we've been there with a smile and a great cup
                    of coffee.
                  </p>
                  <p className="text-lg">
                    Today, we're proud to be part of the running community, event
                    scene, and celebrations across Roodepoort and beyond. We're not
                    just serving coffee—we're fueling friendships, celebrations, and
                    personal bests.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-4 gap-6 mt-12">
              <Card className="text-center border-2 border-amber-100 hover:border-amber-300 transition-all hover:-translate-y-2 duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-amber-700 mb-2 animate-bounce-subtle">
                    4:30 AM
                  </div>
                  <p className="text-sm text-gray-600">
                    Our earliest setup time
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-amber-100 hover:border-amber-300 transition-all hover:-translate-y-2 duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-amber-700 mb-2 animate-bounce-subtle" style={{animationDelay: '0.2s'}}>
                    500+
                  </div>
                  <p className="text-sm text-gray-600">
                    Events served
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-amber-100 hover:border-amber-300 transition-all hover:-translate-y-2 duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-amber-700 mb-2 animate-bounce-subtle" style={{animationDelay: '0.4s'}}>
                    15 min
                  </div>
                  <p className="text-sm text-gray-600">
                    Average setup time
                  </p>
                </CardContent>
              </Card>
              <Card className="text-center border-2 border-amber-100 hover:border-amber-300 transition-all hover:-translate-y-2 duration-300">
                <CardContent className="pt-8 pb-8">
                  <div className="text-4xl font-bold text-amber-700 mb-2 animate-bounce-subtle" style={{animationDelay: '0.6s'}}>
                    100%
                  </div>
                  <p className="text-sm text-gray-600">
                    Customer satisfaction
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-100 rounded-full blur-3xl opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Services</span>
              <span className="text-gray-900"> We Offer</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From pre-dawn race starts to elegant celebrations
            </p>
          </div>
          <div className="max-w-5xl mx-auto space-y-6">
            <Card className="border-2 hover:border-amber-200 transition-all hover:shadow-2xl group">
              <CardContent className="pt-8">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-100 to-orange-100 flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <Trophy className="h-8 w-8 text-amber-700" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">Sports Events</h3>
                    <p className="text-gray-700 leading-relaxed text-lg">
                      We specialize in serving runners, cyclists, and athletes at
                      the crack of dawn. From local park runs to marathon finish
                      lines, we set up early, serve quickly, and create a
                      welcoming coffee hub.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-pink-200 transition-all hover:shadow-2xl group">
              <CardContent className="pt-8">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <Heart className="h-8 w-8 text-pink-700" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">
                      Weddings & Functions
                    </h3>
                    <p className="text-gray-700 leading-relaxed text-lg">
                      Add a touch of vintage charm and premium coffee to your
                      special day. Our retro trailer fits perfectly into garden
                      weddings, corporate functions, and private celebrations.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-blue-200 transition-all hover:shadow-2xl group">
              <CardContent className="pt-8">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-100 to-cyan-100 flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                    <GraduationCap className="h-8 w-8 text-blue-700" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold mb-3 text-gray-900">Schools & Markets</h3>
                    <p className="text-gray-700 leading-relaxed text-lg">
                      Reliable, high-volume coffee service for school fundraisers,
                      sports days, and community markets. Safe, family-friendly,
                      and efficient.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 glass-card rounded-3xl p-8 md:p-12 max-w-4xl mx-auto shadow-2xl">
            <h3 className="text-3xl font-bold mb-10 text-center">
              How It <span className="text-gradient">Works</span>
            </h3>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="text-center group">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-600 to-orange-600 text-white text-2xl font-bold shadow-xl group-hover:scale-110 transition-transform">
                  1
                </div>
                <h4 className="font-bold text-lg mb-2">Enquire</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Message us with your event details
                </p>
              </div>
              <div className="text-center group">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-600 to-orange-600 text-white text-2xl font-bold shadow-xl group-hover:scale-110 transition-transform">
                  2
                </div>
                <h4 className="font-bold text-lg mb-2">Confirm</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We provide a quote and finalize details
                </p>
              </div>
              <div className="text-center group">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-600 to-orange-600 text-white text-2xl font-bold shadow-xl group-hover:scale-110 transition-transform">
                  3
                </div>
                <h4 className="font-bold text-lg mb-2">Brew Day</h4>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We arrive early and serve great coffee
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="loyalty" className="py-16 md:py-20 bg-amber-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Loyalty Program
            </h2>
            <p className="text-lg text-gray-700">
              Buy {totalCups} coffees, pay for {paidCups}. Save on every card!
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2 max-w-5xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Buy a Loyalty Card</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-lg">
                    <span className="text-gray-600">Price per cappuccino:</span>
                    <span className="font-semibold">{formatZAR(pricePerCup)}</span>
                  </div>
                  <div className="flex items-center justify-between text-lg">
                    <span className="text-gray-600">Coffees included:</span>
                    <span className="font-semibold">{totalCups}</span>
                  </div>
                  <div className="flex items-center justify-between text-lg">
                    <span className="text-gray-600">You pay for:</span>
                    <span className="font-semibold">{paidCups} coffees</span>
                  </div>
                  <div className="border-t pt-3 flex items-center justify-between text-xl">
                    <span className="font-bold text-gray-900">Total Price:</span>
                    <span className="font-bold text-amber-700">
                      {formatZAR(totalPrice)}
                    </span>
                  </div>
                  <div className="text-sm text-gray-500 text-center">
                    That's 1 free coffee!
                  </div>
                </div>

                <Button
                  asChild
                  className="w-full"
                  size="lg"
                >
                  <a
                    href={getWhatsAppLink(
                      `Hi! I'd like to buy a loyalty card (${totalCups} coffees for ${formatZAR(totalPrice)}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Buy Card on WhatsApp
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Your Digital Punch Card</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {!isLoaded ? (
                  <div className="text-center py-8 text-gray-500">
                    Loading your card...
                  </div>
                ) : (
                  <>
                    {isFull && (
                      <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4 text-center space-y-2">
                        <PartyPopper className="h-12 w-12 mx-auto text-green-600" />
                        <p className="font-bold text-lg text-green-900">
                          Free Coffee Unlocked!
                        </p>
                        <p className="text-sm text-green-700">
                          Show this to us at the trailer to redeem.
                        </p>
                      </div>
                    )}

                    <div className="grid grid-cols-5 gap-3">
                      {Array.from({ length: totalCups }).map((_, i) => (
                        <div
                          key={i}
                          className={`aspect-square rounded-lg border-2 flex items-center justify-center transition-all ${
                            i < count
                              ? "bg-amber-600 border-amber-600"
                              : "bg-white border-gray-300"
                          }`}
                        >
                          <Coffee
                            className={`h-8 w-8 ${
                              i < count ? "text-white" : "text-gray-300"
                            }`}
                          />
                        </div>
                      ))}
                    </div>

                    <div className="text-center">
                      <p className="text-2xl font-bold text-gray-900">
                        {count} / {totalCups}
                      </p>
                      <p className="text-sm text-gray-600">coffees punched</p>
                    </div>

                    <div className="flex gap-3">
                      <Button
                        onClick={increment}
                        disabled={isFull}
                        className="flex-1"
                        size="lg"
                      >
                        <Plus className="mr-2 h-5 w-5" />
                        Add Punch
                      </Button>
                      <Button
                        onClick={decrement}
                        disabled={count === 0}
                        variant="outline"
                        size="lg"
                      >
                        <Minus className="h-5 w-5" />
                      </Button>
                    </div>

                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant={isFull ? "default" : "destructive"}
                          className="w-full"
                          size="sm"
                        >
                          <RotateCcw className="mr-2 h-4 w-4" />
                          {isFull ? "Redeem & Reset" : "Reset Card"}
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>
                            {isFull ? "Redeem Free Coffee?" : "Reset Card?"}
                          </AlertDialogTitle>
                          <AlertDialogDescription>
                            {isFull
                              ? "This will mark your free coffee as redeemed and reset your card to 0 punches."
                              : "This will clear all your punches and reset to 0. This cannot be undone."}
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={reset}>
                            Confirm
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>

                    <p className="text-xs text-gray-500 text-center">
                      This tracker lives on your device only. We'll verify at the
                      trailer.
                    </p>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="mt-12 max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-left">
                  How do I buy a loyalty card?
                </AccordionTrigger>
                <AccordionContent>
                  Tap the "Buy Card on WhatsApp" button above. We'll arrange
                  payment and activate your digital card right away.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2">
                <AccordionTrigger className="text-left">
                  What if I lose my phone?
                </AccordionTrigger>
                <AccordionContent>
                  We keep a backup record of all loyalty card purchases by name at
                  the trailer. Just let us know your name.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      <section id="shop" className="py-20 md:py-28 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16 animate-fade-in">
            <ShoppingBag className="h-16 w-16 mx-auto mb-4 text-amber-700 animate-float" />
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Shop</span>
              <span className="text-gray-900"> Our Products</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Premium beans, refreshing drinks, and branded gear
            </p>
            <Badge variant="secondary" className="mt-4 text-sm">
              Online checkout coming soon
            </Badge>
          </div>

          <div className="max-w-7xl mx-auto mb-16">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative group overflow-hidden rounded-3xl shadow-2xl h-[300px]">
                <img
                  src="https://images.pexels.com/photos/4350057/pexels-photo-4350057.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Coffee beans and equipment"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-8">
                  <div>
                    <h3 className="text-white font-bold text-3xl mb-2">Fresh Roasted Beans</h3>
                    <p className="text-white/90 text-lg">Take the cafe home with you</p>
                  </div>
                </div>
              </div>
              <div className="relative group overflow-hidden rounded-3xl shadow-2xl h-[300px]">
                <img
                  src="https://images.pexels.com/photos/2396220/pexels-photo-2396220.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Iced coffee drinks"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-8">
                  <div>
                    <h3 className="text-white font-bold text-3xl mb-2">Ice Cold Freezos</h3>
                    <p className="text-white/90 text-lg">Perfect for hot race days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
            {products.map((product, index) => (
              <Card key={index} className="border-2 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-2 duration-300">
                <CardContent className="pt-6">
                  <div className="aspect-square bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl mb-4 flex items-center justify-center shadow-inner">
                    <Coffee className="h-16 w-16 text-amber-600" />
                  </div>
                  <Badge className="mb-2 bg-gradient-to-r from-amber-500 to-orange-500">
                    {product.category}
                  </Badge>
                  <h3 className="font-bold text-xl mb-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-4 min-h-[3rem] leading-relaxed">
                    {product.description}
                  </p>
                  <Button asChild variant="outline" className="w-full hover:bg-amber-50 hover:border-amber-500 transition-colors">
                    <a
                      href={getWhatsAppLink(`Hi! I'd like to order: ${product.name}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Message to Order
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="text-gradient">Happy</span>
              <span className="text-gray-900"> Customers</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              Don't just take our word for it
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="border-2 border-amber-100 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-1 duration-300">
              <CardContent className="pt-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-amber-200 mb-2" />
                <p className="text-gray-700 mb-4 leading-relaxed">
                  "Best coffee at the finish line! They were set up before sunrise and kept the cappuccinos flowing all morning. Absolute legends!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-amber-200 to-orange-200 flex items-center justify-center">
                    <span className="font-bold text-amber-700">JM</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">James M.</p>
                    <p className="text-xs text-gray-500">Marathon Runner</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-100 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-1 duration-300">
              <CardContent className="pt-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-amber-200 mb-2" />
                <p className="text-gray-700 mb-4 leading-relaxed">
                  "Hired them for our wedding and couldn't be happier! The vintage trailer was gorgeous and the coffee was exceptional. Guests loved it!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-pink-200 to-rose-200 flex items-center justify-center">
                    <span className="font-bold text-pink-700">SP</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Sarah P.</p>
                    <p className="text-xs text-gray-500">Bride</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-100 hover:border-amber-300 transition-all hover:shadow-xl hover:-translate-y-1 duration-300">
              <CardContent className="pt-8">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="h-8 w-8 text-amber-200 mb-2" />
                <p className="text-gray-700 mb-4 leading-relaxed">
                  "They're at our running club every weekend. Reliable, friendly, and the loyalty card is a great deal. Proper quality coffee!"
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-green-200 to-emerald-200 flex items-center justify-center">
                    <span className="font-bold text-green-700">TK</span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">Thabo K.</p>
                    <p className="text-xs text-gray-500">Running Club Member</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Contact Us
          </h2>

          <div className="max-w-3xl mx-auto">
            <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
              <CardContent className="pt-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500 mx-auto mb-6">
                  <MessageCircle className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Get in Touch via WhatsApp</h3>
                <p className="text-gray-700 mb-6 max-w-xl mx-auto">
                  WhatsApp is the fastest way to reach us. Whether you want to book the trailer, ask about pricing, or place an order, we're ready to help.
                </p>
                <div className="space-y-4">
                  <Button asChild size="lg" className="bg-green-600 hover:bg-green-700">
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="mr-2 h-5 w-5" />
                      Open WhatsApp
                    </a>
                  </Button>
                  <p className="text-sm text-gray-600">
                    Or call us at{" "}
                    <a
                      href={`tel:${siteConfig.phoneDisplay.replace(/\s/g, "")}`}
                      className="font-semibold text-green-700 hover:text-green-800"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="mt-8 text-center text-gray-600">
              <div className="flex items-center justify-center gap-2 mb-2">
                <MapPin className="h-5 w-5 text-amber-700" />
                <span className="font-medium">{siteConfig.location}</span>
              </div>
              <p className="text-sm">Proudly serving runners & event communities</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
